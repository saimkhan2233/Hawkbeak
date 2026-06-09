import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        position: 'relative', width: '44px', height: '24px',
        borderRadius: '12px', border: 'none', cursor: 'pointer',
        background: isDark ? 'var(--accent)' : '#d1d5db',
        transition: 'background 0.25s', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: '3px',
        left: isDark ? '23px' : '3px',
        width: '18px', height: '18px',
        borderRadius: '50%', background: 'white',
        transition: 'left 0.25s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }}>
        {isDark
          ? <Moon size={10} color="#7c3aed" />
          : <Sun size={10} color="#f59e0b" />
        }
      </div>
    </button>
  );
}
