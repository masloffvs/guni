import { jobs } from "./jobs";
import { $bridgeKit } from "./kit";

export { BridgeError } from "./protocol";

/** Sends jobs to the workers and, in apps/worker, runs them. Contract: jobs.ts */
export const $bridge = $bridgeKit(jobs);
