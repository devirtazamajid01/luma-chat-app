import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SetAvatar from './components/SetAvatar';
import Chat from './pages/Chat';
import Login from './pages/Login';
import Register from './pages/Register';
import ThemeToggle from './components/ThemeToggle';
import GlobalLogout from './components/GlobalLogout';
export default function App() {
  const storageKey = 'chatapp-theme';
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    const initial = saved === 'light' || saved === 'dark' ? saved : 'dark';
    setTheme(initial);
    document.body.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(storageKey, next);
    document.body.setAttribute('data-theme', next);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/setAvatar' element={<SetAvatar />} />
        <Route path='/' element={<Chat />} />
      </Routes>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
    </BrowserRouter>
  );
}
