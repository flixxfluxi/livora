import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Send, User, Search, MessageSquare, ChevronLeft, Building, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
  subscribeToUserChats, 
  subscribeToMessages, 
  sendMessage, 
  getOrCreateChatThread 
} from '../services/chatService';
import AutoText from '../components/AutoText';
import './Messages.css';

const Messages = () => {
  const { user, isAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  
  const propertyId = searchParams.get('propertyId');
  const propertyTitle = searchParams.get('title');
  const hostName = searchParams.get('hostName');

  const [threads, setThreads] = useState([]);
  const [activeThread, setActiveThread] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [showSidebar, setShowSidebar] = useState(true);

  // Scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 1. Subscribe to threads
  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToUserChats(user.id, isAdmin, (updatedThreads) => {
      setThreads(updatedThreads);
      setLoading(false);
      
      // If we're coming from a property page, we'll handle that in the next effect
    });

    return () => unsubscribe();
  }, [user, isAdmin]);

  // 2. Handle propertyId from URL (Create or find thread)
  useEffect(() => {
    if (propertyId && user && !loading) {
      const initChat = async () => {
        // We need a sellerId. For this mock, we'll assume it's 'seller_' + propertyId or from hostName
        const sellerId = hostName ? hostName.replace(/\s+/g, '_').toLowerCase() : 'seller_admin';
        const thread = await getOrCreateChatThread(user.id, sellerId, propertyId, propertyTitle);
        setActiveThread(thread);
        if (window.innerWidth < 900) setShowSidebar(false);
      };
      initChat();
    }
  }, [propertyId, user, loading]);

  // 3. Subscribe to messages of active thread
  useEffect(() => {
    if (!activeThread) {
      setMessages([]);
      return;
    }

    const unsubscribe = subscribeToMessages(activeThread.id, (newMessages) => {
      setMessages(newMessages);
    });

    return () => unsubscribe();
  }, [activeThread]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeThread) return;

    try {
      await sendMessage(activeThread.id, user.id, newMessage);
      setNewMessage('');
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const selectThread = (thread) => {
    setActiveThread(thread);
    if (window.innerWidth < 900) setShowSidebar(false);
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!user) {
    return (
      <div className="messages-page container text-center">
        <div className="empty-state">
          <MessageSquare size={64} />
          <h2>Please login to view messages</h2>
          <button className="btn btn-primary mt-4" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="messages-page container animate-slide-up">
      <div className={`messages-layout ${!showSidebar ? 'sidebar-hidden' : ''}`}>
        
        {/* Sidebar */}
        <div className="threads-sidebar">
          <div className="threads-header">
            <div className="flex-between">
              <h1>Messages</h1>
              {isAdmin && <span className="admin-badge">Admin View</span>}
            </div>
            <div className="search-threads">
              <Search size={18} />
              <input type="text" placeholder="Search messages" />
            </div>
          </div>
          
          <div className="threads-list">
            {threads.length > 0 ? (
              threads.map(thread => (
                <div 
                  key={thread.id} 
                  className={`thread-item ${activeThread?.id === thread.id ? 'active' : ''}`}
                  onClick={() => selectThread(thread)}
                >
                  <div className="thread-avatar">
                    {thread.participants.find(p => p !== user.id)?.substring(0, 2).toUpperCase() || 'U'}
                  </div>
                  <div className="thread-content">
                    <div className="thread-info-top">
                      <h4>{thread.participants.find(p => p !== user.id) || 'User'}</h4>
                      <span className="thread-time">
                        {thread.lastMessageTimestamp ? formatTime(thread.lastMessageTimestamp) : ''}
                      </span>
                    </div>
                    <div className="thread-meta-flex">
                      <div className="thread-property">
                        <Building size={12} style={{marginRight: '4px'}} />
                        {thread.propertyTitle}
                      </div>
                      {thread.status && (
                        <span className={`status-badge-mini ${thread.status.replace(' ', '-')}`}>
                          <AutoText>{thread.status}</AutoText>
                        </span>
                      )}
                    </div>
                    <p className="thread-last-msg">{thread.lastMessage || <AutoText>No messages yet</AutoText>}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-threads text-center p-4">
                <p>No conversations found.</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Chat Area */}
        <div className="chat-area">
          {activeThread ? (
            <>
              <div className="chat-header">
                <button className="back-button mobile-only" onClick={() => setShowSidebar(true)}>
                  <ChevronLeft size={24} />
                </button>
                <div className="chat-header-info">
                  <div className="header-avatar">
                    {activeThread.participants.find(p => p !== user.id)?.substring(0, 2).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h4>{activeThread.participants.find(p => p !== user.id) || 'User'}</h4>
                    <span className="property-reference">Regarding: {activeThread.propertyTitle}</span>
                  </div>
                </div>
              </div>
              
              <div className="chat-messages">
                {messages.length > 0 ? (
                  messages.map((msg) => (
                    <div key={msg.id} className={`message-bubble ${msg.senderId === user.id ? 'sent' : 'received'}`}>
                      <p>{msg.text}</p>
                      <span className="msg-time">{formatTime(msg.timestamp)}</span>
                    </div>
                  ))
                ) : (
                  <div className="empty-chat">
                    <p>Start a conversation about <strong>{activeThread.propertyTitle}</strong></p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              
              <form className="chat-input-form" onSubmit={handleSendMessage}>
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="send-button" disabled={!newMessage.trim()}>
                  <Send size={20} />
                </button>
              </form>
            </>
          ) : (
            <div className="no-chat-selected">
              <MessageSquare size={64} color="var(--border-color)" strokeWidth={1} />
              <h3>Select a conversation</h3>
              <p>Choose a message from the list to start chatting.</p>
              <button className="btn btn-outline mobile-only mt-4" onClick={() => setShowSidebar(true)}>
                View Conversations
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
