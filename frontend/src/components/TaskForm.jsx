import { useState } from "react";
import { createTask } from "../api";

export default function TaskForm({ refresh }) {
  const [title, setTitle] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await createTask(title);
    setTitle("");
    refresh();
  };

  return (
    <form onSubmit={submit} className="task-form">
      <input
        value={title}
        placeholder="New task"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
