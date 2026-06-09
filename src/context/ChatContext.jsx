import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const ChatContext = createContext();

// ── Shared storage helpers ──────────────────────────────────────────────────
const STORE_KEY = 'nexus_store';

function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { return {}; }
}

function saveStore(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

function getStore() {
  const s = loadStore();
  return {
    users:    s.users    || [],   // all registered users
    chats:    s.chats    || [],   // { id, type, participantIds, groupName, groupDesc, createdBy, memberIds }
    messages: s.messages || [],   // { id, chatId, senderId, text, ts }
  };
}

function setStore(updater) {
  const current = getStore();
  const next = typeof updater === 'function' ? updater(current) : updater;
  saveStore(next);
  // Fire storage event for other tabs
  window.dispatchEvent(new StorageEvent('storage', { key: STORE_KEY, newValue: JSON.stringify(next) }));
}

// ── Context ─────────────────────────────────────────────────────────────────
export function ChatProvider({ children }) {
  const [store, setLocalStore] = useState(getStore);
  const [activeChat, setActiveChat] = useState(null);
  const [typingChats, setTypingChats] = useState({});
  const pollRef = useRef(null);

  // Sync from localStorage (cross-tab + polling fallback)
  const sync = useCallback(() => {
    setLocalStore(getStore());
  }, []);

  useEffect(() => {
    const onStorage = (e) => { if (e.key === STORE_KEY) sync(); };
    window.addEventListener('storage', onStorage);
    // Poll every 500ms as fallback (same-origin same-tab doesn't fire storage event)
    pollRef.current = setInterval(sync, 500);
    return () => {
      window.removeEventListener('storage', onStorage);
      clearInterval(pollRef.current);
    };
  }, [sync]);

  // Register a user into shared store (called on signup)
  const registerUser = useCallback((user) => {
    setStore(s => ({
      ...s,
      users: s.users.find(u => u.id === user.id)
        ? s.users.map(u => u.id === user.id ? user : u)
        : [...s.users, user],
    }));
    sync();
  }, [sync]);

  // Find a user by username or name (for starting a chat)
  const findUser = useCallback((query) => {
    const q = query.toLowerCase().replace(/^@/, '');
    return store.users.find(u =>
      u.username?.toLowerCase().replace(/^@/, '') === q ||
      u.name?.toLowerCase() === q ||
      u.email?.toLowerCase() === q
    );
  }, [store.users]);

  // Get or create a DM chat between two users
  const openDM = useCallback((myId, theirId) => {
    const existing = store.chats.find(c =>
      c.type === 'direct' &&
      c.participantIds.includes(myId) &&
      c.participantIds.includes(theirId)
    );
    if (existing) { setActiveChat(existing.id); return existing.id; }

    const newChat = {
      id: 'dm_' + Date.now(),
      type: 'direct',
      participantIds: [myId, theirId],
    };
    setStore(s => ({ ...s, chats: [...s.chats, newChat] }));
    sync();
    setActiveChat(newChat.id);
    return newChat.id;
  }, [store.chats, sync]);

  // Create group
  const createGroup = useCallback((name, desc, memberIds, myId) => {
    const newChat = {
      id: 'g_' + Date.now(),
      type: 'group',
      groupName: name,
      groupDesc: desc,
      participantIds: [myId, ...memberIds],
      memberIds: [myId, ...memberIds],
      createdBy: myId,
    };
    setStore(s => ({ ...s, chats: [...s.chats, newChat] }));
    sync();
    setActiveChat(newChat.id);
    return newChat.id;
  }, [sync]);

  // Send a message
  const sendMessage = useCallback((chatId, senderId, text) => {
    const msg = {
      id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2),
      chatId,
      senderId,
      text: text.trim(),
      ts: Date.now(),
      status: 'sent',
    };
    setStore(s => ({ ...s, messages: [...s.messages, msg] }));
    sync();

    // sent → delivered after 1s
    setTimeout(() => {
      setStore(s => ({
        ...s,
        messages: s.messages.map(m => m.id === msg.id ? { ...m, status: 'delivered' } : m),
      }));
      sync();
    }, 1000);

    // delivered → read after 3s (simulate other user reading it)
    setTimeout(() => {
      setStore(s => ({
        ...s,
        messages: s.messages.map(m => m.id === msg.id ? { ...m, status: 'read' } : m),
      }));
      sync();
    }, 3000);

    // Show typing indicator for DM chats after 3.5s, hide after 5.5s
    const chat = getStore().chats.find(c => c.id === chatId);
    if (chat?.type === 'direct') {
      setTimeout(() => setTypingChats(prev => ({ ...prev, [chatId]: true })), 3500);
      setTimeout(() => setTypingChats(prev => ({ ...prev, [chatId]: false })), 5500);
    }
  }, [sync]);

  // Get messages for a chat
  const getChatMessages = useCallback((chatId) => {
    return store.messages.filter(m => m.chatId === chatId).sort((a, b) => a.ts - b.ts);
  }, [store.messages]);

  // Get chats for a user
  const getUserChats = useCallback((userId) => {
    return store.chats.filter(c => c.participantIds?.includes(userId));
  }, [store.chats]);

  // Get last message for a chat
  const getLastMessage = useCallback((chatId) => {
    const msgs = store.messages.filter(m => m.chatId === chatId);
    return msgs.length ? msgs[msgs.length - 1] : null;
  }, [store.messages]);

  // Get user by id
  const getUserById = useCallback((id) => {
    return store.users.find(u => u.id === id);
  }, [store.users]);

  return (
    <ChatContext.Provider value={{
      store, activeChat, setActiveChat,
      registerUser, findUser, openDM, createGroup,
      sendMessage, getChatMessages, getUserChats,
      getLastMessage, getUserById, typingChats,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);
