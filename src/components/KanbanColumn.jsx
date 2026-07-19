import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import "../styles/KanbanColumn.css";

function KanbanColumn({ title, tasks, status}) {
return (
  <Droppable droppableId={status}>
    {(provided) => (
      <div
        className="kanban-column"
        ref={provided.innerRef}
        {...provided.droppableProps}
      >
        <h2>{title}</h2>

        {tasks.map((task, index) => (
          <TaskCard
            key={task.id}
            task={task}
            index={index}
          />
        ))}

        {provided.placeholder}
      </div>
    )}
  </Droppable>
);
}

export default KanbanColumn;