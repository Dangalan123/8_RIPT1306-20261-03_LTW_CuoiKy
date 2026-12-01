<<<<<<< HEAD
import { createContext, useContext, useEffect, useState } from 'react';
=======
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
>>>>>>> origin/csdl-Hoang

const ThemeContext = createContext(null);
const THEME_KEY = 'nt_theme_mode';

<<<<<<< HEAD
export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
=======
const getInitialDarkMode = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches || false;
  } catch {
    return false;
  }
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => getInitialDarkMode());
>>>>>>> origin/csdl-Hoang

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
<<<<<<< HEAD
      // bỏ qua nếu localStorage bị chặn
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };
=======
      // bỏ qua nếu không ghi được localStorage
    }
  }, [darkMode]);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);
>>>>>>> origin/csdl-Hoang

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
<<<<<<< HEAD
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
};
=======
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme phải được dùng bên trong ThemeProvider');
  }
  return context;
};
>>>>>>> origin/csdl-Hoang
