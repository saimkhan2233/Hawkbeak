import { useState } from 'react';
import { useChat } from '../context/ChatContext';
import Sidebar from '../components/sidebar/Sidebar';
import ChatArea from '../components/chat/ChatArea';
import { Menu } from 'lucide-react';

export default function ChatPage() {
  const { activeChat, setActiveChat } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden', background: 'var(--bg-base)' }}>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex" style={{ width: '290px', flexShrink: 0, height: '100vh', borderRight: '1px solid #1a1a2e' }}>
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50 }} className="lg:hidden">
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(3px)' }} onClick={() => setSidebarOpen(false)} />
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '280px', zIndex: 1 }}>
            <Sidebar mobile onClose={() => setSidebarOpen(false)} onChatSelect={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        {/* Mobile topbar */}
        <div className="flex lg:hidden" style={{ alignItems: 'center', gap: '12px', padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-surface)', flexShrink: 0 }}>
          <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '4px', display: 'flex' }}>
            <Menu size={20} />
          </button>
          <span style={{ fontSize: '15px', fontWeight: 600, color: '#e5e7eb' }}>Nexus</span>
        </div>

        <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden' }}>
          <ChatArea onBack={activeChat ? () => setActiveChat(null) : undefined} />
        </div>
      </div>
    </div>
  );
}
