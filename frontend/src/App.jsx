import { useEffect, useState } from "react";
import { fetchAllTodos, createTodo } from "./api/todoApi";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const data = await fetchAllTodos();
        setTodos(data);
      } catch (err) {
        console.error("Failed to fetch todos:", err);
      }
    };
    loadTodos();
  }, []);

  const handleAdd = async (title, description) => {
    try {
      const newTodo = await createTodo(title, description);
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err) {
      console.error("Failed to create todo:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>
      <TodoForm onAdd={handleAdd} />
      <hr />
      <TodoList todos={todos} />
    </div>
  );
}

export default App;