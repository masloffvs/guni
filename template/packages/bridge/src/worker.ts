import { Value } from "@sinclair/typebox/value";
import { readJobs, type JobRecord, type JobsReader } from "./kafka";
import { errorText, topics, type JobMessage, type Jobs, type ReplyMessage } from "./protocol";
import { JobThread } from "./thread";

interface Options {
  id: string;
  jobs: Jobs;
  publish: (topic: string, message: object) => Promise<void>;
  connect: () => Promise<unknown>;
}

/** Kafka locks a job for 30 seconds; the lock is extended while the job runs */
const renewMs = 10_000;

/** Main thread of a worker: talks to Kafka and gives jobs to the calculation thread */
export async function startWorker({ id, jobs, publish, connect }: Options) {
  const thread = new JobThread();
  let reader: JobsReader | undefined;
  let current = Promise.resolve();
  let stopping = false;

  const execute = async ({ job, input }: JobMessage) => {
    const contract = Object.hasOwn(jobs, job) ? jobs[job] : undefined;
    if (!contract) throw new Error(`Unknown job ${job}: the worker is older than the sender`);
    if (!Value.Check(contract.input, input)) throw new Error("Input does not match jobs.ts");
    const output = await thread.run(job, input, contract.timeoutMs ?? 60_000);
    if (contract.output && !Value.Check(contract.output, output)) throw new Error("Output does not match jobs.ts");
    return output;
  };

  /** Returns what to tell Kafka: the job is finished or must be delivered again */
  const handle = async (record: JobRecord): Promise<"accept" | "release"> => {
    let message: JobMessage;
    try {
      message = JSON.parse(record.value!);
    } catch {
      console.error("Not a job, skipped:", record.value);
      return "accept";
    }
    const { reply } = message;
    const attempts = jobs[message.job]?.attempts ?? 3;
    const answer = (result: Pick<ReplyMessage, "output" | "error">) => publish(topics.replies, { id: message.id, to: reply!.to, ...result });

    // Nobody waits for the result anymore
    if (reply && reply.before < Date.now()) return "accept";
    try {
      // Kafka counts deliveries. More than allowed means that this job kills its workers.
      if (record.deliveryCount > attempts) throw new Error("The worker crashed on every attempt");
      const output = await execute(message);
      if (reply) await answer({ output });
    } catch (error) {
      if (reply) {
        await answer({ error: errorText(error) });
      } else {
        console.error(`Job ${message.job}, attempt ${record.deliveryCount}:`, errorText(error));
        if (record.deliveryCount < attempts) return "release";
        await publish(topics.failed, { ...message, error: errorText(error), failedAt: new Date().toISOString() });
      }
    }
    return "accept";
  };

  const runRecord = async (record: JobRecord) => {
    const renew = setInterval(() => record.acknowledge("renew"), renewMs);
    let result: "accept" | "release" = "release";
    try {
      result = await handle(record);
    } catch (error) {
      // The reply or the failure was not saved, so the job is delivered again
      console.error("Bridge:", errorText(error));
    } finally {
      clearInterval(renew);
      record.acknowledge(result);
    }
  };

  const stop = async () => {
    if (stopping) return;
    stopping = true;
    // The current job finishes; Compose waits for stop_grace_period
    await current;
    await reader?.stream.close().catch(() => {});
    await reader?.consumer.close(true).catch(() => {});
    await thread.stop();
    process.exit();
  };
  process.on("SIGTERM", stop);
  process.on("SIGINT", stop);

  const port = process.env.WORKER_HEALTH_PORT;
  if (port) Bun.serve({ port: Number(port), fetch: () => new Response(null, { status: reader?.consumer.isActive() ? 200 : 503 }) });

  while (!stopping) {
    try {
      await connect();
      reader = await readJobs(id);
      console.log("Worker is ready:", id);
      for await (const record of reader.stream) {
        if (stopping) return;
        current = runRecord(record);
        await current;
      }
    } catch (error) {
      if (!stopping) console.error("Bridge:", errorText(error));
    }
    if (stopping) return;
    await reader?.consumer.close(true).catch(() => {});
    reader = undefined;
    await Bun.sleep(1000);
  }
}
