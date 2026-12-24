import { Type } from "@sinclair/typebox";
import { defineJobs } from "./protocol";

/**
 * Every job the workers can run: what goes in and what comes back. Handlers are in apps/worker/src/index.ts.
 * Data travels as JSON of up to 1 MB: pass ids or links instead of large files.
 */
export const jobs = defineJobs({
  countPrimes: {
    input: Type.Object({ from: Type.Integer({ minimum: 0 }), to: Type.Integer({ minimum: 0 }) }),
    output: Type.Object({ count: Type.Integer(), worker: Type.String() }),
    timeoutMs: 20_000,
  },
  heartbeat: {
    input: Type.Object({ sentAt: Type.String() }),
  },
});
