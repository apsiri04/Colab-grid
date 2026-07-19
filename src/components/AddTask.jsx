import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import "../styles/AddTask.css";

function AddTask() {
  const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [priority, setPriority] = useState("Medium");
const [assignee, setAssignee] = useState("");
const [dueDate, setDueDate] = useState("");

  const { tasks, setTasks } = useContext(TaskContext);

  function handleAddTask() {
    if (title.trim() === "") return;

const newTask = {
  id: Date.now(),
  title,
  description,
  assignee,
  dueDate,
  priority,
  status: "todo",
};
    setTasks([...tasks, newTask]);

    setTitle("");
    setDescription("");
setAssignee("");
setDueDate("");
setPriority("Medium");
  }

  function handleDelete(id) {
  const updatedTasks = tasks.filter(
    (task) => task.id !== id
  );

  setTasks(updatedTasks);
}

  return (
    <div className="add-task-page">

    <div className="add-task-container">

       <div className="add-task-left">

        <h2>Create New Task</h2>
    <div className="add-task-form">
      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <textarea
  placeholder="Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/>

<input
  type="text"
  placeholder="Assignee"
  value={assignee}
  onChange={(e) => setAssignee(e.target.value)}
/>

<input
  type="date"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
/>


<select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>
  <option>Low</option>
  <option>Medium</option>
  <option>High</option>
</select>

      <button onClick={handleAddTask}>
        Add Task
      </button>
    </div>
    </div>

 <div className="add-task-right">
  <h2>Recent Tasks</h2>

      {tasks.slice().reverse().map(task => (

        <div key={task.id} className="preview-card">

          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>👤 {task.assignee}</p>

          <p>📅 {task.dueDate}</p>

          <p>{task.priority}</p>

          <button
      className="delete-btn"
      onClick={() => handleDelete(task.id)}
    >
      Delete
    </button>

        </div>
      ))}
    </div>
    </div>
    </div>
  );
}

export default AddTask;