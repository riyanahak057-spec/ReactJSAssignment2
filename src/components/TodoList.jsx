
import React, { Component } from 'react';

class TodoList extends Component {

  constructor(props) {
    super(props);

    this.state = {
      task: '',
      todos: []
    };
  }

  // Handle input change
  handleChange = (e) => {
    this.setState({
      task: e.target.value
    });
  };

  // Add task
  addTask = () => {

    if (this.state.task.trim() === '') {
      alert('Please enter a task');
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: this.state.task
    };

    this.setState({
      todos: [...this.state.todos, newTodo],
      task: ''
    });
  };

  // Delete task
  deleteTask = (id) => {

    const updatedTodos = this.state.todos.filter(
      (todo) => todo.id !== id
    );

    this.setState({
      todos: updatedTodos
    });
  };

  render() {
    return (
      <div className="todo-container">

        <h2>Todo List</h2>

        <div className="todo-input">

          <input
            type="text"
            placeholder="Enter your task"
            value={this.state.task}
            onChange={this.handleChange}
          />

          <button onClick={this.addTask}>
            Add Task
          </button>

        </div>

        <ul>
          {this.state.todos.map((todo) => (
            <li key={todo.id}>

              <span>{todo.text}</span>

              <button onClick={() => this.deleteTask(todo.id)}>
                Delete
              </button>

            </li>
          ))}
        </ul>

      </div>
    );
  }
}

export default TodoList;
