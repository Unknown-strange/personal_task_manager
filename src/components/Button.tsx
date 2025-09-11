import React from 'react';

type ButtonProps ={
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({children, onClick,className}) =>{
    return(
        <button
            onClick={onClick}
            className= {`px-4 py-2   rounded-lg bg-blue-400 text-white hover:bg-blue-500 transition ${className}`}
        >
            {children}
        </button>
    )
}
export default Button