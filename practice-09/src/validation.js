import { ApiError } from './errors.js';

const PRIORITIES = ['low', 'medium', 'high'];
const NAMES = ['completed', 'priority', 'categoryId', 'q'];

const invalid = message => new ApiError(400, 'INVALID_QUERY', message);

// raw: строка; результат: безопасное положительное целое либо null.
export function parsePositiveId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) ? value : null;
}

// URLSearchParams -> { completed: boolean|null, priority: string|null,
// categoryId: number|null, q: string }. Ошибка: ApiError(400, 'INVALID_QUERY', ...).
// Неизвестные и повторяющиеся параметры запрещены. Правила — в методичке.
export function parseFilters(searchParams) {
  for (const name of searchParams.keys()) {
    if (!NAMES.includes(name)) throw invalid(`Неизвестный параметр: ${name}.`);
  }
  for (const name of NAMES) {
    if (searchParams.getAll(name).length > 1) throw invalid(`Параметр ${name} указан несколько раз.`);
  }
  const filters = { completed: null, priority: null, categoryId: null, q: '' };
  if (searchParams.has('completed')) {
    const raw = searchParams.get('completed');
    if (raw !== 'true' && raw !== 'false') throw invalid('Параметр completed должен быть true или false.');
    filters.completed = raw === 'true';
  }
  if (searchParams.has('priority')) {
    const raw = searchParams.get('priority');
    if (!PRIORITIES.includes(raw)) throw invalid('Параметр priority должен быть low, medium или high.');
    filters.priority = raw;
  }
  if (searchParams.has('categoryId')) {
    const id = parsePositiveId(searchParams.get('categoryId'));
    if (id === null) throw invalid('Параметр categoryId должен быть положительным целым числом.');
    filters.categoryId = id;
  }
  if (searchParams.has('q')) {
    const q = searchParams.get('q').trim();
    if (q.length > 100) throw invalid('Параметр q не должен быть длиннее 100 символов.');
    filters.q = q;
  }
  return filters;
}
