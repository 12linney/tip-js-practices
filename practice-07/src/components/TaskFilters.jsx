const emptyFilters = { q: '', completed: '', priority: '', categoryId: '' };

export default function TaskFilters({ filters, categories, onChange }) {
  function handleField(event) {
    const { name, value } = event.target;
    onChange({ ...filters, [name]: value });
  }

  return (
    <section aria-label="Фильтры">
      <h2>Фильтры</h2>

      <label>
        Поиск по названию
        <input type="text" name="q" value={filters.q} onChange={handleField} />
      </label>

      <label>
        Статус
        <select name="completed" value={filters.completed} onChange={handleField}>
          <option value="">Все</option>
          <option value="false">В работе</option>
          <option value="true">Выполнено</option>
        </select>
      </label>

      <label>
        Приоритет
        <select name="priority" value={filters.priority} onChange={handleField}>
          <option value="">Любой</option>
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
      </label>

      <label>
        Категория
        <select name="categoryId" value={filters.categoryId} onChange={handleField}>
          <option value="">Все</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <button type="button" onClick={() => onChange(emptyFilters)}>
        Сбросить фильтры
      </button>
    </section>
  );
}
