import { Alert, Button, Checkbox, ConsoleLayout, DataTable, Icon, IconButton, Metric, MetricGrid, PageHeader, Select, SideNav, Spinner, TopBar, locales, useLocale, type Locale } from "console-ui";
import { useState } from "react";
import { CreateTask } from "./components/CreateTask";
import { useTexts } from "./i18n";
import { useTasks } from "./useTasks";

export function App({ onLocaleChange }: { onLocaleChange: (locale: Locale) => void }) {
  const t = useTexts();
  const locale = useLocale();
  const { tasks, failed, add, setDone, remove } = useTasks();
  const [creating, setCreating] = useState(false);
  const done = tasks?.filter((task) => task.done).length ?? 0;

  return (
    <ConsoleLayout
      header={(toggle) => (
        <TopBar
          brand="__NAME__"
          onToggleNav={toggle}
          actions={<Select label={t.language} options={locales} value={locale} onChange={(value) => onLocaleChange(value as Locale)} />}
        />
      )}
      nav={(collapsed, toggle) => (
        <SideNav
          title={t.sections}
          icon={<Icon name="dashboard" />}
          items={[{ href: "/", label: t.tasks, icon: <Icon name="table" />, active: true }]}
          collapsed={collapsed}
          onToggle={toggle}
        />
      )}
    >
      <PageHeader
        title={t.tasks}
        actions={
          <Button variant="text" onClick={() => setCreating(true)}>
            <Icon name="add" className="size-4" />
            {t.create}
          </Button>
        }
      />
      {failed && <Alert tone="danger">{t.requestFailed}</Alert>}
      {!tasks && !failed && <Spinner />}
      {tasks && (
        <div className="flex flex-col gap-3">
          {/* Metric is wrapped in Million's block() */}
          <MetricGrid>
            <Metric label={t.total} value={tasks.length} />
            <Metric label={t.done} value={done} />
          </MetricGrid>
          <DataTable
            rows={tasks}
            rowKey={(task) => task.id}
            emptyText={t.noTasks}
            columns={[
              { header: t.done, cell: (task) => <Checkbox aria-label={`${t.done}: ${task.title}`} checked={task.done} onChange={(e) => setDone(task.id, e.target.checked)} /> },
              { header: t.title, cell: (task) => task.title, sort: (task) => task.title },
              { header: t.created, cell: (task) => new Date(task.createdAt).toLocaleString(locale), sort: (task) => new Date(task.createdAt).getTime() },
              { header: t.actions, cell: (task) => <IconButton icon={<Icon name="delete" />} label={`${t.delete}: ${task.title}`} onClick={() => remove(task.id)} /> },
            ]}
          />
        </div>
      )}
      <CreateTask open={creating} onClose={() => setCreating(false)} onCreate={add} />
    </ConsoleLayout>
  );
}
