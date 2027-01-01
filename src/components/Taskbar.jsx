import React, { useState, useEffect, useRef } from 'react';
import posthog from 'posthog-js';
import { Terminal, Folder, FileText, Share2, Mail, FileBadge } from 'lucide-react';
import BlogIcon from './BlogIcon';

const icons = {
  'home.md': <FileText size={18} />,
  'projects': <Folder size={18} />,
  'experience': <Terminal size={18} />,
  'socials': <Share2 size={18} />,
  'blog': <BlogIcon size={22} />,
  'contact': <Mail size={18} />
};

export default function Taskbar({ openWindows, focusedWindowId, openWindow, toggleWindow }) {
  const [isStartOpen, setIsStartOpen] = useState(false);
  const startMenuRef = useRef(null);

  // Close start menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target)) {
        setIsStartOpen(false);
      }
    };
    if (isStartOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isStartOpen]);

  const handleTaskbarItemClick = (appId) => {
    if (toggleWindow) {
      toggleWindow(appId);
    } else {
      openWindow(appId);
    }
  };

  return (
    <div style={{
      height: '48px',
      backgroundColor: 'var(--taskbar-bg)',
      borderBottom: '2px solid var(--taskbar-border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: '8px',
      zIndex: 10000
    }}>

      <div ref={startMenuRef} style={{ position: 'relative' }}>
        <div
          onClick={() => setIsStartOpen(!isStartOpen)}
          style={{
            fontWeight: 'bold',
            marginRight: '16px',
            color: '#000',
            backgroundColor: 'var(--pastel-pink)',
            border: '2px solid var(--window-border)',
            padding: '4px 12px',
            boxShadow: isStartOpen ? 'inset 2px 2px 0px rgba(0,0,0,0.2)' : '2px 2px 0px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            userSelect: 'none'
          }}>
          START
        </div>

        {/* Start Menu Dropdown */}
        {isStartOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '0',
            marginTop: '8px',
            width: '300px',
            backgroundColor: 'var(--window-bg)',
            border: '2px solid var(--window-border)',
            boxShadow: '4px 4px 0px rgba(0,0,0,0.2)',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            zIndex: 10001
          }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                posthog.capture('resume_opened', { location: 'start_menu' });
                setIsStartOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px',
                backgroundColor: 'var(--pastel-yellow)',
                border: '2px solid var(--window-border)',
                textDecoration: 'none',
                color: 'var(--text-main)',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              <FileBadge size={18} /> My Resume
            </a>

            {/* Another Picture */}
            <div style={{
              border: '2px solid var(--window-border)',
              backgroundColor: '#fff',
              padding: '4px'
            }}>
              <img
                src="/trade_offer.png"
                alt="Start Menu Photo"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        )}
      </div>

      {openWindows.map(w => (
        <div
          key={w.id}
          onClick={() => handleTaskbarItemClick(w.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 12px',
            backgroundColor: focusedWindowId === w.id && !w.minimized ? 'var(--pastel-blue)' : 'var(--window-bg)',
            border: '2px solid var(--window-border)',
            boxShadow: focusedWindowId === w.id && !w.minimized ? 'inset 2px 2px 0px rgba(0,0,0,0.1)' : '2px 2px 0px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            userSelect: 'none',
            height: '34px'
          }}
        >
          {icons[w.id]}
          <span style={{ fontSize: '18px' }}>{w.id}</span>
        </div>
      ))}
    </div>
  );
}
