import { useState } from "react";
import './App.css';
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App(){
  const [tasks, setTasks] = useState([]);
  const addTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
  }
  const deleteTask = (index) => {
    setTasks(prevTasks => prevTasks.filter((_,i) => i !== index));
  }

  return(
    <>
      <TaskForm onAddTask={addTask}/>
      <TaskList tasks={tasks} onDeleteTask={deleteTask}/>
    </>
  );
}

export default App;

