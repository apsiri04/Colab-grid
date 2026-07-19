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
  <div style={{ display: "flex", minHeight: "100vh", width: "100%" }}>
       <Sidebar setPage={setPage} />

    <div style={{ flex: 1, padding: "16px 18px 20px", minWidth: 0 }}>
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
