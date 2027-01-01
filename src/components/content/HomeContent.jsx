import React from 'react';
import posthog from 'posthog-js';

export default function HomeContent() {
  return (
    <div>
      <h1 style={{ marginBottom: '16px', color: 'var(--window-title-text)' }}>Hi, I'm Sahil Thakare</h1>
      <p style={{ lineHeight: '1.5', marginBottom: '16px' }}>
        I go to the University of Cincinnati where I'm majoring in Computer Science with a minor in Math.
      </p>
      <p style={{ lineHeight: '1.5' }}>
        I'm a strong believer of the <a href="https://en.wikipedia.org/wiki/Butterfly_effect" target="_blank" rel="noopener noreferrer">Butterfly effect</a>.
        <br />
        In Steve Jobs' Stanford <a href="https://www.youtube.com/watch?v=UF8uR6Z6KLc" target="_blank" rel="noopener noreferrer">commencement speech</a>, He talked about
        connecting the dots - that you can only connect them looking backwards.
        <br />
        I look for it in my personal and student/professional life... because...well everything happens for a reason.
        <br />
        You just need to be patient and trust the process.
      </p>
      <p>
        I'd be lying if I said my life's big singular goal is to write efficient, reusable, lightweight code. That's not me.
        However, a big part of what I study and do what I do has got to do with my pursuit of inner peace.
        For me, inner peace comes from knowing that there's a chance I can contribute in making this world a
        tad bit bearable than it is.
        <br />
        To achieve that goal, I partake in a load of opportunities and involve myself in as many small/big things I possibly can,
        hoping that one day it all adds up. Because, it only makes sense looking backwards, right? :)
      </p>

      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <a
          href="/resume.pdf"
          onClick={() => posthog.capture('resume_opened', { location: 'home_window' })}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 24px',
            backgroundColor: 'var(--pastel-blue)',
            border: '2px solid var(--window-border)',
            color: 'var(--text-main)',
            textDecoration: 'none',
            fontWeight: 'bold',
            boxShadow: '4px 4px 0px rgba(0,0,0,0.2)',
            fontSize: '1.1em',
            transition: 'transform 0.1s'
          }}
        >
          📄 Resume
        </a>
      </div>
    </div>
  );
}
