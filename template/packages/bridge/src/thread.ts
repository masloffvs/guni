import { parentPort, Worker } from "node:worker_threads";
import { errorText } from "./protocol";

type Result = { output?: unknown; error?: string };
export type Handler = (input: any) => unknown;

/**
 * Runs handlers in a separate thread. Heavy calculations block their thread, and the main one must stay free
 * to tell Kafka that the worker is alive. A stuck handler can also be stopped together with its thread.
 */
export class JobThread {
  #thread?: Worker;

  run(job: string, input: unknown, timeoutMs: number) {
    // The same file as the app: there `serve` sees that it is in a thread and only runs handlers
    const thread = (this.#thread ??= new Worker(Bun.main));
    return new Promise<unknown>((resolve, reject) => {
      const finish = (settle: () => void, broken = false) => {
        clearTimeout(timer);
        thread.removeAllListeners();
        if (broken) {
          this.#thread = undefined;
          thread.on("error", () => {});
          void thread.terminate();
        }
        settle();
      };
      const timer = setTimeout(() => finish(() => reject(new Error(`Took longer than ${timeoutMs} ms`)), true), timeoutMs);
      thread.on("message", ({ output, error }: Result) => finish(() => (error === undefined ? resolve(output) : reject(new Error(error)))));
      thread.on("error", (error) => finish(() => reject(error), true));
      thread.on("exit", () => finish(() => reject(new Error("The job stopped its thread")), true));
      thread.postMessage({ job, input });
    });
  }

  stop() {
    return this.#thread?.terminate();
  }
}

/** The other side: runs inside the thread */
export function runInThread(handlers: Record<string, Handler>) {
  parentPort!.on("message", async ({ job, input }: { job: string; input: unknown }) => {
    let result: Result;
    try {
      result = { output: await handlers[job]!(input) };
    } catch (error) {
      console.error(`Job ${job}:`, error);
      result = { error: errorText(error) };
    }
    parentPort!.postMessage(result);
  });
}
