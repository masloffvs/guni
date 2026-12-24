import { Alert, Button, Checkbox, ConsoleLayout, DataTable, Icon, IconButton, Metric, MetricGrid, PageHeader, SideNav, Spinner, TopBar } from "console-ui";
import { useState } from "react";
import { CreateTask } from "./components/CreateTask";
import { useTasks } from "./useTasks";

export function App() {
  const { tasks, error, add, setDone, remove } = useTasks();
  const [creating, setCreating] = useState(false);
  const done = tasks?.filter((t) => t.done).length ?? 0;

  return (
    <ConsoleLayout
      header={(toggle) => <TopBar brand="__NAME__" onToggleNav={toggle} />}
      nav={(collapsed, toggle) => (
        <SideNav
          title="Разделы"
          icon={<Icon name="dashboard" />}
          items={[{ href: "/", label: "Задачи", icon: <Icon name="table" />, active: true }]}
          collapsed={collapsed}
          onToggle={toggle}
        />
      )}
    >
      <PageHeader
        title="Задачи"
        actions={
          <Button variant="text" onClick={() => setCreating(true)}>
            <Icon name="add" className="size-4" />
            Создать
          </Button>
        }
      />
      {error && <Alert tone="danger">{error}</Alert>}
      {!tasks && !error && <Spinner />}
      {tasks && (
        <div className="flex flex-col gap-3">
          {/* Metric обёрнут в block() из Million */}
          <MetricGrid>
            <Metric label="Всего" value={tasks.length} />
            <Metric label="Готово" value={done} />
          </MetricGrid>
          <DataTable
            rows={tasks}
            rowKey={(t) => t.id}
            emptyText="Задач пока нет"
            columns={[
              { header: "Готово", cell: (t) => <Checkbox aria-label={`Готово: ${t.title}`} checked={t.done} onChange={(e) => setDone(t.id, e.target.checked)} /> },
              { header: "Название", cell: (t) => t.title, sort: (t) => t.title },
              { header: "Создана", cell: (t) => new Date(t.createdAt).toLocaleString("ru"), sort: (t) => new Date(t.createdAt).getTime() },
              { header: "Действия", cell: (t) => <IconButton icon={<Icon name="delete" />} label={`Удалить: ${t.title}`} onClick={() => remove(t.id)} /> },
            ]}
          />
        </div>
      )}
      <CreateTask open={creating} onClose={() => setCreating(false)} onCreate={add} />
    </ConsoleLayout>
  );
}
