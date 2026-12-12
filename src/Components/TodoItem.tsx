import { useState } from "react";
import { Todo } from "../Interfaces/Todo";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void; // GÜNCELLE
  onDelete: (id: string) => void; // SİL
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const save = () => {
    const clean = draft.trim();
    if (clean) onUpdate(todo.id, clean);
    else setDraft(todo.text);
    setEditing(false);
  };

  return (
    <li className={`todo-item ${todo.done ? "is-done" : ""}`}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label="Tamamlandı"
      />

      {editing ? (
        <input
          className="edit-input"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") {
              setDraft(todo.text);
              setEditing(false);
            }
          }}
        />
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}

      <div className="actions">
        {editing ? (
          <button className="btn btn-primary" onClick={save}>Kaydet</button>
        ) : (
          <button className="btn btn-ghost" onClick={() => setEditing(true)}>Düzenle</button>
        )}
        <button className="btn btn-danger" onClick={() => onDelete(todo.id)}>Sil</button>
      </div>
    </li>
  );
}
