import { useState } from "react";

interface Props {
  onAdd: (text: string) => void;
}

// EKLE
export default function TodoForm({ onAdd }: Props) {
  const [text, setText] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onAdd(clean);
    setText("");
  };

  return (
    <form className="todo-form" onSubmit={submit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yeni görev yaz"
        aria-label="Yeni görev"
      />
      <button type="submit" className="btn btn-primary">Ekle</button>
    </form>
  );
}
