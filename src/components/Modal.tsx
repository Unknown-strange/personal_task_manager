import React, { Children } from 'react';

type ModalProps ={
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
};

const Modal: React.FC<ModalProps> = ({isOpen, onClose, children}) => {
    if (!isOpen) return null;
    return (
        <div className='fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm'>
            <div className='bg-white rounded-lg p-6 w-[400px] relative'>
                <button
                    onClick={onClose}
                    className='absolute top-2 left-2  text-gray-500 hover:text-black'
                >
                    X
                </button>
                {children}
            </div>
        </div>
    )
}
export default Modal