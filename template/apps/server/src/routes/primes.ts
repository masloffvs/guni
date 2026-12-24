import { $bridge, BridgeError } from "@app/bridge";
import { Elysia, status, t } from "elysia";

const parts = 8;

/** Example of moving a calculation to the workers: the range is split and the parts run on different replicas */
export const primeRoutes = new Elysia({ prefix: "/primes" }).get(
  "/",
  async ({ query: { to } }) => {
    const size = Math.ceil(to / parts);
    const ranges = Array.from({ length: parts }, (_, i) => ({ from: Math.min(i * size, to), to: Math.min((i + 1) * size, to) }));
    try {
      const results = await Promise.all(ranges.map((range) => $bridge.call("countPrimes", range)));
      return {
        count: results.reduce((sum, r) => sum + r.count, 0),
        workers: [...new Set(results.map((r) => r.worker))],
      };
    } catch (error) {
      if (!(error instanceof BridgeError)) throw error;
      // The details are for the log, not for the client
      console.error("primes:", error.code, error.message);
      return error.code === "timeout" ? status(504, "Workers did not answer in time") : status(503, "Workers are unavailable");
    }
  },
  { query: t.Object({ to: t.Integer({ minimum: 0, maximum: 5_000_000 }) }) },
);
