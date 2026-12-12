import { useEffect, useState } from "react";
import { Todo } from "../Interfaces/Todo";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";

const STORAGE_KEY = "todos";

function load(): Todo[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const add = (text: string) =>
    setTodos((p) => [{ id: crypto.randomUUID(), text, done: false }, ...p]);

  const toggle = (id: string) =>
    setTodos((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const update = (id: string, text: string) =>
    setTodos((p) => p.map((t) => (t.id === id ? { ...t, text } : t)));

  const remove = (id: string) => setTodos((p) => p.filter((t) => t.id !== id));

  const left = todos.filter((t) => !t.done).length;

  return (
    <main className="page">
      <header>
        <h1>Görevlerim</h1>
        <p className="counter">
          {todos.length === 0 ? "Liste boş" : `${left} görev kaldı, toplam ${todos.length}`}
        </p>
      </header>
      <TodoForm onAdd={add} />
      <TodoList todos={todos} onToggle={toggle} onUpdate={update} onDelete={remove} />
    </main>
  );
}
