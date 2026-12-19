import TodoItem from './TodoItem';

export default function TodoList({ todos }) {
  if (todos.length === 0) {
    return <p className="empty-text">Задач пока нет</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}