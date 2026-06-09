import { useState } from 'react';

export function Button({ children, variant = 'primary', size = 'md', className = '', disabled, loading, ...props }) {
  const variants = {
    primary: 'text-white',
    ghost: 'text-gray-300 hover:text-white',
    outline: 'text-gray-300 hover:text-white',
    danger: 'text-white',
    subtle: 'text-gray-300 hover:text-white',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
    icon: 'p-2',
  };

  const getStyle = () => {
    if (disabled || loading) return { opacity: 0.5, cursor: 'not-allowed' };
    if (variant === 'primary') return { background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', boxShadow: '0 4px 15px rgba(124,58,237,0.25)' };
    if (variant === 'danger') return { background: 'linear-gradient(135deg, #dc2626, #e11d48)' };
    if (variant === 'outline') return { background: 'transparent', border: '1px solid #2a2a4a' };
    if (variant === 'subtle') return { background: 'rgba(255,255,255,0.05)' };
    return {};
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
      style={getStyle()}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : children}
    </button>
  );
}

export function Input({ label, error, icon, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-300">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">{icon}</span>}
        <input
          className={`w-full rounded-xl px-4 py-2.5 text-sm text-gray-100 placeholder-gray-600 outline-none transition-all ${icon ? 'pl-10' : ''}`}
          style={{ background: '#16162a', border: '1px solid #2a2a4a' }}
          onFocus={e => e.target.style.borderColor = '#7c3aed'}
          onBlur={e => e.target.style.borderColor = '#2a2a4a'}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  if (!isOpen) return null;
  const sizes = { sm: '320px', md: '420px', lg: '520px' };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      />
      <div
        className="relative w-full animate-slide-up"
        style={{ maxWidth: sizes[size], background: '#16162a', border: '1px solid #2a2a4a', borderRadius: '16px', boxShadow: '0 25px 50px rgba(0,0,0,0.6)' }}
      >
        <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid #2a2a4a' }}>
          <h2 className="text-base font-semibold text-gray-100">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function Spinner({ size = 'md' }) {
  const s = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };
  return (
    <div
      className={`${s[size]} rounded-full animate-spin`}
      style={{ border: '2px solid rgba(124,58,237,0.3)', borderTopColor: '#7c3aed' }}
    />
  );
}

export function Badge({ count }) {
  if (!count) return null;
  return (
    <span
      className="flex-shrink-0 min-w-5 h-5 px-1.5 text-white text-xs font-bold rounded-full flex items-center justify-center"
      style={{ background: '#7c3aed', fontSize: '10px' }}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-12 text-center h-full">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center text-purple-400 text-3xl"
        style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
      >
        {icon}
      </div>
      <div>
        <h3 className="text-base font-semibold text-gray-200">{title}</h3>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      </div>
      {action}
    </div>
  );
}
