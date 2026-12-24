import { useCallback, useEffect, useState } from "react";
import { api } from "../api";

const load = () => api.tasks.get();
export type Task = NonNullable<Awaited<ReturnType<typeof load>>["data"]>[number];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>();
  const [failed, setFailed] = useState(false);

  /** Runs a request and reloads the list. Returns false if anything failed. */
  const run = useCallback(async (request?: Promise<{ error: unknown }>) => {
    const changed = await request;
    const list = await load();
    if (list.data) setTasks(list.data);
    const ok = !changed?.error && !list.error;
    setFailed(!ok);
    return ok;
  }, []);

  useEffect(() => void run(), [run]);

  return {
    tasks,
    failed,
    add: (title: string) => run(api.tasks.post({ title })),
    setDone: (id: string, done: boolean) => run(api.tasks({ id }).patch({ done })),
    remove: (id: string) => run(api.tasks({ id }).delete()),
  };
}
