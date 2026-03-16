import React from 'react';
import { Sparkles, Plus, MessageSquare, MoreVertical, Edit3, Trash2, LogOut, X, Check } from 'lucide-react';

const Sidebar = ({
  isOpen,
  onClose,
  chats,
  activeChatId,
  onSelectChat,
  onCreateChat,
  onLogout,
  user,
  // 채팅 관리 관련
  editingChatId,
  editingTitle,
  setEditingTitle,
  onStartEditing,
  onFinishEditing,
  onCancelEditing,
  openMenuId,
  setOpenMenuId,
  onDeleteChat,
}) => {
  return (
    <div className={`${isOpen ? 'w-[280px]' : 'w-0'} bg-gray-900 text-gray-300 flex flex-col transition-all duration-300 ease-in-out overflow-hidden relative z-30 flex-shrink-0 shadow-2xl`}>
      <div className="p-4 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-2 text-white font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            VQA Chat
          </div>
          <button onClick={onClose} className="md:hidden p-1 hover:bg-gray-800 rounded">
            <X size={20} />
          </button>
        </div>

        {/* New Chat Button */}
        <button
          onClick={onCreateChat}
          className="flex items-center gap-3 w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-lg hover:shadow-indigo-500/30 font-medium mb-6 group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          <span>New Chat</span>
        </button>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto -mx-2 px-2 custom-scrollbar">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">History</div>
          <div className="space-y-1">
            {chats.map((chat) => (
              <div key={chat.id} className="relative">
                {editingChatId === chat.id ? (
                  // 이름 편집 모드
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg">
                    <MessageSquare size={16} className="text-gray-500 flex-shrink-0" />
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') onFinishEditing(chat.id);
                        if (e.key === 'Escape') onCancelEditing();
                      }}
                      className="flex-1 min-w-0 bg-gray-700 text-white text-sm px-2 py-1 rounded outline-none focus:ring-1 focus:ring-indigo-500"
                      autoFocus
                    />
                    <button
                      onClick={() => onFinishEditing(chat.id)}
                      className="p-1 text-green-400 hover:text-green-300 flex-shrink-0"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      onClick={onCancelEditing}
                      className="p-1 text-gray-400 hover:text-gray-300 flex-shrink-0"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  // 일반 모드
                  <div
                    onClick={() => onSelectChat(chat.id)}
                    className={`flex items-center gap-3 w-full px-3 py-3 text-left rounded-lg transition-colors cursor-pointer group ${activeChatId === chat.id ? 'bg-gray-800 text-white' : 'hover:bg-gray-800'}`}
                  >
                    <MessageSquare size={16} className="text-gray-500 group-hover:text-gray-300 flex-shrink-0" />
                    <span className="truncate text-sm flex-1">{chat.title || 'Untitled'}</span>
                    <div
                      className="opacity-0 group-hover:opacity-100 transition-opacity relative"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => setOpenMenuId(openMenuId === chat.id ? null : chat.id)}
                        className="p-1 hover:bg-gray-700 rounded"
                      >
                        <MoreVertical size={14} className="text-gray-500" />
                      </button>

                      {/* 드롭다운 메뉴 */}
                      {openMenuId === chat.id && (
                        <div className="absolute right-0 top-6 bg-gray-700 rounded-lg shadow-lg py-1 z-50 min-w-[120px]">
                          <button
                            onClick={() => onStartEditing(chat)}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-200 hover:bg-gray-600"
                          >
                            <Edit3 size={14} />
                            이름 변경
                          </button>
                          <button
                            onClick={() => onDeleteChat(chat.id)}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-gray-600"
                          >
                            <Trash2 size={14} />
                            삭제
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* User Profile */}
        <div className="pt-4 border-t border-gray-800 mt-2">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
              {user?.nickname?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.nickname || 'Guest'}</div>
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-gray-400 hover:text-red-400 transition-colors rounded-lg hover:bg-gray-700/50"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
