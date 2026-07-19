import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import "../styles/Analytics.css";

function Analytics() {

  const { tasks } = useContext(TaskContext);

  const todo = tasks.filter(task => task.status === "todo").length;
  const progress = tasks.filter(task => task.status === "progress").length;
  const done = tasks.filter(task => task.status === "done").length;

  const high = tasks.filter(task => task.priority === "High").length;
  const medium = tasks.filter(task => task.priority === "Medium").length;
  const low = tasks.filter(task => task.priority === "Low").length;

  const pieData = [
    { name: "To Do", value: todo },
    { name: "In Progress", value: progress },
    { name: "Done", value: done }
  ];

  const barData = [
    { priority: "High", tasks: high },
    { priority: "Medium", tasks: medium },
    { priority: "Low", tasks: low }
  ];

  const COLORS = ["#ff8042", "#0088FE", "#00C49F"];

  return (

    <div className="analytics">

      <h1>Analytics Dashboard</h1>

      <div className="charts">

        <div className="chart-card">

          <h2>Task Status</h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >

                {pieData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="chart-card">

          <h2>Priority Distribution</h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={barData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="priority" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="tasks" fill="#0052cc" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );

}

export default Analytics;