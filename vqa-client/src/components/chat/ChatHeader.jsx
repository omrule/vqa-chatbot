import React from 'react';
import { Menu } from 'lucide-react';

const ChatHeader = ({
  onToggleSidebar,
}) => {
  return (
    <header className="h-14 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center px-4 sticky top-0 z-10">
      <button
        onClick={onToggleSidebar}
        className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
      >
        <Menu size={20} />
      </button>
      <span className="ml-3 font-heading font-semibold text-lg text-gray-800">
        VQA Chat
      </span>
    </header>
  );
};

export default ChatHeader;
