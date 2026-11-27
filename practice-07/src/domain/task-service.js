const PRIORITIES = ['low', 'medium', 'high'];
export function validateTaskDraft(draft, categories) {
  const errors = {};

  let title = '';
  if (typeof draft.title !== 'string') {
    errors.title = 'Название должно быть строкой';
  } else {
    title = draft.title.trim();
    if (title.length === 0) {
      errors.title = 'Введите название задачи';
    } else if (title.length > 100) {
      errors.title = 'Название не длиннее 100 символов';
    }
  }

  if (!PRIORITIES.includes(draft.priority)) {
    errors.priority = 'Выберите приоритет из списка';
  }

  let categoryId = null;
  if (typeof draft.categoryId === 'number' && Number.isInteger(draft.categoryId)) {
    categoryId = draft.categoryId;
  } else if (typeof draft.categoryId === 'string' && /^\d+$/.test(draft.categoryId)) {
    categoryId = Number(draft.categoryId);
  }
  if (categoryId === null || !categories.some(category => category.id === categoryId)) {
    errors.categoryId = 'Выберите существующую категорию';
  }

  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    value: valid ? { title, priority: draft.priority, categoryId } : null,
    errors,
  };
}

export function selectTasks(tasks, filters) {
  const query = filters.q.trim().toLowerCase();

  return tasks.filter(task => {
    if (query !== '' && !task.title.toLowerCase().includes(query)) return false;
    if (filters.completed === 'true' && !task.completed) return false;
    if (filters.completed === 'false' && task.completed) return false;
    if (filters.priority !== '' && task.priority !== filters.priority) return false;
    if (filters.categoryId !== '' && task.categoryId !== Number(filters.categoryId)) return false;
    return true;
  });
}

export function getTaskStats(tasks) {
  const completed = tasks.filter(task => task.completed).length;
  return { total: tasks.length, completed, active: tasks.length - completed };
}

export function addTask(tasks, value, id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('id должен быть положительным целым числом');
  }
  if (tasks.some(task => task.id === id)) {
    throw new Error('Задача с таким id уже существует');
  }
  const newTask = {
    id,
    title: value.title,
    priority: value.priority,
    categoryId: value.categoryId,
    completed: false,
  };
  return [...tasks, newTask];
}

export function updateTask(tasks, id, value) {
  return tasks.map(task =>
    task.id === id
      ? { ...task, title: value.title, priority: value.priority, categoryId: value.categoryId }
      : task
  );
}

export function toggleTask(tasks, id) {
  return tasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task));
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}
