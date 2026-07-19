import { useState } from "react";
import "./styles/App.css";
import "./styles/Sidebar.css";

import Sidebar from "./components/Sidebar";
import DashboardHandle from "./components/DashboardHandle";
import KanbanBoard from "./components/KanbanBoard";
import Analytics from "./components/Analytics";
import Calendar from "./components/Calendar";
// import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";


function App() {
   const [page, setPage] = useState("dashboard");


  return (
  <div style={{ display: "flex" }}>
       <Sidebar setPage={setPage} />


    <div style={{ padding: "20px" }}>
      {page === "dashboard" && <DashboardHandle />}
      {page === "addTask" && <AddTask />}
      {page === "kanban" && <KanbanBoard />}
      {page === "analytics" && <Analytics />}
      {page === "calendar" && <Calendar />}
    </div>
  </div>
  );
}

export default App;
