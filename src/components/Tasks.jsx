import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import AddTask from "./AddTask";
import TaskCard from "./TaskCard";

function Tasks() {
  const { tasks } = useContext(TaskContext);

  return (
    <div>
      <h1>Tasks</h1>

      <AddTask />

       <h2>All Tasks</h2>


  {
  tasks.map((task) => (
    <p key={task.id}>{task.title}</p>
  ))
}
    </div>
  );
}

export default Tasks;