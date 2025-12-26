import { useState, useEffect, use } from "react";

function TodoComponent() {
  const [tasks, setTasks] = useState(
    () => {
      const savedtasks= localStorage.getItem("tasks");
      return savedtasks ? JSON.parse(savedtasks) :
      
      ["eat breakfast", "take a shower", "walk a dog"];
    }
  );
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }
  useEffect(() => {
    document.title = `To-Do List (${tasks.length} tasks)`;
    localStorage.setItem("tasks",JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {if (newTask.trim() !== "") {
    setTasks(t=>[...t, newTask]);
    setNewTask("");
  }
    // 
    //   setTasks([...tasks, newTask]);
    //   setNewTask("");
    // }
  }


  function deleteTask(index) {

    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className="to-do-list">
      <h1>To-Do-List</h1>
      <div >
        <input
          type="text"
          placeholder="Enter task..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="add-button" onClick={addTask}>
          Add
        </button>
      </div>
      <ol>
        {
            tasks.map((task, index) => (
          <li key={index} >
            <span className="text">{task}</span>
            <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
            <button className="move-button" onClick={() => moveTaskUp(index)}>👆</button>
            <button className="move-button" onClick={() => moveTaskDown(index)}>👇</button>
          </li>))
        }
        {/* {tasks.map((task, index) => (
          <li key={index}>
            <span>{task}</span>
            <button onClick={() => deleteTask(index)}>Delete</button>
            <button onClick={() => moveTaskUp(index)}>Up</button>
            <button onClick={() => moveTaskDown(index)}>Down</button>
          </li>
        ))} */}
      </ol>
    </div>
  );
}

export default TodoComponent;