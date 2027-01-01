import React from 'react';
import posthog from 'posthog-js';

export default function ExperienceContent() {
  return (
    <div style={{ padding: '12px', backgroundColor: '#000', color: '#0f0', minHeight: '100%', fontFamily: 'monospace', lineHeight: '1.4' }}>
      <p>{'>'} Loading experience logs...</p>
      <br />
      <p>{'>'} <u>06/2026 - 08/2026</u>: AI/SDE Intern at <a href="https://www.flamel.ai/" onClick={() => posthog.capture('outbound_link_clicked', { link_name: 'flamel_ai', location: 'experience' })} target="_blank" rel="noopener noreferrer" style={{ color: 'lightblue' }}>flamel.ai</a></p>
      <div style={{ paddingLeft: '20px', marginTop: '6px', marginBottom: '12px', color: '#bbfebb' }}>
        <p style={{ marginBottom: '6px' }}>
          • Architected a multi-platform playbook and social-ad deployment engine that coordinated organic and paid ads on Meta, Google, and OpenAI ChatGPT across 200+ locations; added workspace budget controls, draft auto-saving, rate limiting, and automated notifications, enabling marketers to launch and manage campaigns from a single system.
        </p>
        <p style={{ marginBottom: '6px' }}>
          • Engineered a high-speed document reading engine using a two-phase pdf.js canvas with affine-matrix math for low-latency text extraction and precise glyph alignment; a deterministic Regex + Claude LLM field-classification pipeline and an interactive drag-and-drop layout editor; integrated a server-side libpdf replacement synced with the Canva API, reducing document processing latency and improving extraction accuracy for downstream workflows.
        </p>
        <p>
          • Developed Google Reviews and Business Profile infrastructure that provided bi-directional sync with review-removal detection, rate-limited bulk replies, and automated escalation digests; created multi-location analytics dashboards with shadcn/ui and Recharts to track real-time ratings and cross-location feedback trends, giving teams faster insight into customer sentiment.
        </p>
      </div>
      <br />
      <p>{'>'} <u>08/2025 - Present</u>: Data guy at the Housing dept @ University of Cincinnati</p>
      <br />
      <p>{'>'} <u>01/2025 - 04/2025</u>: TA, Computer Systems (CS 2011) @ University of Cincinnati</p>
      <br />
      <p>{'>'} <u>05/2024 - 07/2024</u>: Wheel speed sensor software @ Bendix Commercial Vehicle Systems LLC</p>
      <br />
      <p>{'>'} <u>08/2023 - 12/2023</u>: Analysis and validation software @ Bendix Commercial Vehicle Systems LLC</p>
      <br />
      <p>{'>'} <u>05/2023 - 08/2023</u>: Honors Research: data collection automation at Eng. Ed. Dept @ UCincy</p>
      <br />
      <p>{'>'} <u>01/2023 - 04/2023</u>: Supplemental Instructor, Physics 2001 at Physics Dept @ UCincy</p>
      <p>{'>'} _</p>
    </div>
  );
}
