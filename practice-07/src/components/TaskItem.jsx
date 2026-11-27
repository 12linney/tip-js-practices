const priorityNames = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };

export default function TaskItem({ task, categoryName, onToggle, onEdit, onDelete }) {
  return (
    <li>
      <strong>{task.title}</strong>
      <p>
        Статус: {task.completed ? 'Выполнена' : 'В работе'} · Приоритет: {priorityNames[task.priority]} · Категория: {categoryName}
      </p>
      <div className="actions">
        <button type="button" onClick={() => onToggle(task.id)} aria-label={`Сменить статус: ${task.title}`}>
          {task.completed ? 'Вернуть в работу' : 'Завершить'}
        </button>
        <button type="button" onClick={() => onEdit(task.id)} aria-label={`Редактировать: ${task.title}`}>
          Редактировать
        </button>
        <button type="button" onClick={() => onDelete(task.id)} aria-label={`Удалить: ${task.title}`}>
          Удалить
        </button>
      </div>
    </li>
  );
}
