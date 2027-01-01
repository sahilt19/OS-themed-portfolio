import React, { useState, useEffect, useCallback } from 'react';
import posthog from 'posthog-js';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import './App.css';

const VALID_APPS = ['home.md', 'projects', 'experience', 'socials', 'blog'];

// Which window the URL points at: "#projects" style hashes, or a blog post path like "/blog/do-hard-things".
function currentApp() {
  const hash = window.location.hash.replace(/^#/, '');
  if (VALID_APPS.includes(hash)) return hash;
  if (/^\/blog\/[^/]+\/?$/.test(window.location.pathname)) return 'blog';
  return '';
}

function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [focusedWindowId, setFocusedWindowId] = useState(null);

  // Sync state from URL hash (e.g. browser back/forward buttons)
  const syncFromHash = useCallback(() => {
    const hash = currentApp();
    if (hash) {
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
    if (currentApp()) {
      posthog.logger.info('app loaded from deep link', { window_id: currentApp() });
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
    // Skip repeat clicks on an already visible window (icons fire on click and double-click)
    const existing = openWindows.find(w => w.id === appId);
    if (!existing || existing.minimized) {
      posthog.capture('window_opened', { window_id: appId, restored: Boolean(existing) });
      posthog.logger.info('window opened', { window_id: appId, restored: Boolean(existing) });
    }
    setOpenWindows(prev => {
      if (!prev.find(w => w.id === appId)) {
        return [...prev, { id: appId, minimized: false }];
      }
      return prev.map(w => w.id === appId ? { ...w, minimized: false } : w);
    });
    setFocusedWindowId(appId);

    // Push new history state if different
    if (currentApp() !== appId) {
      window.history.pushState({ appId }, '', `/#${appId}`);
    }
  };

  const closeWindow = (appId) => {
    setOpenWindows(prev => prev.filter(w => w.id !== appId));
    if (focusedWindowId === appId) {
      setFocusedWindowId(null);
    }
    if (currentApp() === appId) {
      window.history.pushState(null, '', '/');
    }
  };

  const minimizeWindow = (appId) => {
    setOpenWindows(prev => prev.map(w => w.id === appId ? { ...w, minimized: true } : w));
    if (focusedWindowId === appId) {
      setFocusedWindowId(null);
    }
    if (currentApp() === appId) {
      window.history.pushState(null, '', '/');
    }
  };

  const minimizeAll = () => {
    setOpenWindows(prev => {
      const hasOpen = prev.some(w => !w.minimized);
      if (!hasOpen) return prev;
      return prev.map(w => ({ ...w, minimized: true }));
    });
    setFocusedWindowId(null);
    if (currentApp()) {
      window.history.pushState(null, '', '/');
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
