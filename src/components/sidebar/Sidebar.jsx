import { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import Avatar from '../ui/Avatar';
import { MessageSquare, Settings, Search, Plus, LogOut, User, Users, X, Check, UserPlus, AlertCircle } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';

function NewChatModal({ myId, onClose }) {
  const { findUser, openDM } = useChat();
  const [query, setQuery] = useState('');
  const [found, setFound] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    const u = findUser(query.trim());
    if (u && u.id !== myId) { setFound(u); setNotFound(false); }
    else { setFound(null); setNotFound(true); }
  };

  return (
    <Overlay onClose={onClose} title="New Message">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-faint)', margin: 0 }}>
          Search by username, name, or email of a registered Nexus user.
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <FInput value={query} onChange={e => { setQuery(e.target.value); setFound(null); setNotFound(false); }} onKeyDown={e => e.key === 'Enter' && handleSearch()} placeholder="@username or name" autoFocus style={{ flex: 1 }} />
          <button onClick={handleSearch} style={accentBtn}>Search</button>
        </div>
        {found && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', borderRadius: '12px' }}>
            <Avatar user={found} size="md" showStatus />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{found.name}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-faint)', margin: 0 }}>{found.username}</p>
            </div>
            <Check size={16} color="var(--accent-light)" />
          </div>
        )}
        {notFound && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '10px' }}>
            <AlertCircle size={14} color="#f87171" />
            <p style={{ fontSize: '12px', color: '#f87171', margin: 0 }}>No user found. They must be registered on Nexus.</p>
          </div>
        )}
        <button onClick={() => { if (found) { openDM(myId, found.id); onClose(); } }} disabled={!found} style={{ ...accentBtn, width: '100%', opacity: found ? 1 : 0.4, cursor: found ? 'pointer' : 'not-allowed' }}>
          Open Chat
        </button>
      </div>
    </Overlay>
  );
}

function CreateGroupModal({ myId, onClose }) {
  const { store, createGroup } = useChat();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [selected, setSelected] = useState([]);

  const dmPartners = useMemo(() => {
    const ids = store.chats.filter(c => c.type === 'direct' && c.participantIds.includes(myId)).map(c => c.participantIds.find(id => id !== myId));
    return store.users.filter(u => ids.includes(u.id));
  }, [store.chats, store.users, myId]);

  const toggle = id => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  return (
    <Overlay onClose={onClose} title="Create Group">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <LI label="Group Name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Project Alpha" />
        <LI label="Description (optional)" value={desc} onChange={e => setDesc(e.target.value)} placeholder="What is this group about?" />
        {dmPartners.length > 0 ? (
          <div>
            <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '8px' }}>Add Members</p>
            <div style={{ maxHeight: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {dmPartners.map(u => (
                <div key={u.id} onClick={() => toggle(u.id)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '10px', cursor: 'pointer', background: selected.includes(u.id) ? 'rgba(124,58,237,0.12)' : 'transparent', border: `1px solid ${selected.includes(u.id) ? 'rgba(124,58,237,0.3)' : 'transparent'}` }}>
                  <Avatar user={u} size="sm" />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>{u.name}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-faint)', margin: 0 }}>{u.username}</p>
                  </div>
                  {selected.includes(u.id) && <Check size={14} color="var(--accent-light)" />}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p style={{ fontSize: '12px', color: 'var(--text-faint)', textAlign: 'center', padding: '12px 0' }}>
            Message some users first to add them to a group.
          </p>
        )}
        <button onClick={() => { if (name.trim()) { createGroup(name.trim(), desc.trim(), selected, myId); onClose(); } }} disabled={!name.trim()} style={{ ...accentBtn, width: '100%', opacity: name.trim() ? 1 : 0.4 }}>
          Create Group
        </button>
      </div>
    </Overlay>
  );
}

function ChatRow({ chat, myId, isActive, onClick, getUserById, getLastMessage }) {
  const lastMsg = getLastMessage(chat.id);
  const isGroup = chat.type === 'group';
  const otherId = !isGroup ? chat.participantIds.find(id => id !== myId) : null;
  const other = otherId ? getUserById(otherId) : null;
  const name = isGroup ? chat.groupName : (other?.name || 'Unknown User');
  const preview = lastMsg ? (lastMsg.senderId === myId ? `You: ${lastMsg.text}` : lastMsg.text) : 'No messages yet';
  const time = lastMsg ? fmtTime(lastMsg.ts) : '';

  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: '12px', cursor: 'pointer', marginBottom: '2px', background: isActive ? 'rgba(124,58,237,0.15)' : 'transparent', border: `1px solid ${isActive ? 'rgba(124,58,237,0.25)' : 'transparent'}`, transition: 'all 0.12s' }} onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(124,58,237,0.05)'; }} onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}>
      {isGroup ? (
        <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Users size={16} color="white" />
        </div>
      ) : (
        <Avatar user={other || { name: 'Unknown' }} size="sm" showStatus />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '160px' }}>{name}</span>
          <span style={{ fontSize: '10px', color: 'var(--text-dim)', flexShrink: 0 }}>{time}</span>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-faint)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{preview}</p>
      </div>
    </div>
  );
}

export default function Sidebar({ mobile, onClose, onChatSelect }) {
  const { user, logout } = useAuth();
  const { store, activeChat, setActiveChat, getUserChats, getLastMessage, getUserById } = useChat();
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState('direct');
  const [search, setSearch] = useState('');
  const [showNewChat, setShowNewChat] = useState(false);
  const [showNewGroup, setShowNewGroup] = useState(false);

  const myChats = useMemo(() => getUserChats(user?.id || ''), [store.chats, user?.id]);

  const filtered = useMemo(() => {
    const chats = myChats.filter(c => tab === 'direct' ? c.type === 'direct' : c.type === 'group');
    if (!search.trim()) return chats;
    const q = search.toLowerCase();
    return chats.filter(c => {
      if (c.type === 'group') return c.groupName?.toLowerCase().includes(q);
      const other = getUserById(c.participantIds.find(id => id !== user?.id));
      return other?.name?.toLowerCase().includes(q) || other?.username?.toLowerCase().includes(q);
    });
  }, [myChats, tab, search, store.users, user?.id]);

  const sorted = useMemo(() => [...filtered].sort((a, b) => (getLastMessage(b.id)?.ts || 0) - (getLastMessage(a.id)?.ts || 0)), [filtered, store.messages]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%', background: 'var(--bg-surface)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 16px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <MessageSquare size={16} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: '16px', background: 'linear-gradient(90deg,#a78bfa,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Nexus</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ThemeToggle />
          {mobile && <button onClick={onClose} style={iconBtn}><X size={16} /></button>}
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '0 12px 10px', flexShrink: 0 }}>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
          <FInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." style={{ paddingLeft: '34px', width: '100%', boxSizing: 'border-box', fontSize: '13px' }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '6px', padding: '0 12px 10px', flexShrink: 0 }}>
        {[['direct','Direct'],['group','Groups']].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ flex: 1, padding: '6px', fontSize: '12px', fontWeight: 500, borderRadius: '8px', border: tab === k ? '1px solid rgba(139,92,246,0.35)' : '1px solid transparent', background: tab === k ? 'rgba(124,58,237,0.12)' : 'transparent', color: tab === k ? 'var(--accent-light)' : 'var(--text-faint)', cursor: 'pointer', transition: 'all 0.15s' }}>{l}</button>
        ))}
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px', minHeight: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px 8px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{tab === 'direct' ? 'Messages' : 'Groups'}</span>
          <button onClick={() => tab === 'direct' ? setShowNewChat(true) : setShowNewGroup(true)} style={{ ...iconBtn, color: 'var(--text-faint)' }} title={tab === 'direct' ? 'New message' : 'New group'}>
            <Plus size={14} />
          </button>
        </div>
        {sorted.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 16px', textAlign: 'center', gap: '12px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {tab === 'direct' ? <UserPlus size={18} color="var(--accent-light)" /> : <Users size={18} color="var(--accent-light)" />}
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)', margin: '0 0 4px' }}>{tab === 'direct' ? 'No messages yet' : 'No groups yet'}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-dim)', margin: 0 }}>{tab === 'direct' ? 'Search for a user to start chatting' : 'Create a group to collaborate'}</p>
            </div>
            <button onClick={() => tab === 'direct' ? setShowNewChat(true) : setShowNewGroup(true)} style={{ fontSize: '12px', color: 'var(--accent-light)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Plus size={13} />{tab === 'direct' ? 'New Message' : 'Create Group'}
            </button>
          </div>
        ) : sorted.map(chat => (
          <ChatRow key={chat.id} chat={chat} myId={user?.id} isActive={activeChat === chat.id} onClick={() => { setActiveChat(chat.id); onChatSelect?.(); }} getUserById={getUserById} getLastMessage={getLastMessage} />
        ))}
      </div>

      {/* Footer */}
      <div style={{ flexShrink: 0, borderTop: '1px solid var(--border)', padding: '10px 10px 12px' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '10px' }}>
          {[{ icon: <User size={15} />, label: 'Profile', path: '/profile' }, { icon: <Settings size={15} />, label: 'Settings', path: '/settings' }].map(item => (
            <button key={item.path} onClick={() => navigate(item.path)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', padding: '8px 4px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '11px', background: location.pathname === item.path ? 'rgba(124,58,237,0.12)' : 'transparent', color: location.pathname === item.path ? 'var(--accent-light)' : 'var(--text-faint)', transition: 'all 0.15s' }}>
              {item.icon}{item.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderRadius: '12px', cursor: 'pointer' }} onClick={() => navigate('/profile')}>
          <Avatar user={user} size="sm" showStatus />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</p>
            <p style={{ fontSize: '11px', color: 'var(--text-faint)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.username}</p>
          </div>
          <button onClick={e => { e.stopPropagation(); logout(); navigate('/login'); }} style={{ ...iconBtn, color: 'var(--text-faint)' }} title="Sign out">
            <LogOut size={14} />
          </button>
        </div>
      </div>

      {showNewChat && <NewChatModal myId={user?.id} onClose={() => setShowNewChat(false)} />}
      {showNewGroup && <CreateGroupModal myId={user?.id} onClose={() => setShowNewGroup(false)} />}
    </div>
  );
}

function fmtTime(ts) {
  const d = new Date(ts), now = new Date(), diff = now - d;
  if (diff < 60000) return 'now';
  if (diff < 3600000) return Math.floor(diff / 60000) + 'm';
  if (diff < 86400000) return Math.floor(diff / 3600000) + 'h';
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function LI({ label, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)' }}>{label}</label>
      <FInput {...props} style={{ width: '100%', boxSizing: 'border-box' }} />
    </div>
  );
}

function FInput({ style, ...props }) {
  const [f, setF] = useState(false);
  return (
    <input
      {...props}
      onFocus={e => { setF(true); props.onFocus?.(e); }}
      onBlur={e => { setF(false); props.onBlur?.(e); }}
      style={{ background: 'var(--bg-base)', border: `1px solid ${f ? 'var(--accent)' : 'var(--border-mid)'}`, borderRadius: '10px', padding: '9px 12px', fontSize: '13px', color: 'var(--text-primary)', outline: 'none', transition: 'border-color 0.15s', boxSizing: 'border-box', ...style }}
    />
  );
}

function Overlay({ onClose, title, children }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }} onClick={onClose} />
      <div style={{ position: 'relative', width: '100%', maxWidth: '400px', background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.5)', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{title}</h2>
          <button onClick={onClose} style={{ ...iconBtn, color: 'var(--text-muted)' }}><X size={15} /></button>
        </div>
        <div style={{ padding: '20px' }}>{children}</div>
      </div>
    </div>
  );
}

const accentBtn = { background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: 'white', border: 'none', borderRadius: '10px', padding: '9px 18px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' };
const iconBtn = { background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' };
