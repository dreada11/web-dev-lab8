import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import { useTodos } from './context/TodoContext';
import './App.css';

function App() {
  const { todos, filter } = useTodos();

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>Todo-лист</h1>
      <TodoForm />
      <TodoFilters />
      <TodoList todos={filteredTodos} />
    </div>
  );
}

export default App;