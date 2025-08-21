import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded p-4 w-1/2">
        <button onClick={onClose} className="absolute top-0 right-0 m-4">&times;</button>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;