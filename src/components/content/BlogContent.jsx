import React, { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import { FileText } from 'lucide-react';
import { postsMeta } from '../../blog/postsMeta';

// Post bodies by slug. Title, date and share description live in src/blog/postsMeta.js.
// Each paragraph in a body is a string or JSX.
const bodies = {
  'do-hard-things': [
      <>
        I’ve been reading <i>The Facebook Effect</i> by David Kirkpatrick, and I can’t help but be amazed by the grit these guys had. Yahoo offered $1B for a 2-year-old college site run by college kids. At the time, MySpace was bigger, had more features, and was doing better in general. Facebook wasn’t profitable yet. Zuckerberg turned the Yahoo offer down regardless. With its infinite fuck ups and questionable work culture, as of writing this, Meta is worth $1.6T.
      </>,
      'We’re desensitized to these numbers and acquisition offers in the AI age, but TheFacebook was one of a kind during its time. I find myself asking what defining character brings about that kind of clarity and confidence, and I think it’s the active choice to do hard things over a long period of time. The tension between being and becoming.',
      'I’ve romanticized doing hard things. I imagined that once I declared it, the rest would happen on its own. It didn’t. I’ve chickened out and taken the easy way more times than I’d like, none of which I’m proud of. I aim to be better. The next best time to do it is now.',
      'I keep a personal journal, which I swore to maintain as a yearly capsule on my birthday every year. I’ve been doing that for 6 years now, and looking at myself grow has given me some confidence that I could take a stab at writing my thoughts out publicly now and then, too.',
      'I figured this could be a nice way to keep myself in check. My biggest fear in life is to look back in time and think, “If I had pushed just a little harder…”. I graduate in < 6 months, and I’ve gotta be more honest with myself and come to terms with what lies ahead. Genuine happiness comes from persevering to the end of the tunnel, seeing your effort come to life, building yourself up in the process. Do hard things.',
      <>
        A glimpse into what my friend and I are working on:{' '}
        <a href="https://saath.tech/" onClick={() => posthog.capture('outbound_link_clicked', { link_name: 'saath', location: 'blog_post' })} target="_blank" rel="noopener noreferrer">saath.tech</a>{' '}
        More to follow.
      </>
  ]
};

const posts = postsMeta.map(m => ({ ...m, body: bodies[m.slug] || [] }));

// Retro (late-90s / early-2000s weblog) look for an opened post.
const retro = {
  page: {
    backgroundColor: '#c0c0c0',
    padding: '16px',
    minHeight: '100%',
    boxSizing: 'border-box',
    fontFamily: 'Georgia, "Times New Roman", Times, serif',
    color: '#000'
  },
  column: {
    maxWidth: '680px',
    margin: '0 auto',
    backgroundColor: '#fffbea',
    border: '3px outset #dcdcdc'
  },
  banner: {
    backgroundColor: '#000080',
    color: '#ffff66',
    textAlign: 'center',
    height: '48px',
    fontFamily: '"Courier New", Courier, monospace',
    fontWeight: 'bold',
    fontSize: '1.4em',
    letterSpacing: '2px',
    textShadow: '2px 2px 0 #000'
  },
  nav: {
    backgroundColor: '#e0e0e0',
    borderBottom: '2px solid #808080',
    padding: '4px 12px',
    fontFamily: 'Verdana, Arial, sans-serif',
    fontSize: '0.8em'
  },
  navLink: {
    color: '#0000ee',
    textDecoration: 'underline',
    background: 'none',
    border: 'none',
    padding: 0,
    font: 'inherit',
    cursor: 'pointer'
  },
  body: { padding: '16px 24px 8px', lineHeight: '1.6', fontSize: '1.05em' },
  date: {
    fontFamily: 'Verdana, Arial, sans-serif',
    fontSize: '0.75em',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: '#800000',
    borderBottom: '1px dashed #800000',
    paddingBottom: '2px',
    marginBottom: '8px'
  },
  title: { margin: '0 0 16px 0', color: '#000080', fontSize: '1.6em' },
  footer: {
    borderTop: '1px solid #808080',
    margin: '8px 24px 0',
    padding: '8px 0 16px',
    fontFamily: 'Verdana, Arial, sans-serif',
    fontSize: '0.75em',
    color: '#555'
  }
};

function RetroPost({ post, onBack }) {
  const [copied, setCopied] = useState(false);
  const copyLink = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/blog/${post.slug}`)
      .then(() => {
        posthog.capture('blog_post_link_copied', { post_slug: post.slug });
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch((error) => {
        posthog.logger.warn('blog post link copy failed', { post_slug: post.slug, error_name: error?.name });
      });
  };

  return (
    <div className="retro-blog" style={retro.page}>
      <style>{`.retro-blog a { color: #0000ee; } .retro-blog a:visited { color: #551a8b; }`}</style>
      <div style={retro.column}>
        <div style={retro.banner} />
        <div style={{ ...retro.nav, display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={retro.navLink}>&lt;&lt; Back to all entries</button>
          <button onClick={copyLink} style={retro.navLink}>{copied ? 'Link copied!' : 'Copy link'}</button>
        </div>
        <div style={retro.body}>
          <div style={retro.date}>{post.date}</div>
          <h1 style={retro.title}>{post.title}</h1>
          {post.body.map((para, i) => (
            <p key={i} style={{ margin: '0 0 14px 0' }}>{para}</p>
          ))}
        </div>
        <div style={retro.footer}>
          posted by <b>Sahil</b> on {post.date} &nbsp;|&nbsp;{' '}
          <button onClick={onBack} style={retro.navLink}>more entries</button>
        </div>
      </div>
    </div>
  );
}

function EntryRow({ post, onOpen }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onOpen}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        width: '100%',
        padding: '10px 12px',
        textAlign: 'left',
        font: 'inherit',
        color: 'var(--text-main)',
        backgroundColor: hover ? 'var(--pastel-purple)' : 'var(--window-bg)',
        border: '2px solid var(--window-border)',
        boxShadow: hover ? 'inset 2px 2px 0px rgba(0,0,0,0.15)' : '2px 2px 0px rgba(0,0,0,0.2)',
        cursor: 'pointer'
      }}
    >
      <FileText size={28} style={{ flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.15em' }}>{post.title}</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85em' }}>{post.slug}.txt</div>
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.9em', flexShrink: 0 }}>{post.date}</div>
    </button>
  );
}

// Each post lives at /blog/<slug>, so it can be shared as a link.
function slugFromUrl() {
  const m = window.location.pathname.match(/^\/blog\/([^/]+)\/?$/);
  return m ? decodeURIComponent(m[1]) : null;
}

export default function BlogContent() {
  const [slug, setSlug] = useState(slugFromUrl);
  const post = posts.find(p => p.slug === slug);

  // Browser back/forward between the list and a post.
  useEffect(() => {
    const onPop = () => setSlug(slugFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (!post) return;
    const previous = document.title;
    document.title = `${post.title} | Sahil Thakare`;
    return () => { document.title = previous; };
  }, [post]);

  const openPost = (s) => {
    posthog.capture('blog_post_opened', { post_slug: s });
    window.history.pushState(null, '', `/blog/${s}`);
    setSlug(s);
  };
  const backToList = () => {
    window.history.pushState(null, '', '/#blog');
    setSlug(null);
  };

  if (post) {
    return <RetroPost post={post} onBack={backToList} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '720px' }}>
      {posts.map(p => (
        <EntryRow key={p.slug} post={p} onOpen={() => openPost(p.slug)} />
      ))}
    </div>
  );
}
