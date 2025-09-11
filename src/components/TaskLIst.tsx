import React, {useState} from 'react';
import type { Task } from '../types/types';


type TaskListProps ={
    tasks: Task[];
    toggleTask: (id: number) => void;
    deleteTask: (id: number) => void;
};

const TaskList: React.FC<TaskListProps> = ({tasks,toggleTask, deleteTask }) => {
    console.log('Task added ', tasks)
    return (
        <div>
            {tasks.map((task) => (
                <div 
                key={task.id}
                className='flex-items-center justify-between bg-white shadow p-2 rounded mb-2'
                >
                    <input 
                    type="checkbox"
                    checked= {task.completed}
                    onChange={() => toggleTask(task.id)}
                    />

                    {/* Title */}
                    <span className={ task.completed ? 'line-through text-gray-500': '' }>
                        {task.title}
                        
                    </span>

                    {/* Delete button for task */}
                    <button
                        onClick={() =>{
                            deleteTask(task.id)
                        }}
                        className='text-red-500 ml-2'
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    )
}
export default TaskList