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
          title="Sections"
          icon={<Icon name="dashboard" />}
          items={[{ href: "/", label: "Tasks", icon: <Icon name="table" />, active: true }]}
          collapsed={collapsed}
          onToggle={toggle}
        />
      )}
    >
      <PageHeader
        title="Tasks"
        actions={
          <Button variant="text" onClick={() => setCreating(true)}>
            <Icon name="add" className="size-4" />
            Create
          </Button>
        }
      />
      {error && <Alert tone="danger">{error}</Alert>}
      {!tasks && !error && <Spinner />}
      {tasks && (
        <div className="flex flex-col gap-3">
          {/* Metric is wrapped in Million's block() */}
          <MetricGrid>
            <Metric label="Total" value={tasks.length} />
            <Metric label="Done" value={done} />
          </MetricGrid>
          <DataTable
            rows={tasks}
            rowKey={(t) => t.id}
            emptyText="No tasks yet"
            columns={[
              { header: "Done", cell: (t) => <Checkbox aria-label={`Done: ${t.title}`} checked={t.done} onChange={(e) => setDone(t.id, e.target.checked)} /> },
              { header: "Title", cell: (t) => t.title, sort: (t) => t.title },
              { header: "Created", cell: (t) => new Date(t.createdAt).toLocaleString(), sort: (t) => new Date(t.createdAt).getTime() },
              { header: "Actions", cell: (t) => <IconButton icon={<Icon name="delete" />} label={`Delete: ${t.title}`} onClick={() => remove(t.id)} /> },
            ]}
          />
        </div>
      )}
      <CreateTask open={creating} onClose={() => setCreating(false)} onCreate={add} />
    </ConsoleLayout>
  );
}
