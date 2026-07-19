import "../styles/Dashboard.css";
import { useContext } from "react";
import StatsCard from "./StatsCard";
import { TaskContext } from "../context/TaskContext";


function Dashboard() {

  const { tasks } = useContext(TaskContext);
const total = tasks.length;

const completed = tasks.filter(
    task => task.status === "done"
).length;

const pending = tasks.filter(
    task => task.status !== "done"
).length;

const overdue = tasks.filter(task => {

    if(!task.dueDate) return false;

    return (
        new Date(task.dueDate) < new Date() &&
        task.status !== "done"
    );

}).length;

 return (

<div className="dashboard">

<h1>Dashboard</h1>

<div className="dashboard-cards">

<StatsCard
title="Total Tasks"
value={total}
color="#0052cc"
/>

<StatsCard
title="Completed"
value={completed}
color="green"
/>

<StatsCard
title="Pending"
value={pending}
color="orange"
/>

<StatsCard
title="Overdue"
value={overdue}
color="red"
/>

</div>

<h2 style={{marginTop:"40px"}}>

Recent Tasks

</h2>

{
tasks
.slice(-5)
.reverse()
.map(task=>(

<div
key={task.id}
className="recent-card"
>

<h3>{task.title}</h3>

<p>{task.description}</p>

<p>

👤 {task.assignee}

</p>

</div>

))
}

</div>

)
}

export default Dashboard;