import React from "react";
import { useState } from "react";
import "../assets/todo.css";

function TodoList() {
  const [tasks, setTasks] = useState([
    "Playing Snooker",
    "playing game",
    "dancing with me",
  ]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(e) {
    setNewTask(e.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
    }
  }
  function deleteTask(index) {
    const updatedTask = tasks.filter((_, i) => i !== index);
    setTasks(updatedTask);
  }
  function moveUpTask(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        [updatedTasks[index]],
      ];
      setTasks(updatedTasks);
    }
  }
  function moveDownTask(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        [updatedTasks[index]],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className="todo-container">
      <div className="todolist">
        <h1 className="todo-text">Todo App</h1>

        <div className="todo-items">
          <div className="">
            <input
            
              type="text"
              value={newTask}
              onChange={handleInputChange}
              placeholder="enter a todo task..."
            />

            <button className="add-btn" onClick={addTask}>
              AddTask
            </button>
          </div>

          <ol>
            {tasks.map((task, index) => (
              <li key={index}>
                <p>{task}</p>
                <button
                  className="delete-btn"
                  onClick={() => {
                    deleteTask(index);
                  }}
                >
                  delete
                </button>
                <button
                  className="delete-btn"
                  onClick={() => {
                    moveDownTask(index);
                  }}
                >
                  down
                </button>
                <button
                  className="delete-btn"
                  onClick={() => {
                    moveUpTask(index);
                  }}
                >
                  Up
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default TodoList;
