import { createContext, useState, useEffect } from "react";
export const TaskContext = createContext();

function TaskProvider({ children }) {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }
}, []);

useEffect(() => {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;
