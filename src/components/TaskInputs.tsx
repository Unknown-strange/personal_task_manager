import React, { useState } from 'react';

type TaskInputProps = {
    addTask: (title: string) => void;
};

const TaskInput:  React.FC<TaskInputProps> = ({addTask}) =>{
    const [title, setTitle] = useState('');
    return (
        <div className='flex gap-2 mb-6 mt-2 flex justify-center '>
            <input 
            type="text"
            placeholder='Enter a task'
            value={title}
            className='border rounded px-3 w-64'
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) =>{
                if (e.key === 'Enter' && title.trim() !== ''){
                    addTask(title);
                    setTitle('');
                }
            }}
            />

            <button
                onClick={() => {
                    if (title && title.trim() !== ''){
                        addTask(title);
                        setTitle('') ;
                    }
                }}
                className=''
            >
                Add
            </button>
        </div>
    )
}
export default TaskInput;