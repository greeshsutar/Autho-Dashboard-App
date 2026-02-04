import { useEffect, useState } from "react";
import { getTasks } from "../api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    const data = await getTasks();
    if (Array.isArray(data)) setTasks(data);
  };

  useEffect(() => {
    (async () => {
      await load();
    })();
  }, []);

  return (
    <div className="dashboard">
      <TaskForm refresh={load} />
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <TaskList tasks={tasks} refresh={load} />
      )}
    </div>
  );
}
