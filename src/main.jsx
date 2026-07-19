// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

import ReactDOM from "react-dom/client";
import App from "./App";
import TaskProvider from "./context/TaskContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <TaskProvider>
    <App />
  </TaskProvider>
);
