import { useState } from 'react';
import { tasks as initialTasks, categories } from './data.js';
import { createInitialFilters } from './variant.js';
import { selectTasks, getTaskStats, addTask, updateTask, toggleTask, removeTask } from './domain/task-service.js';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';

export default function App() {
  const [tasks, setTasks] = useState(() => initialTasks.map(task => ({ ...task })));
  const [filters, setFilters] = useState(createInitialFilters);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const visibleTasks = selectTasks(tasks, filters);
  const stats = getTaskStats(tasks);
  const editingTask = tasks.find(task => task.id === editingId) ?? null;

  function handleSave(value) {
    if (editingId !== null) {
      if (editingTask === null) return false;
      setTasks(previous => updateTask(previous, editingId, value));
      setEditingId(null);
      setMessage('Задача изменена.');
      return true;
    }
    setTasks(previous => {
      const newId = Math.max(0, ...previous.map(task => task.id)) + 1;
      return addTask(previous, value, newId);
    });
    setMessage('Задача добавлена.');
    return true;
  }

  function handleToggle(id) {
    setTasks(previous => toggleTask(previous, id));
    setMessage('Статус задачи изменён.');
  }

  function handleEdit(id) {
    setEditingId(id);
    setMessage('');
  }

  function handleCancel() {
    setEditingId(null);
    setMessage('Редактирование отменено.');
  }

  function handleDelete(id) {
    const task = tasks.find(item => item.id === id);
    if (!task) return;
    if (!window.confirm(`Удалить задачу «${task.title}»?`)) return;
    setTasks(previous => removeTask(previous, id));
    if (id === editingId) setEditingId(null);
    setMessage('Задача удалена.');
  }

  return (
    <main>
      <h1>Задачи на React</h1>
      <p>ПР7: данные в памяти. Обновление страницы восстанавливает исходный набор.</p>
      <p role="status">{message}</p>
      <TaskStats stats={stats} />
      <TaskFilters filters={filters} categories={categories} onChange={setFilters} />
      {}
      <TaskForm
        key={editingId ?? 'new'}
        categories={categories}
        initialTask={editingTask}
        onSave={handleSave}
        onCancel={handleCancel}
      />
      <TaskList
        tasks={visibleTasks}
        totalCount={tasks.length}
        categories={categories}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  );
}
