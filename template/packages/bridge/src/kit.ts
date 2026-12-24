import type { Producer } from "@platformatic/kafka";
import { Value } from "@sinclair/typebox/value";
import { hostname } from "node:os";
import { isMainThread } from "node:worker_threads";
import { createProducer, prepare, readReplies } from "./kafka";
import { BridgeError, errorText, topics, type Input, type JobMessage, type Jobs, type Output, type ReplyMessage } from "./protocol";
import { runInThread } from "./thread";
import { startWorker } from "./worker";

interface Pending {
  resolve: (output: any) => void;
  reject: (error: BridgeError) => void;
}

/**
 * Creates a typed bridge between the app and its workers over Kafka:
 * `call` waits for the result, `send` only queues the job, `serve` runs jobs in apps/worker.
 */
export function $bridgeKit<J extends Jobs>(jobs: J) {
  const id = `${hostname()}-${crypto.randomUUID().slice(0, 8)}`;
  const pending = new Map<string, Pending>();
  let producer: Promise<Producer<string, string, string, string>> | undefined;
  let listening: Promise<void> | undefined;

  const connect = () =>
    (producer ??= prepare()
      .then(createProducer)
      .catch((error) => {
        // The next call tries again
        producer = undefined;
        throw error;
      }));

  const publish = async (topic: string, message: JobMessage | ReplyMessage | object) => {
    await (await connect()).send({ messages: [{ topic, value: JSON.stringify(message) }] });
  };

  const settle = ({ id, output, error }: ReplyMessage) => {
    const call = pending.get(id);
    if (error === undefined) call?.resolve(output);
    else call?.reject(new BridgeError("failed", error));
  };

  /** Resolves once replies are being read; after a lost connection continues from the same place */
  const listen = () =>
    (listening ??= (async () => {
      await connect();
      let next: bigint | undefined;
      let reader = await readReplies(id);
      void (async () => {
        for (;;) {
          try {
            for await (const { value, offset } of reader.stream) {
              next = offset + 1n;
              const reply: ReplyMessage = JSON.parse(value!);
              if (reply.to === id) settle(reply);
            }
          } catch (error) {
            console.error("Bridge replies:", errorText(error));
          }
          await reader.consumer.close(true).catch(() => {});
          for (;;) {
            await Bun.sleep(1000);
            const again = await readReplies(id, next).catch(() => undefined);
            if (!again) continue;
            reader = again;
            break;
          }
        }
      })();
    })().catch((error) => {
      listening = undefined;
      throw error;
    }));

  const check = (job: string, input: unknown) => {
    const problem = Value.Errors(jobs[job]!.input, input).First();
    if (problem) throw new BridgeError("invalid", `${job}${problem.path}: ${problem.message}`);
  };

  return {
    /** Connects in advance, so that the first `call` does not wait for it. Optional. */
    connect: listen,

    /** Runs a job in a worker and returns its result. Throws BridgeError. */
    async call<K extends keyof J & string>(job: K, input: Input<J[K]>, options: { timeoutMs?: number } = {}): Promise<Output<J[K]>> {
      check(job, input);
      const timeoutMs = options.timeoutMs ?? jobs[job]!.timeoutMs ?? 60_000;
      const before = Date.now() + timeoutMs;
      const message: JobMessage = { id: crypto.randomUUID(), job, input, reply: { to: id, before } };
      const { promise, resolve, reject } = Promise.withResolvers<Output<J[K]>>();
      const timer = setTimeout(() => reject(new BridgeError("timeout", `${job}: no reply in ${timeoutMs} ms`)), timeoutMs);
      pending.set(message.id, { resolve, reject });
      listen()
        .then(() => publish(topics.jobs, message))
        .catch((error) => reject(new BridgeError("unavailable", errorText(error))));
      try {
        return await promise;
      } finally {
        clearTimeout(timer);
        pending.delete(message.id);
      }
    },

    /** Queues a job and returns once Kafka has stored it. It runs at least once, so a repeat must be harmless. */
    async send<K extends keyof J & string>(job: K, input: Input<J[K]>): Promise<void> {
      check(job, input);
      try {
        await publish(topics.jobs, { id: crypto.randomUUID(), job, input });
      } catch (error) {
        throw new BridgeError("unavailable", errorText(error));
      }
    },

    /** Only for apps/worker: takes jobs from the queue one at a time. Must be called in the entry file. */
    serve(handlers: { [K in keyof J & string]: (input: Input<J[K]>) => Output<J[K]> | Promise<Output<J[K]>> }) {
      if (isMainThread) void startWorker({ id, jobs, publish, connect });
      else runInThread(handlers);
    },
  };
}
