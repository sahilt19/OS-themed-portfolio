import React, { useState, useEffect } from 'react';
import posthog from 'posthog-js';
import Icon from './Icon';
import Window from './Window';
import BlogIcon from './BlogIcon';
import { FileText, Folder, Terminal, Share2, Mail } from 'lucide-react';

const APPS = [
  { id: 'home.md', label: 'home.md', icon: FileText, color: 'var(--pastel-yellow)' },
  { id: 'projects', label: 'projects', icon: Folder, color: 'var(--pastel-blue)' },
  { id: 'experience', label: 'experience', icon: Terminal, color: 'var(--pastel-green)' },
  { id: 'socials', label: 'socials', icon: Share2, color: 'var(--pastel-pink)' },
  { id: 'blog', label: 'blog', icon: BlogIcon, iconSize: 36, color: 'var(--pastel-purple)' },
  { id: 'contact', label: 'contact', icon: Mail, color: '#fff' },
];

export default function Desktop({ openWindows, openWindow, closeWindow, minimizeWindow, minimizeAll, focusedWindowId, setFocusedWindowId }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDesktopClick = (e) => {
    // When clicking anywhere directly on desktop wallpaper
    if (minimizeAll) {
      minimizeAll();
    }
  };

  return (
    <div 
      className="desktop-wallpaper" 
      onClick={handleDesktopClick}
      style={{
        flex: 1,
        position: 'relative',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        alignItems: 'flex-start',
        overflowX: 'hidden',
        overflowY: isMobile ? 'auto' : 'hidden' /* Enables scrolling on mobile */
      }}
    >
      {/* Newspaper News Section */}
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          position: isMobile ? 'relative' : 'absolute', /* Joins the normal document flow on mobile */
          order: isMobile ? 2 : 'unset', /* Pushes it below the icons in the flex column */
          alignSelf: isMobile ? 'center' : 'auto',
          marginTop: isMobile ? '24px' : '0',
          top: isMobile ? 'auto' : '40px',
          right: isMobile ? 'auto' : '40px',
          width: isMobile ? '90%' : '320px',
          height: 'auto', /* Always let content dictate height so text never overlaps */
          minHeight: isMobile ? 'auto' : '600px', /* Desktop keeps minimum tall height */
          maxWidth: isMobile ? '400px' : '80%',
          backgroundColor: '#f4f1ea', /* Vintage newsprint color */
          color: '#111',
          padding: '16px', /* Reverted padding, spacing handled by flow now */
          boxShadow: '3px 4px 12px rgba(0,0,0,0.6)',
          transform: 'rotate(2deg)',
          fontFamily: '"Times New Roman", Times, serif',
          zIndex: 5,
          border: '1px solid #ccc'
        }}
      >
        {/* Header Image */}
        <img
          src="/daily_bugle.png"
          alt="The Daily Bugle"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />

        {/* Newspaper Dateline */}
        <div style={{
          borderTop: '2px solid #222',
          borderBottom: '1px solid #222',
          margin: '8px 0 12px 0',
          padding: '4px 0',
          fontSize: '0.75em',
          textTransform: 'uppercase',
          display: 'flex',
          justifyContent: 'space-between',
          fontWeight: 'bold',
          letterSpacing: '0.5px'
        }}>
          <span>Vol. CXCIV, No. 42</span>
          <span>CINCINNATI, OHIO</span>
        </div>

        {/* Headline */}
        <div style={{
          fontWeight: '900',
          fontSize: '1.5em',
          lineHeight: '1.1',
          textAlign: 'center',
          marginBottom: '12px',
          borderBottom: '1px solid #ccc',
          paddingBottom: '10px'
        }}>
          Latest Updates
        </div>

        {/* Article Body */}
        <div style={{ fontSize: '0.95em', lineHeight: '1.35', textAlign: 'justify' }}>
          <p style={{ margin: '0 0 8px 0' }}>
            Serving as an Associate VC at <a href="https://www.bearcatventures.org/" onClick={() => posthog.capture('outbound_link_clicked', { link_name: 'bearcat_ventures', location: 'newspaper' })} target="_blank" rel="noopener noreferrer" style={{ color: '#111', fontWeight: 'bold' }}>Bearcat Ventures</a>, a $1M student-led evergreen fund, continues to drive innovation.
          </p>
          <p style={{ margin: 0 }}>
            In other news, development of a highly anticipated Computer Vision Pilot is officially underway with the <a href="https://www.cincinnati-oh.gov/manager/opda/" onClick={() => posthog.capture('outbound_link_clicked', { link_name: 'opda', location: 'newspaper' })} target="_blank" rel="noopener noreferrer" style={{ color: '#111', fontWeight: 'bold' }}>OPDA</a>, City of Cincinnati, promising new leaps for local tech.
          </p>
        </div>

        {/* Scattered Photos (Placed sequentially after the text) */}
        <div style={{ position: 'relative', width: '100%', height: isMobile ? '160px' : '200px', marginTop: '16px' }}>

          {/* First Photo - Hanging off the bottom-left edge */}
          <img
            src="/sahil1.png"
            alt="Sahil"
            style={{
              position: 'absolute',
              top: '0', /* Anchors perfectly at the end of the text and flows DOWNWARD */
              left: isMobile ? '-10px' : '-50px',
              width: isMobile ? '180px' : '230px',
              height: 'auto',
              border: isMobile ? '8px solid #fff' : '12px solid #fff',
              boxShadow: '4px 8px 16px rgba(0,0,0,0.5)',
              transform: 'rotate(-6deg)',
              zIndex: 1,
              imageRendering: 'auto'
            }}
          />

          {/* Second Photo - Hanging off the bottom-right edge */}
          <img
            src="/sahil2.png"
            alt="Sahil"
            style={{
              position: 'absolute',
              top: isMobile ? '-10px' : '-5px', /* Shifted up slightly relative to the end of the text */
              right: isMobile ? '-10px' : '-40px',
              width: isMobile ? '130px' : '160px',
              height: 'auto',
              border: isMobile ? '6px solid #fff' : '10px solid #fff',
              boxShadow: '4px 8px 16px rgba(0,0,0,0.5)',
              transform: 'rotate(8deg)',
              zIndex: 2,
              imageRendering: 'auto'
            }}
          />
        </div>
      </div>

      {/* Desktop Icons */}
      <div 
        onClick={(e) => e.stopPropagation()} 
        style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', zIndex: 10 }}
      >
        {APPS.map(app => (
          <Icon
            key={app.id}
            app={app}
            onDoubleClick={(e) => {
              if (e) e.stopPropagation();
              openWindow(app.id);
            }}
            onClick={(e) => {
              if (e) e.stopPropagation();
              // e.detail > 1 is the second click of a double-click
              if (app.id === 'contact' && e.detail <= 1) posthog.capture('contact_clicked');
              openWindow(app.id);
            }}
          />
        ))}
      </div>

      {/* Render Open Windows */}
      {openWindows.map(w => (
        <Window
          key={w.id}
          windowData={w}
          isFocused={focusedWindowId === w.id}
          onFocus={() => setFocusedWindowId(w.id)}
          onClose={() => closeWindow(w.id)}
          onMinimize={() => minimizeWindow(w.id)}
        />
      ))}
    </div>
  );
}
