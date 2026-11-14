import React, { useEffect, useRef, useState } from 'react';
import { Rnd } from 'react-rnd';
import { X, Minus, Square, Copy } from 'lucide-react';
import HomeContent from './content/HomeContent';
import ProjectsContent from './content/ProjectsContent';
import ExperienceContent from './content/ExperienceContent';
import SocialsContent from './content/SocialsContent';
import BlogContent from './content/BlogContent';

// Size of the desktop area the window lives in (below the taskbar).
function desktopSize(rnd) {
  const parent = rnd?.getSelfElement?.()?.parentElement;
  if (parent) return { w: parent.clientWidth, h: parent.clientHeight };
  return { w: window.innerWidth, h: window.innerHeight - 50 };
}

// Shrink and move a window so it stays fully inside the desktop.
function clampRect(r, { w, h }) {
  const width = Math.max(Math.min(r.width, w - 16), Math.min(300, w));
  const height = Math.max(Math.min(r.height, h - 16), Math.min(200, h));
  const x = Math.max(0, Math.min(r.x, w - width));
  const y = Math.max(0, Math.min(r.y, h - height));
  return { x, y, width, height };
}

export default function Window({ windowData, isFocused, onFocus, onClose, onMinimize }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Desktop (Rnd) geometry: kept in state so it can be maximized and refit on browser resize.
  const rndRef = useRef(null);
  const restoreRect = useRef(null);
  const [maximized, setMaximized] = useState(false);
  const [rect, setRect] = useState(() => {
    const x = Math.random() * 100 + 50;
    const y = Math.random() * 100 + 50;
    return clampRect({ x, y, width: 1200, height: 500 }, desktopSize(null));
  });

  const toggleMaximize = () => {
    if (maximized) {
      setRect(clampRect(restoreRect.current, desktopSize(rndRef.current)));
      setMaximized(false);
    } else {
      restoreRect.current = rect;
      const { w, h } = desktopSize(rndRef.current);
      setRect({ x: 0, y: 0, width: w, height: h });
      setMaximized(true);
    }
  };

  useEffect(() => {
    const refit = () => {
      const size = desktopSize(rndRef.current);
      setRect(r => maximized ? { x: 0, y: 0, width: size.w, height: size.h } : clampRect(r, size));
    };
    refit();
    window.addEventListener('resize', refit);
    return () => window.removeEventListener('resize', refit);
  }, [maximized, windowData.minimized]);

  if (windowData.minimized) return null;

  const renderContent = () => {
    switch (windowData.id) {
      case 'home.md': return <HomeContent />;
      case 'projects': return <ProjectsContent />;
      case 'experience': return <ExperienceContent />;
      case 'socials': return <SocialsContent />;
      case 'blog': return <BlogContent />;
      default: return <div>Unknown Window</div>;
    }
  };

  const titleBarColor = () => {
    switch (windowData.id) {
      case 'home.md': return 'var(--pastel-yellow)';
      case 'projects': return 'var(--pastel-blue)';
      case 'experience': return 'var(--pastel-green)';
      case 'socials': return 'var(--pastel-pink)';
      case 'blog': return 'var(--pastel-purple)';
      default: return 'var(--window-title-bg)';
    }
  }

  const titleBarStyle = {
    backgroundColor: titleBarColor(),
    borderBottom: '2px solid var(--window-border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '4px 8px',
    cursor: isMobile ? 'default' : 'grab'
  };

  const buttonStyle = {
    cursor: 'pointer',
    background: 'var(--window-bg)',
    border: '2px solid var(--window-border)',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '1px 1px 0px rgba(0,0,0,0.2)'
  };

  if (isMobile) {
    return (
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'var(--window-bg)',
          zIndex: isFocused ? 100 : 10,
          display: 'flex',
          flexDirection: 'column'
        }} 
        onClick={(e) => {
          e.stopPropagation();
          onFocus();
        }}
      >
        <div style={titleBarStyle}>
          <span style={{ fontWeight: 'bold' }}>{windowData.id}</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={onClose} style={buttonStyle}><X size={16} /></button>
          </div>
        </div>
        <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
          {renderContent()}
        </div>
      </div>
    );
  }

  return (
    <Rnd
      ref={rndRef}
      position={{ x: rect.x, y: rect.y }}
      size={{ width: rect.width, height: rect.height }}
      onDragStop={(e, d) => setRect(r => ({ ...r, x: d.x, y: d.y }))}
      onResizeStop={(e, dir, el, delta, pos) =>
        setRect({ x: pos.x, y: pos.y, width: el.offsetWidth, height: el.offsetHeight })}
      disableDragging={maximized}
      enableResizing={!maximized}
      minWidth={300}
      minHeight={200}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      onMouseDown={(e) => {
        e.stopPropagation();
        onFocus();
      }}
      style={{ zIndex: isFocused ? 100 : 10 }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'var(--window-bg)',
          border: '2px solid var(--window-border)',
          boxShadow: '4px 4px 0px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div className="window-drag-handle" style={titleBarStyle} onDoubleClick={toggleMaximize}>
          <span style={{ fontWeight: 'bold' }}>{windowData.id}</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={onMinimize} style={buttonStyle}><Minus size={16} /></button>
            <button onClick={toggleMaximize} style={buttonStyle} title={maximized ? 'Restore' : 'Maximize'}>
              {maximized ? <Copy size={12} /> : <Square size={12} />}
            </button>
            <button onClick={onClose} style={buttonStyle}><X size={16} /></button>
          </div>
        </div>
        <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
          {renderContent()}
        </div>
      </div>
    </Rnd>
  );
}
