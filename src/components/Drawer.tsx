import React from 'react';
import { Dialog } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
      <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
        <Dialog.Panel className="w-screen max-w-md">
          <div className="h-full flex flex-col py-6 bg-white shadow-xl overflow-y-scroll">
            <div className="px-4 sm:px-6">
              <Dialog.Title className="text-lg font-medium text-gray-900">{title}</Dialog.Title>
            </div>
            <div className="mt-6 relative flex-1 px-4 sm:px-6">
              {children}
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default Drawer;