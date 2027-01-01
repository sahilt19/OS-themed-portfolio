import React from 'react';
import posthog from 'posthog-js';
import { Folder } from 'lucide-react';

const projects = [
  { name: 'Saath', url: 'https://saath.tech/' },
  { name: 'Grassroots', url: 'https://github.com/sahilt19/Grasroots' },
  { name: 'StreetSmart', url: 'https://github.com/sahilt19/PaveTheWay' },
  { name: 'Skilluminati', url: 'https://github.com/sahilt19/Skilluminati' },
  { name: 'FinCare', url: 'https://github.com/sahilt19/FinCare' }
];

export default function ProjectsContent() {
  return (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {projects.map((p, i) => (
        <a
          key={i}
          href={p.url}
          onClick={() => posthog.capture('project_link_clicked', { project_name: p.name })}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            padding: '8px',
            textDecoration: 'none',
            color: 'inherit'
          }}
        >
          <Folder size={48} color="var(--pastel-blue)" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 'bold' }}>{p.name}</div>
          </div>
        </a>
      ))}
    </div>
  );
}
