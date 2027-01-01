
import React, { useState } from 'react';

function TaskManager() {

  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  // Add Task
  const addTask = () => {
    if (task.trim() === '') {
      alert('Please enter a task');
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask('');
  };

  // Complete Task
  const completeTask = (id) => {
    const updatedTasks = tasks.map((item) =>
      item.id === id
        ? { ...item, completed: true }
        : item
    );

    setTasks(updatedTasks);
  };

  // Delete Task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(
      (item) => item.id !== id
    );

    setTasks(updatedTasks);
  };

  // Search and Filter
  const filteredTasks = tasks.filter((item) => {

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === 'All' ||
      (filter === 'Completed' && item.completed) ||
      (filter === 'Pending' && !item.completed);

    return matchSearch && matchFilter;
  });

  return (
    <div className="task-container">

      <h2>Student Task Manager</h2>

      {/* Add Task */}
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      {/* Search Task */}
      <input
        type="text"
        className="search-input"
        placeholder="Search task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter Buttons */}
      <div className="filter-section">
        <button onClick={() => setFilter('All')}>All</button>
        <button onClick={() => setFilter('Completed')}>Completed</button>
        <button onClick={() => setFilter('Pending')}>Pending</button>
      </div>

      {/* Display Tasks */}
      <ul className="task-list">

        {filteredTasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          filteredTasks.map((item) => (
            <li key={item.id}>

              <span className={item.completed ? 'completed' : ''}>
                {item.name}
              </span>

              <div className="action-buttons">

                {!item.completed && (
                  <button onClick={() => completeTask(item.id)}>
                    Complete
                  </button>
                )}

                <button onClick={() => deleteTask(item.id)}>
                  Delete
                </button>

              </div>

            </li>
          ))
        )}

      </ul>

      <p>Total Tasks: {tasks.length}</p>

    </div>
  );
}

export default TaskManager;
