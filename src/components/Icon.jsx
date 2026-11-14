import React, { useState } from 'react';

export default function Icon({ app, onDoubleClick, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = app.icon;

  return (
    <div 
      onDoubleClick={onDoubleClick}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        cursor: 'pointer',
        padding: '8px',
        width: '80px',
        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
        border: isHovered ? '2px dotted var(--window-border)' : '2px solid transparent',
        transition: 'all 0.1s ease-in-out'
      }}
    >
      <div style={{
        width: '48px',
        height: '48px',
        backgroundColor: app.color,
        border: '2px solid var(--window-border)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '2px 2px 0px rgba(0,0,0,0.2)'
      }}>
        <IconComponent size={app.iconSize || 24} color="var(--window-border)" />
      </div>
      <span style={{ 
        color: '#fff', 
        backgroundColor: 'var(--window-border)', 
        padding: '2px 4px', 
        fontSize: '16px',
        textAlign: 'center',
        userSelect: 'none'
      }}>
        {app.label}
      </span>
    </div>
  );
}
