import React, {useState} from 'react';
import type { Task } from '../types/types';
import Button from './Button';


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
                className='flex-items-center  flex justify-between bg-white shadow p-2 rounded mb-2'
                >
                    <input 
                    type="checkbox"
                    checked= {task.completed}
                    onChange={() => toggleTask(task.id)}
                    />

                    {/* Title */}
                    <span className={ task.completed ? 'line-through text-gray-500 mt-50': '' }>
                        {task.title}
                    </span>

                    {/* Delete button for task */}
                    <Button
                        onClick={() =>{
                            deleteTask(task.id)
                        }}
                        className='text-red-500 ml-2'
                    >
                        Delete
                    </Button>
                </div>
            ))}
        </div>
    )
}
export default TaskList