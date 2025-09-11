import { useState } from 'react';
import type { Task } from './types/types';
import TaskInput from './components/TaskInputs';
import Button from './components/Button';
import Modal from './components/Modal';

import './App.css'
import TaskList from './components/TaskLIst';

function App() {
  const [tasks, setTask] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
  <div className="min-h-screen  bg-white rounded-lg  flex flex-col items-center p-6">
    <div className="bg-gradient-to-b from-blue-500/70 from-[4%] via-violet-100/10 to-white/20 rounded-xl shadow-lg p-6 w-full h-screen">

      <img src='./tasklogo.png' alt='logo' className='w-[5rem] h-auto -mt-5 -ml-6'/>

      <div className='flex justify-between mb-5'>
        <h1 className="text-2xl font-bold mb-4 mt-4">My Task</h1>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className='bg-red'
        >
          + Add Task
        </Button>
      </div>

      <TaskList toggleTask={toggleTask} deleteTask={deleteTask} tasks={tasks}/>
      <Modal isOpen={isModalOpen} onClose={() => {setIsModalOpen(false)}}>
        <TaskInput addTask={addTask}/>
      </Modal>
    </div>
  </div>
);

}

export default App
