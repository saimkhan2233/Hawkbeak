import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();
const USERS_KEY = 'nexus_store';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nexus_session') || 'null'); } catch { return null; }
  });

  const signup = ({ name, username, email, avatar }, registerUser) => {
    // Check if username/email already taken
    try {
      const store = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
      const users = store.users || [];
      if (users.find(u => u.email === email))
        return { error: 'Email already registered.' };
      if (users.find(u => u.username?.toLowerCase() === ('@' + username).toLowerCase()))
        return { error: 'Username already taken.' };
    } catch {}

    const newUser = {
      id: 'u_' + Date.now(),
      name: name.trim(),
      username: '@' + username.trim().toLowerCase().replace(/\s/g, ''),
      email: email.trim().toLowerCase(),
      avatar: avatar || null,
      bio: '',
      status: 'online',
    };

    registerUser(newUser); // writes to shared store
    setUser(newUser);
    localStorage.setItem('nexus_session', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const login = (email, password) => {
    try {
      const store = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
      const users = store.users || [];
      const found = users.find(u => u.email === email.trim().toLowerCase());
      if (!found) return { error: 'No account found with that email.' };
      setUser(found);
      localStorage.setItem('nexus_session', JSON.stringify(found));
      return { success: true };
    } catch {
      return { error: 'Login failed. Try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nexus_session');
  };

  const updateProfile = (updates, registerUser) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('nexus_session', JSON.stringify(updated));
    registerUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
