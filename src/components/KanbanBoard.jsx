import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import "../styles/KanbanBoard.css";
import { DragDropContext } from "@hello-pangea/dnd";
import KanbanColumn from "./KanbanColumn";
import Navbar from "../components/Navbar";
import AddTask from "./AddTask";

function KanbanBoard() {
  const [searchTerm, setSearchTerm] = useState("");

  const { tasks, setTasks } = useContext(TaskContext);  //filter()-->creates a new array containing only the matching tasks.

const todoTasks = tasks.filter(
  (task) =>
    task.status === "todo" &&
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
);

  const progressTasks = tasks.filter(
   (task) =>
    task.status === "progress" &&
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
);

  const doneTasks = tasks.filter(
   (task) =>
    task.status === "done" &&
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
);

 function handleDragEnd(result) {

  const { destination, draggableId } = result;

  // If dropped outside any column
  if (!destination) return;

  // Don't do anything if dropped in the same column
  if (destination.droppableId === result.source.droppableId) {
    return;
  }

  const updatedTasks = tasks.map((task) => {

    if (task.id.toString() === draggableId) {

      return {
        ...task,
        status: destination.droppableId,
      };

    }

    return task;

  });

  setTasks(updatedTasks);

}

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <h1>Kanban Board</h1>
        <div className="search-container">
  <input
    type="text"
    placeholder="🔍 Search Tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
    <div className="kanban-board">

      <KanbanColumn
        title="To Do"
        tasks={todoTasks}
          status="todo"
      />

      <KanbanColumn
        title="In Progress"
        tasks={progressTasks}
          status="progress"
      />

      <KanbanColumn
        title="Done"
        tasks={doneTasks}
          status="done"
      />

    </div>
    </DragDropContext>
    </>
  );
}

export default KanbanBoard;