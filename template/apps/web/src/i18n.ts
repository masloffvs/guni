import { useLocale, type Locale } from "console-ui";

const en = {
  actions: "Actions",
  cancel: "Cancel",
  create: "Create",
  created: "Created",
  delete: "Delete",
  done: "Done",
  language: "Language",
  newTask: "New task",
  noTasks: "No tasks yet",
  requestFailed: "Request failed. Check that the API server is running.",
  sections: "Sections",
  tasks: "Tasks",
  title: "Title",
  total: "Total",
};

const ru: typeof en = {
  actions: "Действия",
  cancel: "Отмена",
  create: "Создать",
  created: "Создана",
  delete: "Удалить",
  done: "Готово",
  language: "Язык",
  newTask: "Новая задача",
  noTasks: "Задач пока нет",
  requestFailed: "Запрос не выполнен. Проверь, что сервер API запущен.",
  sections: "Разделы",
  tasks: "Задачи",
  title: "Название",
  total: "Всего",
};

const texts: Record<Locale, typeof en> = { en, ru };

/** App texts in the current language. console-ui translates its own labels. */
export const useTexts = () => texts[useLocale()];
