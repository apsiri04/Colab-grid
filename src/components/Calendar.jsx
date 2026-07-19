import { useContext, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { TaskContext } from "../context/TaskContext";
import "../styles/Calendar.css"

function CalendarPage() {
  const { tasks } = useContext(TaskContext);

  const [date, setDate] = useState(new Date());

  const selectedDate = date.toLocaleDateString("en-CA");

 return (
  <div className="calendar-page">

    <div className="calendar-left">

      <h2>Calendar</h2>

      <Calendar
        onChange={setDate}
        value={date}
      />

    </div>

    <div className="calendar-right">

      <h2>Tasks </h2>

      {tasks
        .filter((task) => task.dueDate === selectedDate)
        .map((task) => (

          <div
            key={task.id}
            className="calendar-task"
          >

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>👤 {task.assignee}</p>

            <p>📅 {task.dueDate}</p>

            <p>{task.priority}</p>

          </div>

        ))}

    </div>

  </div>
);
}

export default CalendarPage;