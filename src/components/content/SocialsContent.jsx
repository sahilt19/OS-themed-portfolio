import React, { useState, useEffect } from 'react';
import posthog from 'posthog-js';

export default function SocialsContent() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: isMobile ? 'column' : 'row', 
      alignItems: 'center', 
      height: '100%',
      gap: isMobile ? '40px' : '0'
    }}>
      {/* Links container */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '24px', 
        fontSize: '1.2em', 
        minWidth: '150px', 
        marginLeft: isMobile ? '0' : '24px', 
        alignSelf: isMobile ? 'center' : 'flex-start', 
        marginTop: isMobile ? '0' : '40px',
        textAlign: isMobile ? 'center' : 'left'
      }}>
        <a href="https://x.com/SahilTh03752955" onClick={() => posthog.capture('social_link_clicked', { platform: 'x' })} target="_blank" rel="noreferrer" style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>
          X (Twitter)
        </a>
        <a href="https://github.com/sahilt19" onClick={() => posthog.capture('social_link_clicked', { platform: 'github' })} target="_blank" rel="noreferrer" style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/sahil-thakare-" onClick={() => posthog.capture('social_link_clicked', { platform: 'linkedin' })} target="_blank" rel="noreferrer" style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>
          LinkedIn
        </a>
      </div>

      {/* Image container */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', width: isMobile ? '100%' : 'auto' }}>
        <div style={{ 
          width: isMobile ? '80%' : '250px', 
          maxWidth: '300px', 
          marginTop: isMobile ? '0' : '-200px', 
          marginLeft: '0px' 
        }}>
          <img
            src="/zucc_social.jpg"
            alt="Zucc Social"
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: '4px',
              border: '2px solid var(--window-border)',
              boxShadow: '4px 4px 0px rgba(0,0,0,0.2)'
            }}
          />
        </div>
      </div>
    </div>
  );
}
