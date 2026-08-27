import React, { useEffect, useState } from 'react';
import { Rnd } from 'react-rnd';
import { X, Minus, Square } from 'lucide-react';
import HomeContent from './content/HomeContent';
import ProjectsContent from './content/ProjectsContent';
import ExperienceContent from './content/ExperienceContent';
import SocialsContent from './content/SocialsContent';

export default function Window({ windowData, isFocused, onFocus, onClose, onMinimize }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (windowData.minimized) return null;

  const renderContent = () => {
    switch (windowData.id) {
      case 'home.md': return <HomeContent />;
      case 'projects': return <ProjectsContent />;
      case 'experience': return <ExperienceContent />;
      case 'socials': return <SocialsContent />;
      default: return <div>Unknown Window</div>;
    }
  };

  const titleBarColor = () => {
    switch (windowData.id) {
      case 'home.md': return 'var(--pastel-yellow)';
      case 'projects': return 'var(--pastel-blue)';
      case 'experience': return 'var(--pastel-green)';
      case 'socials': return 'var(--pastel-pink)';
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
      default={{
        x: Math.random() * 100 + 50,
        y: Math.random() * 100 + 50,
        width: 1200,
        height: 500,
      }}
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
        <div className="window-drag-handle" style={titleBarStyle}>
          <span style={{ fontWeight: 'bold' }}>{windowData.id}</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={onMinimize} style={buttonStyle}><Minus size={16} /></button>
            <button style={buttonStyle}><Square size={12} /></button>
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
