import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

const load = () => api.tasks.get();
export type Task = NonNullable<Awaited<ReturnType<typeof load>>["data"]>[number];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>();
  const [error, setError] = useState<string>();

  /** Выполняет запрос и перечитывает список. false, если что-то не удалось. */
  const run = useCallback(async (request?: Promise<{ error: unknown }>) => {
    const changed = await request;
    const list = await load();
    if (list.data) setTasks(list.data);
    const failed = Boolean(changed?.error || list.error);
    setError(failed ? "Запрос не выполнен. Проверь, что сервер API запущен." : undefined);
    return !failed;
  }, []);

  useEffect(() => void run(), [run]);

  return {
    tasks,
    error,
    add: (title: string) => run(api.tasks.post({ title })),
    setDone: (id: string, done: boolean) => run(api.tasks({ id }).patch({ done })),
    remove: (id: string) => run(api.tasks({ id }).delete()),
  };
}
