import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('nexus_theme') || 'dark');

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      body.style.background = '#f0f2f5';
      body.style.color = '#111827';
    } else {
      root.setAttribute('data-theme', 'dark');
      body.style.background = '#080810';
      body.style.color = '#f3f4f6';
    }

    localStorage.setItem('nexus_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
