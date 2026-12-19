import { useState } from "react";
import './App.css';
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App(){
  const [tasks, setTasks] = useState([]);
  const addTask = (newTask) => {
    const taskObject = {
      id: Date.now(),
      text: newTask,
      completed: false
    } 
    setTasks(prevTasks => [...prevTasks, taskObject]);
  }
  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }
  // const toggleTask = (id) => {
  //   setTasks(prevTasks)
  // }

  return(
    <>
      <TaskForm onAddTask={addTask}/>
      <TaskList tasks={tasks} onDeleteTask={deleteTask}/>
    </>
  );
}

export default App;

