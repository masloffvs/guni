import { Admin, ConfigResourceTypes, Consumer, IncrementalAlterConfigOperationTypes, Producer, ShareConsumer, stringDeserializers, stringSerializers } from "@platformatic/kafka";
import { topics, workerGroup } from "./protocol";

const connection = (clientId: string) => {
  const brokers = process.env.KAFKA_BROKERS;
  if (!brokers) throw new Error("KAFKA_BROKERS is not set");
  return { clientId, bootstrapBrokers: brokers.split(",") };
};

const minute = 60_000;

async function createTopics() {
  const admin = new Admin(connection("bridge-admin"));
  try {
    const known = await admin.listTopics();
    // One partition each: Kafka splits partitions between workers, and with several of them a job could wait
    // for a busy worker while others are idle. A single one is shared by all.
    const create = (topic: string, retentionMs: number) =>
      known.includes(topic) ? undefined : admin.createTopics({ topics: [topic], partitions: 1, replicas: 1, configs: [{ name: "retention.ms", value: String(retentionMs) }] });
    await create(topics.jobs, 7 * 24 * 60 * minute);
    await create(topics.replies, 10 * minute);
    await create(topics.failed, 30 * 24 * 60 * minute);
    // Otherwise jobs sent before the first worker started would be skipped
    await admin.incrementalAlterConfigs({
      resources: [
        {
          resourceType: ConfigResourceTypes.GROUP,
          resourceName: workerGroup,
          configs: [{ name: "share.auto.offset.reset", configOperation: IncrementalAlterConfigOperationTypes.SET, value: "earliest" }],
        },
      ],
    });
  } finally {
    await admin.close();
  }
}

/** Prepares Kafka on the first start. All processes start together and get in each other's way, hence the attempts. */
export async function prepare() {
  for (let attempt = 1; ; attempt++) {
    try {
      return await createTopics();
    } catch (error) {
      if (attempt === 5) throw error;
      await Bun.sleep(300 * attempt + Math.random() * 300);
    }
  }
}

export const createProducer = () => new Producer({ ...connection("bridge-producer"), serializers: stringSerializers });

/** Every process reads all replies on its own, starting with the ones sent after `from` (or after now) */
export async function readReplies(id: string, from?: bigint) {
  const consumer = new Consumer({ ...connection(id), groupId: `replies-${id}`, deserializers: stringDeserializers, autocommit: false });
  try {
    const offset = from ?? (await consumer.listOffsets({ topics: [topics.replies] })).get(topics.replies)![0]!;
    const stream = await consumer.consume({ topics: [topics.replies], mode: "manual", offsets: [{ topic: topics.replies, partition: 0, offset }], maxWaitTime: 1000 });
    return { consumer, stream };
  } catch (error) {
    await consumer.close(true).catch(() => {});
    throw error;
  }
}

/**
 * Workers form a share group: Kafka hands out jobs one by one to whoever is free, so there can be any number
 * of workers. A job is locked while it runs; if the worker dies, another one gets it.
 */
export async function readJobs(id: string) {
  const consumer = new ShareConsumer({ ...connection(id), groupId: workerGroup, acknowledgementMode: "explicit", maxRecords: 1, highWaterMark: 1, deserializers: stringDeserializers });
  try {
    const stream = await consumer.consume({ topics: [topics.jobs] });
    // The client cannot turn prefetch off, and a busy worker would hold on to the next job instead of leaving it to others
    (stream as unknown as { _readableState: { highWaterMark: number } })._readableState.highWaterMark = 0;
    return { consumer, stream };
  } catch (error) {
    await consumer.close(true).catch(() => {});
    throw error;
  }
}
export type JobsReader = Awaited<ReturnType<typeof readJobs>>;
export type JobRecord = JobsReader["stream"] extends AsyncIterable<infer M> ? M : never;
