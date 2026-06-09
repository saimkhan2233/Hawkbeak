import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { ArrowLeft, Bell, Lock, Eye, Palette, User, MessageSquare, ChevronRight, Sun, Moon, Volume2, Shield, UserCog, Key } from 'lucide-react';

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative', width: '42px', height: '22px',
        borderRadius: '11px', border: 'none', cursor: 'pointer',
        background: checked ? 'var(--accent)' : 'var(--border-mid)',
        transition: 'background 0.2s', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: '3px',
        left: checked ? '23px' : '3px',
        width: '16px', height: '16px',
        borderRadius: '50%', background: 'white',
        transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </button>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', paddingLeft: '4px' }}>
        {title}
      </p>
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

function Row({ icon, label, desc, children, onClick, last }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px',
        borderBottom: last ? 'none' : '1px solid var(--border)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'background 0.1s',
      }}
      onMouseEnter={e => { if (onClick) e.currentTarget.style.background = 'rgba(124,58,237,0.05)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ color: 'var(--accent-light)' }}>{icon}</span>
        </div>
        <div>
          <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>{label}</p>
          {desc && <p style={{ fontSize: '12px', color: 'var(--text-faint)', margin: '2px 0 0' }}>{desc}</p>}
        </div>
      </div>
      <div style={{ flexShrink: 0 }}>{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme, isDark } = useTheme();

  const [s, setS] = useState({
    notifications: true,
    messagePreview: true,
    sounds: false,
    readReceipts: true,
    lastSeen: true,
    onlineStatus: true,
    typingIndicators: true,
    compactMode: false,
    mediaAutoDownload: true,
    fontSize: 'medium',
    enterToSend: true,
    twoFactor: false,
  });

  const set = k => v => setS(prev => ({ ...prev, [k]: v }));

  return (
    /* Full-height scrollable page */
    <div style={{ height: '100vh', overflowY: 'auto', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: '540px', margin: '0 auto', padding: '20px 16px 48px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
          <button
            onClick={() => navigate('/chat')}
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '10px', cursor: 'pointer', padding: '8px', display: 'flex', color: 'var(--text-muted)' }}
          >
            <ArrowLeft size={18} />
          </button>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Settings</h1>
        </div>

        {/* Appearance */}
        <Section title="Appearance">
          <Row
            icon={isDark ? <Moon size={16} /> : <Sun size={16} />}
            label="Theme"
            desc={isDark ? 'Currently using dark mode' : 'Currently using light mode'}
            last={false}
          >
            <button
              onClick={toggleTheme}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '7px 14px', borderRadius: '20px', border: '1px solid var(--border-mid)',
                background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
                fontSize: '12px', fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {isDark ? <><Sun size={13} /> Light</> : <><Moon size={13} /> Dark</>}
            </button>
          </Row>
          <Row icon={<MessageSquare size={16} />} label="Compact Mode" desc="Less spacing between messages" last={false}>
            <Toggle checked={s.compactMode} onChange={set('compactMode')} />
          </Row>
          <Row icon={<Eye size={16} />} label="Font Size" desc="Adjust message text size" last={true}>
            <select
              value={s.fontSize}
              onChange={e => setS(prev => ({ ...prev, fontSize: e.target.value }))}
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', color: 'var(--text-secondary)', outline: 'none', cursor: 'pointer' }}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </Row>
        </Section>

        {/* Notifications */}
        <Section title="Notifications">
          <Row icon={<Bell size={16} />} label="Push Notifications" desc="Get notified for new messages" last={false}>
            <Toggle checked={s.notifications} onChange={set('notifications')} />
          </Row>
          <Row icon={<Eye size={16} />} label="Message Preview" desc="Show content in notifications" last={false}>
            <Toggle checked={s.messagePreview} onChange={set('messagePreview')} />
          </Row>
          <Row icon={<Volume2 size={16} />} label="Sound" desc="Play a sound for new messages" last={true}>
            <Toggle checked={s.sounds} onChange={set('sounds')} />
          </Row>
        </Section>

        {/* Messaging */}
        <Section title="Messaging">
          <Row icon={<MessageSquare size={16} />} label="Enter to Send" desc="Press Enter to send, Shift+Enter for new line" last={false}>
            <Toggle checked={s.enterToSend} onChange={set('enterToSend')} />
          </Row>
          <Row icon={<Eye size={16} />} label="Read Receipts" desc="Let others see when you've read messages" last={false}>
            <Toggle checked={s.readReceipts} onChange={set('readReceipts')} />
          </Row>
          <Row icon={<MessageSquare size={16} />} label="Typing Indicators" desc="Show when you're composing a message" last={false}>
            <Toggle checked={s.typingIndicators} onChange={set('typingIndicators')} />
          </Row>
          <Row icon={<Bell size={16} />} label="Media Auto-Download" desc="Automatically download photos and videos" last={true}>
            <Toggle checked={s.mediaAutoDownload} onChange={set('mediaAutoDownload')} />
          </Row>
        </Section>

        {/* Privacy */}
        <Section title="Privacy">
          <Row icon={<Eye size={16} />} label="Last Seen" desc="Show when you were last active" last={false}>
            <Toggle checked={s.lastSeen} onChange={set('lastSeen')} />
          </Row>
          <Row icon={<User size={16} />} label="Online Status" desc="Show when you're currently online" last={false}>
            <Toggle checked={s.onlineStatus} onChange={set('onlineStatus')} />
          </Row>
          <Row icon={<Shield size={16} />} label="Two-Factor Auth" desc="Add an extra layer of security" last={true}>
            <Toggle checked={s.twoFactor} onChange={set('twoFactor')} />
          </Row>
        </Section>

        {/* Account */}
        <Section title="Account">
          <Row icon={<UserCog size={16} />} label="Edit Profile" desc="Update your name, photo, and bio" onClick={() => navigate('/profile')} last={false}>
            <ChevronRight size={16} color="var(--text-faint)" />
          </Row>
          <Row icon={<Key size={16} />} label="Change Password" desc="Update your account password" onClick={() => {}} last={false}>
            <ChevronRight size={16} color="var(--text-faint)" />
          </Row>
          <Row icon={<Shield size={16} />} label="Blocked Users" desc="Manage who you've blocked" onClick={() => {}} last={true}>
            <ChevronRight size={16} color="var(--text-faint)" />
          </Row>
        </Section>

        {/* Danger zone */}
        <Section title="Danger Zone">
          <Row icon={<User size={16} />} label="Delete Account" desc="Permanently delete your account and data" onClick={() => {}} last={true}>
            <span style={{ fontSize: '12px', color: '#f87171', fontWeight: 500 }}>Delete</span>
          </Row>
        </Section>

        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-dim)', marginTop: '8px' }}>
          Nexus v1.0.0 · Settings save automatically
        </p>
      </div>
    </div>
  );
}
