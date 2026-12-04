import { useMemo } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { m } from 'motion/react';
import { INFO } from '../data';
import { POSTS, postBySlug, postPhotos, formatDate } from '../blog/posts';
import Develop from '../components/Develop';
import Reveal from '../components/Reveal';
import SplitWords from '../components/SplitWords';
import { useGo } from '../components/Transition';
import { cld } from '../utils/cloudinary';
import { EXPO } from '../utils/motion';

const absolute = (name) => (name.startsWith('/') ? INFO.site + name : cld(name, { w: 1200 }));

/* One post, set like a page of the journal: a title and standfirst, the cover,
 * then a single reading column that the photographs step out of. Photographs
 * open in the same lightbox as the rest of the site. */
export default function BlogPostPage({ openLightbox }) {
  const { slug } = useParams();
  const post = postBySlug(slug);
  const go = useGo();
  const photos = useMemo(() => (post ? postPhotos(post) : []), [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const follow = (e, to, state) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    go(to, state);
  };

  const view = (name) => openLightbox(photos, photos.findIndex((p) => p.name === name));

  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  let section = 0;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    image: {
      '@type': 'ImageObject',
      url: absolute(post.cover.name),
      creator: { '@type': 'Organization', name: 'Forever Knots' },
      creditText: 'Forever Knots',
      copyrightNotice: '© Forever Knots',
      acquireLicensePage: `${INFO.site}/#contact`,
    },
    mainEntityOfPage: `${INFO.site}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: 'Forever Knots', url: INFO.site },
    publisher: { '@type': 'Organization', name: 'Forever Knots', url: INFO.site },
  };

  return (
    <main className="post" data-tone="pearl">
      <article>
        <header className="post__head wrap">
          <m.p
            className="caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <a className="tlink" href="/blog" onClick={(e) => follow(e, '/blog')}>The blog</a>
            {' '}· {post.kicker} · {formatDate(post.date)} · {post.readMins} min read
          </m.p>
          <SplitWords as="h1" className="post__title display" play delay={0.25} stagger={0.05}>
            {post.title}
          </SplitWords>
          <m.p
            className="post__standfirst"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EXPO, delay: 0.7 }}
          >
            {post.excerpt}
          </m.p>
        </header>

        <div className="wrap">
          <div className="post__cover">
            <Develop
              name={post.cover.name}
              alt={post.cover.alt}
              sizes="100vw"
              widths={[768, 1080, 1440, 1920, 2048]}
              fill
              ar="16:9"
              amount={0.1}
            />
          </div>
        </div>

        <div className="post__body wrap">
          {post.blocks.map((block, i) => {
            if (block.type === 'h2') {
              if (!block.plain) section += 1;
              return (
                <Reveal as="h2" key={i} id={block.id} className={`post__h2 ${block.plain ? 'post__h2--plain' : ''}`}>
                  {!block.plain && <span className="post__n" aria-hidden="true">{String(section).padStart(2, '0')}</span>}
                  <span>{block.text}</span>
                </Reveal>
              );
            }
            if (block.type === 'p') {
              return (
                <Reveal as="p" key={i} className="post__p">
                  {block.text.map((part, j) =>
                    typeof part === 'string' ? part : (
                      <a key={j} className="post__link" href={part.to} onClick={(e) => follow(e, part.to)}>{part.text}</a>
                    ),
                  )}
                </Reveal>
              );
            }
            if (block.type === 'photos') {
              return (
                <div key={i} className={`post__photos ${block.items.length > 1 ? 'post__photos--pair' : ''}`}>
                  {block.items.map((p, j) => (
                    <figure key={p.name} className="post__figure" style={{ '--r': p.ratio }}>
                      <button
                        className="post__frame"
                        style={{ aspectRatio: String(p.ratio) }}
                        onClick={() => view(p.name)}
                        data-cursor="View"
                        aria-label={`Open ${p.title}`}
                      >
                        <Develop
                          name={p.name}
                          alt={p.alt}
                          sizes={block.items.length > 1 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 80vw'}
                          q="auto:good"
                          widths={[480, 768, 1080, 1440]}
                          delay={j * 0.12}
                          amount={0.15}
                        />
                      </button>
                      <figcaption>
                        <span className="post__cap display it">{p.title}</span>
                        <span className="label">{p.place}, {p.year}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              );
            }
            if (block.type === 'facts') {
              return (
                <Reveal key={i} className="post__facts">
                  <dl>
                    {block.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt className="label">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              );
            }
            return null;
          })}

          <Reveal className="post__end">
            <p className="post__end-line display">Planning a pre-wedding or a wedding? Tell us your dates.</p>
            <div className="post__end-actions">
              <a className="btn btn--solid" href="/#contact" onClick={(e) => follow(e, '/', { section: 'contact' })}>
                <span className="roll"><span>Write to us</span><span aria-hidden="true">Write to us</span></span>
              </a>
              <a className="tlink tlink--on" href="/blog" onClick={(e) => follow(e, '/blog')}>Back to the blog</a>
            </div>
          </Reveal>

          {others.length > 0 && (
            <Reveal className="post__others">
              <p className="label">Keep reading</p>
              <ul>
                {others.map((o) => (
                  <li key={o.slug}>
                    <a className="post__other display" href={`/blog/${o.slug}`} onClick={(e) => follow(e, `/blog/${o.slug}`)}>
                      {o.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
