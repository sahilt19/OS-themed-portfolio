import React, { useState } from 'react';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import './App.css';

function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [focusedWindowId, setFocusedWindowId] = useState(null);

  const openWindow = (appId) => {
    if (appId === 'contact') {
      window.location.href = 'mailto:thakarsg@mail.uc.edu';
      return;
    }
    if (!openWindows.find(w => w.id === appId)) {
      setOpenWindows([...openWindows, { id: appId, minimized: false }]);
    } else {
      setOpenWindows(openWindows.map(w => w.id === appId ? { ...w, minimized: false } : w));
    }
    setFocusedWindowId(appId);
  };

  const closeWindow = (appId) => {
    setOpenWindows(openWindows.filter(w => w.id !== appId));
  };

  const minimizeWindow = (appId) => {
    setOpenWindows(openWindows.map(w => w.id === appId ? { ...w, minimized: true } : w));
  };

  return (
    <div className="os-container" style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Taskbar 
        openWindows={openWindows} 
        focusedWindowId={focusedWindowId}
        openWindow={openWindow}
      />
      <Desktop 
        openWindows={openWindows} 
        openWindow={openWindow}
        closeWindow={closeWindow}
        minimizeWindow={minimizeWindow}
        focusedWindowId={focusedWindowId}
        setFocusedWindowId={setFocusedWindowId}
      />
    </div>
  );
}

export default App;
