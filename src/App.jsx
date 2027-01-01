
import React from 'react';
import RegistrationForm from './components/RegistrationForm';
import './Stylings/RegForm.css';
import './Stylings/TodoList.css';
import './Stylings/TaskManager.css';
import TodoList from './components/TodoList';
import TaskManager from './components/TaskManager';

function App() {
  return (
    <div>
      <RegistrationForm />
      <TodoList />
      <TaskManager />
    </div>
  );
}

export default App;
