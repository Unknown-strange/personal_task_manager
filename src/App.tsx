import { useState } from 'react';
import type { Task } from './types/types';
import TaskInput from './components/TaskInputs';

import './App.css'
import TaskList from './components/TaskLIst';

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

  const toggleTask = (id: number) => {
    setTask(
      tasks.map((task) =>{
        if (task.id === id){
          return {
            ...task,
            completed: !task.completed,
          }
        }
        else{
          return task;
        }
      })
    )
  }

  const deleteTask = (id: number) => {
    setTask(tasks.filter((task) => task.id !== id));
  }

return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
    <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
    <TaskInput addTask={addTask}/>
    <TaskList toggleTask={toggleTask} deleteTask={deleteTask} tasks={tasks}/>
  </div>
);

}

export default App
