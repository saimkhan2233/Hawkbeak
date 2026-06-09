import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { MessageSquare, Eye, EyeOff, Upload } from 'lucide-react';
import Avatar from '../components/ui/Avatar';

export default function SignupPage() {
  const { signup } = useAuth();
  const { registerUser } = useChat();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', confirm: '', avatar: null });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '', general: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required.';
    if (!form.username.trim()) e.username = 'Username required.';
    else if (/\s/.test(form.username)) e.username = 'No spaces.';
    if (!form.email.includes('@')) e.email = 'Valid email required.';
    if (form.password.length < 6) e.password = 'Min 6 characters.';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => set('avatar', ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const result = signup({ name: form.name, username: form.username, email: form.email, avatar: form.avatar }, registerUser);
    setLoading(false);
    if (result.error) { setErrors({ general: result.error }); return; }
    navigate('/chat');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '380px', position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '28px' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', boxShadow: '0 8px 32px rgba(124,58,237,0.3)' }}>
            <MessageSquare style={{ width: '24px', height: '24px', color: 'white' }} />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Create account</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-faint)', marginTop: '4px' }}>Join Nexus</p>
        </div>

        <div style={{ background: 'var(--bg-surface)', border: '1px solid #2a2a4a', borderRadius: '20px', padding: '24px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
          {/* Avatar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Avatar user={{ name: form.name || 'You', avatar: form.avatar }} size="xl" />
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#a78bfa', cursor: 'pointer' }}>
              <Upload size={13} />
              {form.avatar ? 'Change photo' : 'Upload photo (optional)'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatar} />
            </label>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
            <F label="Full Name" error={errors.name}>
              <I value={form.name} onChange={e => set('name', e.target.value)} placeholder="Alex Morgan" />
            </F>
            <F label="Username" error={errors.username}>
              <I value={form.username} onChange={e => set('username', e.target.value)} placeholder="alexmorgan" />
            </F>
            <F label="Email" error={errors.email}>
              <I type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" />
            </F>
            <F label="Password" error={errors.password}>
              <div style={{ position: 'relative' }}>
                <I type={showPass ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} placeholder="Min 6 characters" paddingRight />
                <button type="button" onClick={() => setShowPass(v => !v)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </F>
            <F label="Confirm Password" error={errors.confirm}>
              <I type="password" value={form.confirm} onChange={e => set('confirm', e.target.value)} placeholder="Repeat password" />
            </F>

            {errors.general && <p style={{ fontSize: '12px', color: '#f87171', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '10px', padding: '10px 12px', margin: 0 }}>{errors.general}</p>}

            <button
              type="submit"
              disabled={loading}
              style={{ marginTop: '4px', width: '100%', padding: '11px', borderRadius: '12px', background: loading ? '#2a2a4a' : 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: 'white', fontWeight: 600, fontSize: '14px', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 4px 15px rgba(124,58,237,0.3)' }}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-faint)', marginTop: '18px', marginBottom: 0 }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#a78bfa', fontWeight: 500, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function F({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)' }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: '11px', color: '#f87171', margin: 0 }}>{error}</p>}
    </div>
  );
}

function I({ paddingRight, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      onFocus={e => { setFocused(true); props.onFocus?.(e); }}
      onBlur={e => { setFocused(false); props.onBlur?.(e); }}
      style={{ width: '100%', background: 'var(--bg-elevated)', border: `1px solid ${focused ? '#7c3aed' : '#2a2a4a'}`, borderRadius: '10px', padding: '9px 12px', paddingRight: paddingRight ? '38px' : '12px', fontSize: '13px', color: 'var(--text-primary)', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
    />
  );
}
