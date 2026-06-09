import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Eye, EyeOff, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Fill in all fields.'); return; }
    setLoading(true); setError('');
    await new Promise(r => setTimeout(r, 400));
    const result = login(email, password);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    navigate('/chat');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', position: 'relative', overflow: 'hidden' }}>
      {/* Glow */}
      <div style={{ position: 'absolute', top: '25%', left: '50%', transform: 'translateX(-50%)', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '380px', position: 'relative' }}>
        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', boxShadow: '0 8px 32px rgba(124,58,237,0.35)' }}>
            <MessageSquare style={{ width: '26px', height: '26px', color: 'white' }} />
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Welcome back</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-faint)', marginTop: '4px' }}>Sign in to Nexus</p>
        </div>

        {/* Card */}
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-mid)', borderRadius: '20px', padding: '28px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Field label="Email">
              <IconInput icon={<Mail size={15} />} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            </Field>

            <Field label="Password">
              <div style={{ position: 'relative' }}>
                <IconInput icon={<Lock size={15} />} type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" paddingRight />
                <button type="button" onClick={() => setShowPass(v => !v)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </Field>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ accentColor: '#7c3aed' }} />
              <span style={{ fontSize: '13px', color: '#9ca3af' }}>Remember me</span>
            </label>

            {error && <p style={{ fontSize: '12px', color: '#f87171', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '10px', padding: '10px 12px', margin: 0 }}>{error}</p>}

            <PrimaryButton type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </PrimaryButton>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-faint)', marginTop: '20px', marginBottom: 0 }}>
            No account?{' '}
            <Link to="/signup" style={{ color: '#a78bfa', fontWeight: 500, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  );
}

function IconInput({ icon, paddingRight, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }}>{icon}</span>
      <input
        {...props}
        onFocus={e => { setFocused(true); props.onFocus?.(e); }}
        onBlur={e => { setFocused(false); props.onBlur?.(e); }}
        style={{ width: '100%', background: 'var(--bg-elevated)', border: `1px solid ${focused ? '#7c3aed' : '#2a2a4a'}`, borderRadius: '12px', padding: '10px 12px 10px 36px', paddingRight: paddingRight ? '40px' : '12px', fontSize: '13px', color: 'var(--text-primary)', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
      />
    </div>
  );
}

function PrimaryButton({ children, ...props }) {
  return (
    <button
      {...props}
      style={{ width: '100%', padding: '11px', borderRadius: '12px', background: props.disabled ? '#2a2a4a' : 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: 'white', fontWeight: 600, fontSize: '14px', border: 'none', cursor: props.disabled ? 'not-allowed' : 'pointer', transition: 'opacity 0.15s', opacity: props.disabled ? 0.6 : 1, boxShadow: props.disabled ? 'none' : '0 4px 15px rgba(124,58,237,0.3)' }}
    >
      {children}
    </button>
  );
}
