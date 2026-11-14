import React, { useState, useEffect, useCallback } from 'react';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import './App.css';

const VALID_APPS = ['home.md', 'projects', 'experience', 'socials', 'blog'];

function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [focusedWindowId, setFocusedWindowId] = useState(null);

  // Sync state from URL hash (e.g. browser back/forward buttons)
  const syncFromHash = useCallback(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && VALID_APPS.includes(hash)) {
      setOpenWindows(prev => {
        if (!prev.find(w => w.id === hash)) {
          return [...prev, { id: hash, minimized: false }];
        }
        return prev.map(w => w.id === hash ? { ...w, minimized: false } : w);
      });
      setFocusedWindowId(hash);
    } else {
      // Empty hash: minimize all windows so user returns to desktop step
      setOpenWindows(prev => prev.map(w => ({ ...w, minimized: true })));
      setFocusedWindowId(null);
    }
  }, []);

  // Listen to popstate for back / forward navigation
  useEffect(() => {
    if (window.location.hash) {
      syncFromHash();
    }

    const handlePopState = () => {
      syncFromHash();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [syncFromHash]);

  const openWindow = (appId) => {
    if (appId === 'contact') {
      window.location.href = 'mailto:thakarsg@mail.uc.edu';
      return;
    }
    setOpenWindows(prev => {
      if (!prev.find(w => w.id === appId)) {
        return [...prev, { id: appId, minimized: false }];
      }
      return prev.map(w => w.id === appId ? { ...w, minimized: false } : w);
    });
    setFocusedWindowId(appId);

    // Push new history state if different
    if (window.location.hash !== `#${appId}`) {
      window.history.pushState({ appId }, '', `#${appId}`);
    }
  };

  const closeWindow = (appId) => {
    setOpenWindows(prev => prev.filter(w => w.id !== appId));
    if (focusedWindowId === appId) {
      setFocusedWindowId(null);
    }
    if (window.location.hash === `#${appId}`) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  const minimizeWindow = (appId) => {
    setOpenWindows(prev => prev.map(w => w.id === appId ? { ...w, minimized: true } : w));
    if (focusedWindowId === appId) {
      setFocusedWindowId(null);
    }
    if (window.location.hash === `#${appId}`) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  const minimizeAll = () => {
    setOpenWindows(prev => {
      const hasOpen = prev.some(w => !w.minimized);
      if (!hasOpen) return prev;
      return prev.map(w => ({ ...w, minimized: true }));
    });
    setFocusedWindowId(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  const toggleWindow = (appId) => {
    const win = openWindows.find(w => w.id === appId);
    if (win && !win.minimized && focusedWindowId === appId) {
      minimizeWindow(appId);
    } else {
      openWindow(appId);
    }
  };

  return (
    <div className="os-container" style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Taskbar 
        openWindows={openWindows} 
        focusedWindowId={focusedWindowId}
        openWindow={openWindow}
        toggleWindow={toggleWindow}
      />
      <Desktop 
        openWindows={openWindows} 
        openWindow={openWindow}
        closeWindow={closeWindow}
        minimizeWindow={minimizeWindow}
        minimizeAll={minimizeAll}
        focusedWindowId={focusedWindowId}
        setFocusedWindowId={setFocusedWindowId}
      />
    </div>
  );
}

export default App;
