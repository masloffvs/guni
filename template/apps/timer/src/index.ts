import { $bridge } from "@app/bridge";

const tz = process.env.TIMEZONE ?? "UTC";

/** The timer only puts jobs in the queue, the workers do them. A failed run is logged and the schedule goes on. */
function every(cron: string, name: string, run: () => Promise<void>) {
  const next = Bun.cron.parse(cron, Date.now(), { tz });
  Bun.cron(
    cron,
    async () => {
      try {
        await run();
      } catch (error) {
        console.error(`${name}:`, error);
      }
    },
    { tz },
  );
  console.log(`${name}: ${cron} (${tz}), next run ${next?.toISOString()}`);
}

// minute hour day month weekday
every("* * * * *", "heartbeat", () => $bridge.send("heartbeat", { sentAt: new Date().toISOString() }));
