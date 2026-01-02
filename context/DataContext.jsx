import React, { createContext, useState, useEffect } from 'react';
import successMp3 from '../AudioSeccess/juntos-607.mp3';

export const DataContext = createContext();

const themes = {
  night_vision: { name: "Night Vision", bg: "#000000", card: "#111111", text: "#ffffff", muted: "#a1a1aa", border: "#27272a", primary: "#007AFF", inputBg: "#1a1a1a", navText: "#ffffff" },
  underground: { name: "Underground", bg: "#313338", card: "#2b2d31", text: "#dbdee1", muted: "#949ba4", border: "#1e1f22", primary: "#5865f2", inputBg: "#1e1f22", navText: "#ffffff" },
  total_eclipse: { name: "Total Eclipse", bg: "#000000", card: "#0a0a0a", text: "#f2f3f5", muted: "#949ba4", border: "#1e1f22", primary: "#5865f2", inputBg: "#1e1f22", navText: "#ffffff" },
  iceberg: { name: "Iceberg", bg: "#ffffff", card: "#f2f3f5", text: "#060607", muted: "#4e5058", border: "#e3e5e8", primary: "#007AFF", inputBg: "#ebedef", navText: "#060607" }
};

const successSound = new Audio(successMp3);

export const DataProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('zoom_tasks')) || []);
  const [settings, setSettings] = useState(() => JSON.parse(localStorage.getItem('zoom_config')) || {
    theme: 'night_vision', userName: 'Utilisateur'
  });

  useEffect(() => {
    const t = themes[settings.theme] || themes.night_vision;
    const root = document.documentElement;
    root.style.setProperty('--bg', t.bg);
    root.style.setProperty('--card', t.card);
    root.style.setProperty('--text', t.text);
    root.style.setProperty('--border', t.border);
    root.style.setProperty('--primary', t.primary);
    root.style.setProperty('--nav-text', t.navText);
    root.style.setProperty('--input-bg', t.inputBg);

    localStorage.setItem('zoom_tasks', JSON.stringify(tasks));
    localStorage.setItem('zoom_config', JSON.stringify(settings));
  }, [tasks, settings]);

  const addTask = (title) => {
    if (!title) return;
    setTasks([...tasks, { id: Date.now().toString(), title, status: 'pending', priority: 'normal', date: new Date().toISOString().split('T')[0], completedAt: null }]);
  };

  const moveTask = (id, status, priority) => {
    if (status === 'completed') {
      successSound.currentTime = 0;
      successSound.play().catch(e => console.log(e));
    }
    setTasks(tasks.map(t => t.id === id ? { ...t, status, priority, completedAt: status === 'completed' ? new Date().toISOString().split('T')[0] : null } : t));
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const updateTask = (id, title) => setTasks(tasks.map(t => t.id === id ? { ...t, title } : t));

  return (
    <DataContext.Provider value={{ tasks, setTasks, settings, setSettings, themes, addTask, moveTask, deleteTask, updateTask }}>
      {children}
    </DataContext.Provider>
  );
};