import "../styles/Sidebar.css";
import {
  FaHome,
  FaTasks,
  FaCalendarAlt,
  FaChartBar,
  FaPlus 
} from "react-icons/fa";

function Sidebar({ setPage }) {
  return (
    <div className="sidebar">

      <h2>Colab-Grid</h2>

      <button onClick={() => setPage("dashboard")}>
        <FaHome /> Dashboard
      </button>

      <button onClick={() => setPage("addTask")}>
    <FaPlus /> Add Task
</button>

      <button onClick={() => setPage("kanban")}>
        <FaTasks /> Kanban
      </button>

      <button onClick={() => setPage("calendar")}>
        <FaCalendarAlt /> Calendar
      </button>

      <button onClick={() => setPage("analytics")}>
        <FaChartBar /> Analytics
      </button>

    </div>
  );
}

export default Sidebar;