import Taskform from './Components/Taskform';
import ProgressTracker from './Components/ProgressTracker';
import TaskList from './Components/TaskList';
import { useEffect, useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('tasks'));
    return saved || [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(task =>
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div>
      <h1>TaskHub</h1>
      <p><i>Your friendly Task Manager</i></p>

      <Taskform addTask={addTask} />

      <TaskList
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgressTracker tasks = {tasks}/>
      {tasks.length > 0 && (
        <button onClick={clearTasks} className="clear-tasks">
          Clear All Tasks
        </button>
      )}
    </div>
  );
}