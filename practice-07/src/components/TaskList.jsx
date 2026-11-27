import TaskItem from './TaskItem.jsx';
export default function TaskList({ tasks, totalCount, categories, onToggle, onEdit, onDelete }) {
  return (
    <section aria-label="Список задач">
      <h2>Задачи</h2>
      <p>Найдено: {tasks.length}</p>
      {tasks.length === 0 ? (
        <p>{totalCount === 0 ? 'Задач пока нет. Добавьте первую.' : 'По выбранным фильтрам задач не найдено.'}</p>
      ) : (
        <ul>
          {tasks.map(task => {
            const category = categories.find(item => item.id === task.categoryId);
            return (
              <TaskItem
                key={task.id}
                task={task}
                categoryName={category ? category.name : 'Без категории'}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            );
          })}
        </ul>
      )}
    </section>
  );
}
