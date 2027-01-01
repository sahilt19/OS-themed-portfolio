import React, { useEffect, useState } from 'react';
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
      <a href="https://saath.tech/" target="_blank" rel="noopener noreferrer">saath.tech</a>{' '}
      More to follow.
    </>
  ],
  'even-if-it-wont-work-try-anyway': [
    <>
      I watched this chess documentary <a href="https://www.youtube.com/show/VLPLYEDOYu2XrNo?sbp=KgtEcTdReklLd0poTUAB" target="_blank" rel="noopener noreferrer">“Candidates”</a> , and Pragg’s coach's words stayed with me. Talking about Pragg’s mature outlook as a sportsman on winning and losing, he says one should not look at Winning and losing as good or bad. They’re like vanilla and chocolate. Just 2 different flavors of experience, and one has an opportunity to learn from both.
    </>,
    <>
      <a href="https://ratings.fide.com/profile/25059530" target="_blank" rel="noopener noreferrer">Rameshbabu Praggnandhaa's</a> FIDE rating is 2751, a World rank 10, and a National rank 1. He is 21 y/o. His coach might have a point.
    </>,
    <>
      While I was looking back at this year, I thought of the countless times I spent long hours micro - analysing the losses when things didn’t go my way, when I should have instead never called them “losses” in the first place, but rather jotted down what didn’t work, then moved on from them.
    </>,
    <>
      2026 was a year of opportunities for me. I recognised errors from the past, built new relationships, worked on new projects, competed with smart folks, and got to work with cool people.
      I also lost some of those relationships, had ideas that went unrecognised, realised how far I still am from what I thought was possible, and made variations of my past errors.I grew a lot, and I’m more technically, logically, and emotionally equipped now than I was a year ago, but it came at a cost of putting myself through hell, and I could’ve chosen a better path.A path where I took these experiences as just that…experiences. Instead of projecting them as results of my inabilities.Things just happen, and you learn to tweak some parameters and try again!
    </>,
    <>
      Something I’m proud of is the number of people I met that I hold in high regard. People who think on a wavelength more mature than mine, yet are incredibly humble and willing to help. A little side note for me here is to be this person for someone else whenever I can.
    </>,
    <>
      I graduate in four months. I turn 23 in three. I am no longer going to be the youngest kid in the room. There’s a weird feeling of nervous excitement. It’s weird because it kinda scares me more than it excites me. It’s weird because I don’t see myself there yet. Weird because I only just learned there's a word for being in this in-between: <a href="https://en.wikipedia.org/wiki/Liminality" target="_blank" rel="noopener noreferrer">liminality</a>. All my friends and classmates are going to change in some way or other: some are going to go work for the biggest companies, some are going to work for the newest most exciting startups, some are going to tackle the most challenging problems in science or politics, some will focus on raising a family, someone will open the most creative cat cafe, and some are going to continue figuring it out. All of that is okay and normal, and for a lot of them things won’t go the way they’ve planned, as I sure as hell know mine won’t. But that’s the way we’ve designed this world for ourselves, and it’s going to force you to change. In one way or another, we learn to grow.
    </>,
    <>
      Poke life and see what pops out the other side. Flirt with it. Even if it won’t work out, try anyway, for trying is all we have.
    </>,
    <>
      A few updates:
    </>,
    <>
      <a href="https://saath.tech/" target="_blank" rel="noopener noreferrer">Saath</a> won UC’s Startup weekend this fall.I’m not sure if we end making commercial value out of it, but at the very least I want to make it a fully operational device for myself and for people around me.Planning to add some insight into what I learn along the way in the next one.
    </>,
    <>
      <a href="https://street-smart.org/" target="_blank" rel="noopener noreferrer">StreetSmart</a>’s first pilot with the city is scheduled for next week, and we’re hard at work to produce the best product possible.We’re looking to talk to people who can help us navigate this space, so please reach out!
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
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); })
      .catch(() => { });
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
