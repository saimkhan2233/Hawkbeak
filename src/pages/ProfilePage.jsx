import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import Avatar from '../components/ui/Avatar';
import { ArrowLeft, Edit3, Mail, AtSign, FileText, Upload, Check } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { registerUser } = useChat();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (updates) => {
    updateProfile(updates, registerUser);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!user) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#080810', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <button onClick={() => navigate('/chat')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '8px', borderRadius: '10px', display: 'flex' }}>
            <ArrowLeft size={20} />
          </button>
          <h1 style={{ fontSize: '16px', fontWeight: 600, color: '#f3f4f6', margin: 0, flex: 1 }}>Profile</h1>
          {saved && <span style={{ fontSize: '13px', color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}><Check size={14} /> Saved</span>}
        </div>

        <div style={{ background: '#0f0f1a', border: '1px solid #2a2a4a', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
          <div style={{ height: '80px', background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(79,70,229,0.2))' }} />
          <div style={{ padding: '0 20px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '-28px', marginBottom: '16px' }}>
              <Avatar user={user} size="xl" showStatus />
              <button onClick={() => setEditOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', background: 'transparent', border: '1px solid #2a2a4a', borderRadius: '10px', color: '#d1d5db', fontSize: '13px', cursor: 'pointer' }}>
                <Edit3 size={13} /> Edit
              </button>
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f3f4f6', margin: '0 0 2px' }}>{user.name}</h2>
            <p style={{ fontSize: '13px', color: '#a78bfa', margin: '0 0 8px', fontWeight: 500 }}>{user.username}</p>
            {user.bio && <p style={{ fontSize: '13px', color: '#9ca3af', margin: '0 0 16px', lineHeight: 1.5 }}>{user.bio}</p>}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { icon: <Mail size={14} />, label: 'Email', value: user.email },
                { icon: <AtSign size={14} />, label: 'Username', value: user.username },
                { icon: <FileText size={14} />, label: 'Bio', value: user.bio || 'Not set' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px', background: '#16162a', border: '1px solid #1e1e35', borderRadius: '12px' }}>
                  <span style={{ color: '#a78bfa', marginTop: '1px' }}>{item.icon}</span>
                  <div>
                    <p style={{ fontSize: '10px', color: '#4b5563', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 2px', fontWeight: 600 }}>{item.label}</p>
                    <p style={{ fontSize: '13px', color: '#d1d5db', margin: 0 }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {editOpen && <EditModal user={user} onClose={() => setEditOpen(false)} onSave={handleSave} />}
    </div>
  );
}

function EditModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({ name: user.name, username: user.username.replace('@',''), bio: user.bio || '', avatar: user.avatar });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleAvatar = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader(); r.onload = ev => set('avatar', ev.target.result); r.readAsDataURL(file);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }} onClick={onClose} />
      <div style={{ position: 'relative', width: '100%', maxWidth: '380px', background: '#16162a', border: '1px solid #2a2a4a', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.6)', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #2a2a4a' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#f3f4f6', margin: 0 }}>Edit Profile</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <Avatar user={{ ...user, avatar: form.avatar, name: form.name || user.name }} size="xl" />
            <label style={{ fontSize: '12px', color: '#a78bfa', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Upload size={12} /> Change photo
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatar} />
            </label>
          </div>
          <F label="Full Name"><I value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your name" /></F>
          <F label="Username"><I value={form.username} onChange={e => set('username', e.target.value)} placeholder="username" /></F>
          <F label="Bio">
            <textarea value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Tell people about yourself..." rows={3} style={{ width: '100%', background: '#0f0f1a', border: '1px solid #2a2a4a', borderRadius: '10px', padding: '9px 12px', fontSize: '13px', color: '#f3f4f6', outline: 'none', resize: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
          </F>
          <button onClick={() => { onSave({ ...form, username: '@' + form.username }); onClose(); }} style={{ width: '100%', padding: '11px', borderRadius: '12px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: 'white', fontWeight: 600, fontSize: '14px', border: 'none', cursor: 'pointer' }}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function F({ label, children }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}><label style={{ fontSize: '12px', fontWeight: 500, color: '#d1d5db' }}>{label}</label>{children}</div>;
}
function I(props) {
  const [f, setF] = useState(false);
  return <input {...props} onFocus={() => setF(true)} onBlur={() => setF(false)} style={{ width: '100%', background: '#0f0f1a', border: `1px solid ${f ? '#7c3aed' : '#2a2a4a'}`, borderRadius: '10px', padding: '9px 12px', fontSize: '13px', color: '#f3f4f6', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }} />;
}
