import { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import { Send, Phone, Video, Info, ArrowLeft, Users, MessageSquare } from 'lucide-react';
import { getAvatarColor } from '../../data/mockData';

function fmt(ts) { return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }

function Bubble({ msg, isMine, showAvatar, sender, isGroup }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginBottom: '2px', flexDirection: isMine ? 'row-reverse' : 'row' }}>
      {!isMine && (showAvatar
        ? <Avatar user={sender || { name: '?' }} size="sm" style={{ flexShrink: 0, marginBottom: '2px' }} />
        : <div style={{ width: '32px', flexShrink: 0 }} />
      )}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMine ? 'flex-end' : 'flex-start', maxWidth: '65%' }}>
        {!isMine && isGroup && showAvatar && sender && (
          <span style={{ fontSize: '11px', color: 'var(--accent-light)', fontWeight: 500, marginLeft: '4px', marginBottom: '2px' }}>{sender.name?.split(' ')[0]}</span>
        )}
        <div style={{ padding: '10px 14px', borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px', background: isMine ? 'linear-gradient(135deg,#7c3aed,#6d28d9)' : 'var(--bg-elevated)', border: isMine ? 'none' : '1px solid var(--border)', wordBreak: 'break-word', whiteSpace: 'pre-wrap' }}>
          <p style={{ fontSize: '14px', color: isMine ? 'white' : 'var(--text-primary)', margin: 0, lineHeight: 1.45 }}>{msg.text}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', padding: '2px 4px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-dim)' }}>{fmt(msg.ts)}</span>
          {isMine && (
            msg.status === 'read' ? (
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                <path d="M1 5l3 3 5-7" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 5l3 3 5-7" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : msg.status === 'delivered' ? (
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                <path d="M1 5l3 3 5-7" stroke="var(--text-dim)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 5l3 3 5-7" stroke="var(--text-dim)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 5l3 3 5-6" stroke="var(--text-dim)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function GroupInfoPanel({ chat, getUserById, onClose }) {
  const memberIds = chat.memberIds || chat.participantIds || [];
  const members = memberIds.map(id => getUserById(id)).filter(Boolean);
  return (
    <div style={{ width: '260px', flexShrink: 0, display: 'flex', flexDirection: 'column', borderLeft: '1px solid var(--border)', background: 'var(--bg-surface)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Group Info</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px', display: 'flex' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
      </div>
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Users size={22} color="white" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 2px' }}>{chat.groupName}</p>
          {chat.groupDesc && <p style={{ fontSize: '12px', color: 'var(--text-faint)', margin: '0 0 4px' }}>{chat.groupDesc}</p>}
          <p style={{ fontSize: '11px', color: 'var(--text-dim)', margin: 0 }}>{memberIds.length} members</p>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        <p style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '8px' }}>Members</p>
        {members.map(m => (
          <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 6px', borderRadius: '8px' }}>
            <Avatar user={m} size="sm" showStatus />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.name}</p>
              <p style={{ fontSize: '10px', color: 'var(--text-faint)', margin: 0 }}>{m.username}</p>
            </div>
            {m.id === chat.createdBy && <span style={{ fontSize: '10px', color: 'var(--accent-light)', background: 'rgba(167,139,250,0.1)', padding: '2px 8px', borderRadius: '20px' }}>Admin</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ChatArea({ onBack }) {
  const { activeChat, setActiveChat, getChatMessages, sendMessage, getUserById, store, typingChats } = useChat();
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const endRef = useRef(null);
  const taRef = useRef(null);

  const chat = activeChat ? store.chats.find(c => c.id === activeChat) : null;
  const messages = activeChat ? getChatMessages(activeChat) : [];
  const isTyping = chat ? !!typingChats[chat.id] : false;

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages.length]);
  useEffect(() => { if (activeChat) taRef.current?.focus(); }, [activeChat]);

  if (!chat) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)' }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MessageSquare size={26} color="var(--accent-light)" />
          </div>
          <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-muted)', margin: 0 }}>Select a conversation</p>
          <p style={{ fontSize: '13px', color: 'var(--text-dim)', margin: 0 }}>Choose a chat or start a new one</p>
        </div>
      </div>
    );
  }

  const isGroup = chat.type === 'group';
  const otherId = !isGroup ? chat.participantIds.find(id => id !== user?.id) : null;
  const other = otherId ? getUserById(otherId) : null;
  const chatName = isGroup ? chat.groupName : (other?.name || 'Unknown User');
  const memberCount = isGroup ? (chat.memberIds || chat.participantIds || []).length : null;

  const handleSend = () => {
    const text = input.trim();
    if (!text || !user) return;
    sendMessage(chat.id, user.id, text);
    setInput('');
    if (taRef.current) taRef.current.style.height = 'auto';
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ display: 'flex', flex: 1, minWidth: 0, height: '100%', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, height: '100%', overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-surface)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {onBack && (
              <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px', display: 'flex' }} className="lg:hidden">
                <ArrowLeft size={20} />
              </button>
            )}
            {isGroup ? (
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Users size={16} color="white" />
              </div>
            ) : <Avatar user={other || { name: chatName }} size="md" showStatus />}
            <div>
              <h2 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{chatName}</h2>
              <p style={{ fontSize: '11px', color: isGroup ? 'var(--text-faint)' : other?.status === 'online' ? 'var(--online)' : 'var(--text-faint)', margin: 0 }}>
                {isGroup ? `${memberCount} members` : other?.status === 'online' ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[{ icon: <Phone size={16} />, title: 'Voice call' }, { icon: <Video size={16} />, title: 'Video call' }].map((b, i) => (
              <button key={i} title={b.title} style={{ padding: '7px', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '10px', color: 'var(--text-faint)', display: 'flex' }}>{b.icon}</button>
            ))}
            {isGroup && (
              <button onClick={() => setShowInfo(v => !v)} style={{ padding: '7px', background: showInfo ? 'rgba(124,58,237,0.15)' : 'none', border: 'none', cursor: 'pointer', borderRadius: '10px', color: showInfo ? 'var(--accent-light)' : 'var(--text-faint)', display: 'flex' }}>
                <Info size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', background: 'var(--bg-base)', minHeight: 0 }}>
          {messages.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', gap: '12px' }}>
              {isGroup
                ? <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Users size={22} color="white" /></div>
                : <Avatar user={other || { name: chatName }} size="xl" />
              }
              <div>
                <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-secondary)', margin: '0 0 4px' }}>{chatName}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-faint)', margin: 0 }}>
                  {isGroup ? 'Group created. Say hello!' : `Start of your conversation with ${chatName}`}
                </p>
              </div>
            </div>
          ) : messages.map((msg, i) => {
            const isMine = msg.senderId === user?.id;
            const prev = messages[i - 1];
            return <Bubble key={msg.id} msg={msg} isMine={isMine} showAvatar={!prev || prev.senderId !== msg.senderId} sender={!isMine ? getUserById(msg.senderId) : null} isGroup={isGroup} />;
          })}
          {/* Typing indicator */}
          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginBottom: '4px' }}>
              <Avatar user={other || { name: chatName }} size="sm" />
              <div style={{ padding: '10px 14px', borderRadius: '18px 18px 18px 4px', background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span className="dot-1" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-faint)', display: 'inline-block' }} />
                  <span className="dot-2" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-faint)', display: 'inline-block' }} />
                  <span className="dot-3" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-faint)', display: 'inline-block' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--bg-surface)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
            <textarea
              ref={taRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'; }}
              placeholder={`Message ${chatName}...`}
              rows={1}
              style={{ flex: 1, background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', borderRadius: '14px', padding: '11px 14px', fontSize: '14px', color: 'var(--text-primary)', outline: 'none', resize: 'none', minHeight: '44px', maxHeight: '120px', lineHeight: '1.4', fontFamily: 'inherit', transition: 'border-color 0.15s', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-mid)'}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              style={{ width: '44px', height: '44px', borderRadius: '14px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: input.trim() ? 'pointer' : 'not-allowed', background: input.trim() ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : 'var(--bg-elevated)', color: input.trim() ? 'white' : 'var(--text-dim)', transition: 'all 0.15s', boxShadow: input.trim() ? '0 4px 14px rgba(124,58,237,0.3)' : 'none' }}
            >
              <Send size={17} />
            </button>
          </div>
        </div>
      </div>
      {showInfo && isGroup && <GroupInfoPanel chat={chat} getUserById={getUserById} onClose={() => setShowInfo(false)} />}
    </div>
  );
}
