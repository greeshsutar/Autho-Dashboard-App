import { deleteTask } from "../api";

export default function TaskList({ tasks, refresh }) {
  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <li key={t._id}>
          {t.title}
          <button
            onClick={async () => {
              await deleteTask(t._id);
              refresh();
            }}
          >
            X
          </button>
        </li>
      ))}
    </ul>
  );
}
