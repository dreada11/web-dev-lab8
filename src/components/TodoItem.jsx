import { useState } from 'react';
import { useTodos } from '../context/TodoContext';

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos(); // Берем функции из контекста
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim() && editText.trim() !== todo.text) {
      editTodo(todo.id, editText.trim());
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
      
      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span onDoubleClick={() => setIsEditing(true)} className="todo-text">
          {todo.text}
        </span>
      )}
      
      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        Удалить
      </button>
    </li>
  );
}