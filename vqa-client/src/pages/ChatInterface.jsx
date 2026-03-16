import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sidebar, ChatHeader, MessageList, MessageInput } from '../components/chat';
import { ConfirmModal } from '../components/ui/Modal';

const ChatInterface = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Chat states
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [modelType, setModelType] = useState('pretrained');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Chat management states
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingChatId, setEditingChatId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [deleteConfirmChatId, setDeleteConfirmChatId] = useState(null);

  const messagesEndRef = useRef(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (activeChatId) {
      fetchMessages(activeChatId);
    } else {
      setMessages([]);
    }
  }, [activeChatId]);

  // 드롭다운 메뉴 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    if (openMenuId) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [openMenuId]);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('vqa_access');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  };

  const fetchChats = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/chats/`, {
        headers: getAuthHeaders(),
      });
      if (res.status === 401) {
        logout();
        navigate('/login');
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setChats(data);
      }
    } catch (error) {
      console.error('Failed to fetch chats:', error);
    }
  };

  const fetchMessages = async (chatId) => {
    try {
      const res = await fetch(`${API_BASE}/api/chats/${chatId}/messages/`, {
        headers: getAuthHeaders(),
      });
      if (res.status === 401) {
        logout();
        navigate('/login');
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const createChat = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/chats/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ title: 'New Chat' }),
      });
      if (res.status === 401) {
        logout();
        navigate('/login');
        return;
      }
      if (res.ok) {
        const newChat = await res.json();
        setChats(prev => [newChat, ...prev]);
        setActiveChatId(newChat.id);
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to create chat:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renameChat = async (chatId, newTitle) => {
    try {
      const res = await fetch(`${API_BASE}/api/chats/${chatId}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ title: newTitle }),
      });
      if (res.status === 401) {
        logout();
        navigate('/login');
        return;
      }
      if (res.ok) {
        setChats(prev => prev.map(chat =>
          chat.id === chatId ? { ...chat, title: newTitle } : chat
        ));
        setEditingChatId(null);
        setEditingTitle('');
      }
    } catch (error) {
      console.error('Failed to rename chat:', error);
    }
  };

  const deleteChat = (chatId) => {
    setDeleteConfirmChatId(chatId);
    setOpenMenuId(null);
  };

  const confirmDelete = async () => {
    if (!deleteConfirmChatId) return;

    const chatId = deleteConfirmChatId;
    try {
      const res = await fetch(`${API_BASE}/api/chats/${chatId}/`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (res.status === 401) {
        logout();
        navigate('/login');
        return;
      }
      if (res.ok || res.status === 204) {
        setChats(prev => prev.filter(chat => chat.id !== chatId));
        if (activeChatId === chatId) {
          const remaining = chats.filter(chat => chat.id !== chatId);
          setActiveChatId(remaining.length > 0 ? remaining[0].id : null);
        }
        setDeleteConfirmChatId(null);
      }
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };

  const startEditing = (chat) => {
    setEditingChatId(chat.id);
    setEditingTitle(chat.title || '');
    setOpenMenuId(null);
  };

  const finishEditing = (chatId) => {
    if (editingTitle.trim()) {
      renameChat(chatId, editingTitle.trim());
    } else {
      setEditingChatId(null);
      setEditingTitle('');
    }
  };

  const cancelEditing = () => {
    setEditingChatId(null);
    setEditingTitle('');
  };

  const handleSend = async () => {
    if (!input.trim() && !selectedImage) return;

    let chatIdToUse = activeChatId;

    // 채팅방이 없으면 자동 생성
    if (!chatIdToUse) {
      try {
        const res = await fetch(`${API_BASE}/api/chats/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          body: JSON.stringify({ title: 'New Chat' }),
        });
        if (res.status === 401) {
          logout();
          navigate('/login');
          return;
        }
        if (res.ok) {
          const newChat = await res.json();
          setChats(prev => [newChat, ...prev]);
          setActiveChatId(newChat.id);
          setMessages([]); // 새 채팅방이므로 메시지 초기화
          chatIdToUse = newChat.id;
        } else {
          console.error('Failed to auto-create chat');
          return;
        }
      } catch (error) {
        console.error('Failed to auto-create chat:', error);
        return;
      }
    }

    // Optimistic update - 사용자 메시지를 즉시 화면에 표시
    const tempUserMsg = {
      id: Date.now(),
      role: 'user',
      content: input,
      image: selectedImage ? URL.createObjectURL(selectedImage) : null,
      model_type: null, // 사용자 메시지는 model_type 없음
      created_at: new Date().toISOString(),
    };
    setMessages(prev => [...prev, tempUserMsg]);

    const formData = new FormData();
    formData.append('role', 'user');
    formData.append('content', input);
    formData.append('model_type', modelType === 'pretrained' ? 'pretrained' : 'finetuned');
    if (selectedImage) {
      formData.append('image', selectedImage);
    }

    setInput('');
    setSelectedImage(null);
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chats/${chatIdToUse}/messages/`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData,
      });

      if (res.status === 401) {
        logout();
        navigate('/login');
        return;
      }

      if (res.ok) {
        await fetchMessages(chatIdToUse);
        fetchChats();
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#f3f4f6] font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {!isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setSidebarOpen(true)}></div>
      )}

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
        onCreateChat={createChat}
        onLogout={handleLogout}
        user={user}
        editingChatId={editingChatId}
        editingTitle={editingTitle}
        setEditingTitle={setEditingTitle}
        onStartEditing={startEditing}
        onFinishEditing={finishEditing}
        onCancelEditing={cancelEditing}
        openMenuId={openMenuId}
        setOpenMenuId={setOpenMenuId}
        onDeleteChat={deleteChat}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative h-full w-full">
        <ChatHeader
          onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)}
        />

        <MessageList
          messages={messages}
          messagesEndRef={messagesEndRef}
        />

        <MessageInput
          input={input}
          setInput={setInput}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          onSend={handleSend}
          isLoading={isLoading}
          modelType={modelType}
          setModelType={setModelType}
        />
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteConfirmChatId}
        onClose={() => setDeleteConfirmChatId(null)}
        onConfirm={confirmDelete}
        title="Delete Chat"
        message="Are you sure you want to delete this chat? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDestructive={true}
      />
    </div>
  );
};

export default ChatInterface;