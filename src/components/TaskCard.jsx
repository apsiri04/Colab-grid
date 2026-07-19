import { useContext, useState, useRef, useEffect } from "react";
import { TaskContext } from "../context/TaskContext";
import { Draggable } from "@hello-pangea/dnd";
import "../styles/TaskCard.css";

function TaskCard({ task, index }) {
  const { tasks, setTasks } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);  //isEditing->false,show task normally; true,show input box.  Instead of changing pages, we're changing how one task card is displayed.
  const [editedTitle, setEditedTitle] = useState(task.title);  //editedtitle->Stores whatever the user types.

  const inputRef = useRef(null); 

  function handleDelete() {
    const updatedTasks = tasks.filter(
      (t) => t.id !== task.id
    );

    setTasks(updatedTasks);
  }

  function handleSave() {
  const updatedTasks = tasks.map((t) => {
    if (t.id === task.id) {
      return {
        ...t,
        title: editedTitle,
      };
    }

    return t;
  });

  setTasks(updatedTasks);

  setIsEditing(false);
}

function handleStatusChange(e) {
  const updatedTasks = tasks.map((t) => {
    if (t.id === task.id) {
      return {
        ...t,
        status: e.target.value,
      };
    }

    return t;
  });

  setTasks(updatedTasks);
}

return (
    <Draggable
    draggableId={task.id.toString()}
    index={index}
  >
    
    {(provided) => (
  <div className="task-card"
  ref={provided.innerRef}
        {...provided.draggableProps}
        {...provided.dragHandleProps}>

   {
  isEditing ? (

    <input
      ref={inputRef}
      value={editedTitle}
      onChange={(e) => setEditedTitle(e.target.value)}
    />

  ) : (

<div className="task-content">
  <h3>{task.title}</h3>

  <p>{task.description}</p>

  <div className="task-info">
    <p>👤 {task.assignee || "Unassigned"}</p>

    <p>📅 {task.dueDate || "No Date"}</p>
  </div>

  <span className={`priority ${task.priority.toLowerCase()}`}>
    {task.priority}
  </span>
</div>

  )
}

<div className="task-status">

  <label>Status :</label>

  <select value={task.status} onChange={handleStatusChange}>
    <option value="todo">To Do</option>

    <option value="progress">
      In Progress
    </option>

    <option value="done">
      Done
    </option>
  </select>

</div>

    <div className="task-buttons">

  {
    isEditing ? (
      <>
        <button onClick={handleSave}>
          Save
        </button>

        <button onClick={() => setIsEditing(false)}>
          Cancel
        </button>
      </>
    ) : (
      <>
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>

        <button onClick={handleDelete}>
          Delete
        </button>
      </>
    )
  }
  

</div>
  </div>
    )}
  </Draggable>
);
}

export default TaskCard;