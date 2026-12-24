import { $bridge } from "@app/bridge";
import { hostname } from "node:os";
import { countPrimes } from "./countPrimes";

// This file also runs in the calculation thread, so keep only the handlers here
$bridge.serve({
  countPrimes: ({ from, to }) => ({ count: countPrimes(from, to), worker: hostname() }),
  heartbeat: ({ sentAt }) => console.log(`Heartbeat from the timer, on the way for ${Date.now() - Date.parse(sentAt)} ms`),
});
