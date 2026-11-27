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
