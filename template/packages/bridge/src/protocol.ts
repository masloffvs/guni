import type { Static, TSchema } from "@sinclair/typebox";

export interface Job {
  input: TSchema;
  /** Omit when the job returns nothing */
  output?: TSchema;
  /** How long one run may take; then its thread is stopped. 60 seconds by default. */
  timeoutMs?: number;
  /** How many times a job from `send` runs before it goes to the failed topic. 3 by default. */
  attempts?: number;
}
export type Jobs = Record<string, Job>;
export type Input<J extends Job> = Static<J["input"]>;
export type Output<J extends Job> = J["output"] extends TSchema ? Static<J["output"]> : void;

/** Keeps the exact types of the schemas */
export const defineJobs = <const J extends Jobs>(jobs: J) => jobs;

export const topics = {
  jobs: "bridge.jobs",
  replies: "bridge.replies",
  /** Jobs from `send` that failed every attempt, together with the error */
  failed: "bridge.failed",
};
export const workerGroup = "workers";

/** Message in bridge.jobs */
export interface JobMessage {
  id: string;
  job: string;
  input: unknown;
  /** Only for `call`: which process waits for the reply, and until when (ms since epoch) */
  reply?: { to: string; before: number };
}

/** Message in bridge.replies */
export interface ReplyMessage {
  id: string;
  to: string;
  output?: unknown;
  error?: string;
}

export type BridgeErrorCode =
  /** The data does not match the schema in jobs.ts */
  | "invalid"
  /** No reply in time: the workers are busy, down or the job is too slow */
  | "timeout"
  /** The handler threw an error; its text is in the message */
  | "failed"
  /** Kafka is unreachable */
  | "unavailable";

export class BridgeError extends Error {
  override name = "BridgeError";
  constructor(
    readonly code: BridgeErrorCode,
    message: string,
  ) {
    super(message);
  }
}

export const errorText = (error: unknown) => (error instanceof Error ? error.message : String(error));
