import { useState } from "react";

function TaskForm({onAddTask}){
    const [task, setTask] = useState("");

    const handleAddTask = () => {
        if (task.trim() === "") return;

        onAddTask(task);
        setTask("");
    };

    return(
        <div>
            <input 
                value={task} 
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a task"
            />
            <button onClick={handleAddTask}>Add Task</button>
        </div>
    )
}

export default TaskForm;