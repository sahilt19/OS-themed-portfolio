// Blog post details shared by the site and the build (vite.config.js).
// The build uses these to give every /blog/<slug> link its own share preview.
// Add new posts at the top. Post bodies live in src/components/content/BlogContent.jsx.
export const SITE_URL = 'https://sahilthakare.com';
export const SITE_TITLE = 'Sahil Thakare | Portfolio';
export const SITE_DESCRIPTION = 'Sahil Thakare: CS student at the University of Cincinnati who builds and ships products.';
export const SHARE_IMAGE = '/og-image.png';

export const postsMeta = [
  {
    slug: 'do-hard-things',
    title: 'Do hard things',
    date: '13th Nov, 2026',
    description: 'I’ve been reading The Facebook Effect by David Kirkpatrick, and I can’t help but be amazed by the grit these guys had.'
  },
  {
    slug: 'even-if-it-wont-work-try-anyway',
    title: 'Even if it won’t work, try anyway',
    date: '1st Jan, 2027',
    description: 'On trying, dealing with losing, and graduation'
  }
];