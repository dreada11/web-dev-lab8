import { useTodos } from '../context/TodoContext';

export default function TodoFilters() {
  const { filter, setFilter, activeCount, hasCompleted, clearCompleted } = useTodos();

  return (
    <div className="controls">
      <div className="filters">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Все</button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Активные</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Выполненные</button>
      </div>
      <div className="stats">
        <span>Осталось: {activeCount}</span>
        {hasCompleted && <button className="clear-btn" onClick={clearCompleted}>Очистить выполненные</button>}
      </div>
    </div>
  );
}