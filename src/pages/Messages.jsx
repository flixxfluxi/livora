import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Send, Search, MessageSquare, ChevronLeft, Building, Clock, Flame, CheckCircle, AlertCircle, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { subscribeToUserChats, subscribeToMessages, sendMessage, getOrCreateChatThread, updateLeadStatus } from '../services/chatService';
import './Messages.css';

const statusConfig = {
  'new': { icon: <AlertCircle size={12} />, color: '#3b82f6', label: 'New Lead' },
  'in progress': { icon: <Zap size={12} />, color: '#f59e0b', label: 'In Progress' },
  'hot': { icon: <Flame size={12} />, color: '#ef4444', label: 'Hot Lead' },
  'closed': { icon: <CheckCircle size={12} />, color: '#10b981', label: 'Closed' },
};

const quickReplies = [
  "I'm interested, can we schedule a viewing?",
  "Is the price negotiable?",
  "What's the earliest available date?",
  "Can you send more photos?",
  "I'd like to make an offer.",
];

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
  const [searchQuery, setSearchQuery] = useState('');

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom(); }, [messages]);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToUserChats(user.id || user.uid, isAdmin, (updated) => {
      setThreads(updated);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user, isAdmin]);

  useEffect(() => {
    if (propertyId && user && !loading) {
      const initChat = async () => {
        const sellerId = hostName ? hostName.replace(/\s+/g, '_').toLowerCase() : 'seller_admin';
        const thread = await getOrCreateChatThread(user.id || user.uid, sellerId, propertyId, propertyTitle);
        setActiveThread(thread);
        if (window.innerWidth < 900) setShowSidebar(false);
      };
      initChat();
    }
  }, [propertyId, user, loading]);

  useEffect(() => {
    if (!activeThread) { setMessages([]); return; }
    const unsubscribe = subscribeToMessages(activeThread.id, setMessages);
    return () => unsubscribe();
  }, [activeThread]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeThread) return;
    try {
      await sendMessage(activeThread.id, user.id || user.uid, newMessage);
      setNewMessage('');
    } catch (error) { console.error("Error sending message:", error); }
  };

  const handleQuickReply = (text) => setNewMessage(text);

  const handleStatusChange = async (status) => {
    if (!activeThread) return;
    try { await updateLeadStatus(activeThread.id, status); } catch (err) { console.error(err); }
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

  const getTimeSince = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const mins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    if (mins < 1440) return `${Math.floor(mins/60)}h ago`;
    return `${Math.floor(mins/1440)}d ago`;
  };

  const filteredThreads = threads.filter(t => 
    !searchQuery || t.propertyTitle?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!user) {
    return (
      <div className="messages-page container text-center">
        <div className="empty-state">
          <MessageSquare size={64} />
          <h2>Please sign in to view messages</h2>
          <button className="btn btn-primary mt-4" onClick={() => navigate('/login')}>Sign In</button>
        </div>
      </div>
    );
  }

  const status = activeThread?.status ? statusConfig[activeThread.status] : null;

  return (
    <div className="messages-page container animate-slide-up">
      <div className={`messages-layout ${!showSidebar ? 'sidebar-hidden' : ''}`}>
        {/* Sidebar */}
        <div className="threads-sidebar">
          <div className="threads-header">
            <div className="flex-between">
              <h1>Messages</h1>
              {isAdmin && <span className="admin-badge">Admin</span>}
            </div>
            <div className="search-threads">
              <Search size={16} />
              <input type="text" placeholder="Search conversations..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </div>
          </div>
          <div className="threads-list">
            {filteredThreads.length > 0 ? filteredThreads.map(thread => {
              const st = thread.status ? statusConfig[thread.status] : null;
              return (
                <div key={thread.id} className={`thread-item ${activeThread?.id === thread.id ? 'active' : ''}`} onClick={() => selectThread(thread)}>
                  <div className="thread-avatar">
                    {thread.participants?.find(p => p !== (user.id || user.uid))?.substring(0, 2).toUpperCase() || 'U'}
                  </div>
                  <div className="thread-content">
                    <div className="thread-info-top">
                      <h4>{thread.participants?.find(p => p !== (user.id || user.uid)) || 'User'}</h4>
                      <span className="thread-time">{getTimeSince(thread.lastMessageTimestamp)}</span>
                    </div>
                    <div className="thread-meta-flex">
                      <div className="thread-property"><Building size={11} />{thread.propertyTitle}</div>
                      {st && <span className="status-badge-mini" style={{background: `${st.color}15`, color: st.color}}>{st.icon}{st.label}</span>}
                    </div>
                    <p className="thread-last-msg">{thread.lastMessage || 'No messages yet'}</p>
                  </div>
                </div>
              );
            }) : (
              <div className="empty-threads text-center p-4"><p>No conversations found.</p></div>
            )}
          </div>
        </div>
        
        {/* Chat Area */}
        <div className="chat-area">
          {activeThread ? (
            <>
              {/* Property Context Header */}
              <div className="chat-header">
                <button className="back-button mobile-only" onClick={() => setShowSidebar(true)}><ChevronLeft size={24} /></button>
                <div className="chat-header-info">
                  <div className="header-avatar">{activeThread.participants?.find(p => p !== (user.id || user.uid))?.substring(0, 2).toUpperCase() || 'U'}</div>
                  <div className="header-text">
                    <h4>{activeThread.participants?.find(p => p !== (user.id || user.uid)) || 'User'}</h4>
                    <span className="property-reference"><Building size={12} /> {activeThread.propertyTitle}</span>
                  </div>
                </div>
                {status && (
                  <div className="deal-status-section">
                    <div className="deal-status-badge" style={{background: `${status.color}15`, color: status.color, border: `1px solid ${status.color}30`}}>
                      {status.icon} {status.label}
                    </div>
                    {(isAdmin || user?.role === 'agent' || user?.role === 'host') && (
                      <select className="status-changer" value={activeThread.status} onChange={e => handleStatusChange(e.target.value)}>
                        <option value="new">New</option>
                        <option value="in progress">In Progress</option>
                        <option value="hot">Hot Lead</option>
                        <option value="closed">Closed</option>
                      </select>
                    )}
                  </div>
                )}
              </div>

              {/* Property Context Card */}
              <div className="chat-property-context">
                <div className="context-inner">
                  <Building size={16} />
                  <div>
                    <strong>{activeThread.propertyTitle}</strong>
                    <span>Property #{activeThread.propertyId}</span>
                  </div>
                  {activeThread.lastMessageTimestamp && (
                    <div className="context-activity">
                      <Clock size={12} />
                      <span>Last activity: {getTimeSince(activeThread.lastMessageTimestamp)}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="chat-messages">
                {messages.length > 0 ? messages.map((msg) => (
                  <div key={msg.id} className={`message-bubble ${msg.senderId === (user.id || user.uid) ? 'sent' : 'received'}`}>
                    <p>{msg.text}</p>
                    <span className="msg-time">{formatTime(msg.timestamp)}</span>
                  </div>
                )) : (
                  <div className="empty-chat">
                    <p>Start a conversation about <strong>{activeThread.propertyTitle}</strong></p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies */}
              <div className="quick-replies-bar">
                {quickReplies.map((qr, i) => (
                  <button key={i} className="quick-reply-btn" onClick={() => handleQuickReply(qr)}>{qr}</button>
                ))}
              </div>
              
              <form className="chat-input-form" onSubmit={handleSendMessage}>
                <input type="text" placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} autoFocus />
                <button type="submit" className="send-button" disabled={!newMessage.trim()}><Send size={20} /></button>
              </form>
            </>
          ) : (
            <div className="no-chat-selected">
              <MessageSquare size={64} color="var(--border-color)" strokeWidth={1} />
              <h3>Select a conversation</h3>
              <p>Choose a message from the list to start chatting.</p>
              <button className="btn btn-outline mobile-only mt-4" onClick={() => setShowSidebar(true)}>View Conversations</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
