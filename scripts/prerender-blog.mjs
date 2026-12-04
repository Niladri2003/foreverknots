/* Runs after `vite build`. Writes a static HTML file for the blog index and
 * for every post, so a crawler or a link preview that does not run JavaScript
 * still gets the right title, description, share image and the full text.
 *
 * Each file is a copy of dist/index.html with the <head> tags swapped and the
 * article placed inside #root. The app boots with createRoot (not hydrate), so
 * React simply replaces that markup with the live page when it loads.
 *
 * Netlify serves /blog from dist/blog.html and /blog/<slug> from
 * dist/blog/<slug>.html before the SPA fallback in public/_redirects applies. */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { POSTS, formatDate } from '../src/blog/posts.js';
import { INFO } from '../src/data.js';
import { cld } from '../src/utils/cloudinary.js';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const SHARE_CARD = `${INFO.site}/og-image.jpg`;

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const src = (name, w) => cld(name, { w, q: 'auto:good' });
const absolute = (name) => (name.startsWith('/') ? INFO.site + name : cld(name, { w: 1200 }));

function withHead(html, { title, description, url, image }) {
  const set = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`prerender: no match for ${pattern}`);
    html = html.replace(pattern, value);
  };
  set(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  set(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  set(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`);
  set(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`);
  set(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  set(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  set(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(image)}$2`);
  set(/(<meta property="og:image:secure_url" content=")[^"]*(")/, `$1${esc(image)}$2`);
  set(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  set(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  set(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${esc(image)}$2`);
  // The share card's own size, type and alt text only describe og-image.jpg.
  if (image !== SHARE_CARD) {
    html = html.replace(/\s*<meta property="og:image:(type|width|height|alt)" content="[^"]*" \/>/g, '');
  }
  return html;
}

const withBody = (html, body) => {
  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) throw new Error('prerender: #root not found in dist/index.html');
  return html.replace(marker, `<div id="root">${body}</div>`);
};

const meta = (post) => `${esc(post.kicker)} · ${formatDate(post.date)} · ${post.readMins} min read`;

function indexBody() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const items = posts.map((post) => `
      <li class="blog__item">
        <a class="blog__card" href="/blog/${post.slug}">
          <span class="blog__cover"><img src="${esc(src(post.cover.name, 1080))}" alt="${esc(post.cover.alt)}" loading="lazy" /></span>
          <span class="blog__text">
            <span class="caption">${meta(post)}</span>
            <span class="blog__title display">${esc(post.title)}</span>
            <span class="blog__excerpt">${esc(post.excerpt)}</span>
          </span>
        </a>
      </li>`).join('');
  return `<main class="blog"><div class="wrap">
    <header class="blog__head"><h1 class="display t-4xl">The blog</h1></header>
    <ul class="blog__list">${items}
    </ul>
  </div></main>`;
}

function postBody(post) {
  let n = 0;
  const blocks = post.blocks.map((b) => {
    if (b.type === 'h2') {
      if (b.plain) return `<h2 class="post__h2 post__h2--plain" id="${esc(b.id)}"><span>${esc(b.text)}</span></h2>`;
      n += 1;
      return `<h2 class="post__h2" id="${esc(b.id)}"><span class="post__n" aria-hidden="true">${String(n).padStart(2, '0')}</span><span>${esc(b.text)}</span></h2>`;
    }
    if (b.type === 'p') {
      const text = b.text
        .map((part) => (typeof part === 'string' ? esc(part) : `<a class="post__link" href="${esc(part.to)}">${esc(part.text)}</a>`))
        .join('');
      return `<p class="post__p">${text}</p>`;
    }
    if (b.type === 'photos') {
      const figures = b.items.map((p) => `<figure class="post__figure" style="--r:${p.ratio}">
          <span class="post__frame" style="aspect-ratio:${p.ratio}"><img src="${esc(src(p.name, 1080))}" alt="${esc(p.alt)}" loading="lazy" /></span>
          <figcaption><span class="post__cap display it">${esc(p.title)}</span><span class="label">${esc(p.place)}, ${esc(p.year)}</span></figcaption>
        </figure>`).join('');
      return `<div class="post__photos${b.items.length > 1 ? ' post__photos--pair' : ''}">${figures}</div>`;
    }
    if (b.type === 'facts') {
      const rows = b.rows.map(([k, v]) => `<div><dt class="label">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
      return `<div class="post__facts"><dl>${rows}</dl></div>`;
    }
    return '';
  }).join('\n      ');

  return `<main class="post"><article>
    <header class="post__head wrap">
      <p class="caption"><a href="/blog">The blog</a> · ${meta(post)}</p>
      <h1 class="post__title display">${esc(post.title)}</h1>
      <p class="post__standfirst">${esc(post.excerpt)}</p>
    </header>
    <div class="wrap"><div class="post__cover"><img src="${esc(src(post.cover.name, 1440))}" alt="${esc(post.cover.alt)}" /></div></div>
    <div class="post__body wrap">
      ${blocks}
      <div class="post__end"><p class="post__end-line display">Planning a pre-wedding or a wedding? Tell us your dates.</p><a class="btn btn--solid" href="/#contact">Write to us</a></div>
    </div>
  </article></main>`;
}

const template = await readFile(join(DIST, 'index.html'), 'utf8');

const pages = [
  {
    file: 'blog.html',
    head: {
      title: 'The Blog · foreverknots · Wedding Photography across India',
      description:
        'Planning guides from the foreverknots studio: pre-wedding locations in Kolkata, how a wedding day runs and what to ask before you book a photographer.',
      url: `${INFO.site}/blog`,
      image: SHARE_CARD,
    },
    body: indexBody(),
  },
  ...POSTS.map((post) => ({
    file: join('blog', `${post.slug}.html`),
    head: {
      title: `${post.title} · foreverknots`,
      description: post.description,
      url: `${INFO.site}/blog/${post.slug}`,
      image: absolute(post.cover.name),
    },
    body: postBody(post),
  })),
];

for (const page of pages) {
  const out = join(DIST, page.file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, withBody(withHead(template, page.head), page.body));
  console.log(`prerendered ${page.file}`);
}
