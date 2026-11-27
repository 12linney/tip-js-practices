import { useState } from 'react';
import { validateTaskDraft } from '../domain/task-service.js';

function createEmptyDraft(categories) {
  return { title: '', priority: 'medium', categoryId: categories[0] ? String(categories[0].id) : '' };
}
export default function TaskForm({ categories, initialTask = null, onSave, onCancel }) {
  const [draft, setDraft] = useState(() =>
    initialTask
      ? {
          title: initialTask.title,
          priority: initialTask.priority,
          categoryId: String(initialTask.categoryId), 
        }
      : createEmptyDraft(categories)
  );
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');
  function handleField(event) {
    const { name, value } = event.target;
    setDraft({ ...draft, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaveError('');

    const result = validateTaskDraft(draft, categories);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});

    const saved = onSave(result.value);
    if (saved) {
      setDraft(createEmptyDraft(categories));
    } else {
      setSaveError('Не удалось сохранить задачу. Возможно, она уже удалена.');
    }
  }

  return (
    <section aria-label="Форма задачи">
      <h2>{initialTask ? 'Редактирование задачи' : 'Новая задача'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="task-title">Название</label>
        <input
          id="task-title"
          type="text"
          name="title"
          value={draft.title}
          onChange={handleField}
          aria-invalid={errors.title ? 'true' : 'false'}
          aria-describedby={errors.title ? 'task-title-error' : undefined}
        />
        {errors.title && <p id="task-title-error" className="error">{errors.title}</p>}

        <label htmlFor="task-priority">Приоритет</label>
        <select
          id="task-priority"
          name="priority"
          value={draft.priority}
          onChange={handleField}
          aria-invalid={errors.priority ? 'true' : 'false'}
          aria-describedby={errors.priority ? 'task-priority-error' : undefined}
        >
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
        {errors.priority && <p id="task-priority-error" className="error">{errors.priority}</p>}

        <label htmlFor="task-category">Категория</label>
        <select
          id="task-category"
          name="categoryId"
          value={draft.categoryId}
          onChange={handleField}
          aria-invalid={errors.categoryId ? 'true' : 'false'}
          aria-describedby={errors.categoryId ? 'task-category-error' : undefined}
        >
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.categoryId && <p id="task-category-error" className="error">{errors.categoryId}</p>}

        {saveError && <p role="alert">{saveError}</p>}

        <div className="actions">
          <button type="submit">{initialTask ? 'Сохранить' : 'Добавить'}</button>
          {initialTask && (
            <button type="button" onClick={onCancel}>
              Отмена
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
