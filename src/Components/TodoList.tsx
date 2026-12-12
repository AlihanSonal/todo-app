import { Todo } from "../Interfaces/Todo";
import TodoItem from "./TodoItem";

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

// LİSTELE
export default function TodoList({ todos, ...handlers }: Props) {
  if (todos.length === 0) {
    return <p className="empty">Henüz görev yok. Yukarıdan ilk görevini ekle.</p>;
  }
  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} {...handlers} />
      ))}
    </ul>
  );
}
