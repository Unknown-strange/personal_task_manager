import { useState } from 'react';
import type { Task } from './types/types';
import TaskInput from './components/TaskInputs';

import './App.css'

function App() {
  const [tasks, setTask] = useState<Task[]>([])

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    setTask([...tasks, newTask]);
    console.log('Task added', newTask);
    console.log('All tasks:', tasks)

  }

return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
    <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
    <TaskInput addTask={addTask}/>
  </div>
);

}

export default App
