import { m } from 'motion/react';
import { POSTS, formatDate } from '../blog/posts';
import Develop from '../components/Develop';
import Reveal from '../components/Reveal';
import SplitWords from '../components/SplitWords';
import { useGo } from '../components/Transition';
import { EXPO } from '../utils/motion';

/* The blog index: paper tone, newest first. Each entry is a real link (so it
 * can be opened in a new tab and crawled) that goes through the curtain. */
export default function BlogPage() {
  const go = useGo();
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

  const open = (e, slug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    go(`/blog/${slug}`);
  };

  return (
    <main className="blog" data-tone="pearl">
      <div className="wrap">
        <header className="blog__head">
          <SplitWords as="h1" className="display t-4xl" play delay={0.2} stagger={0.08}>
            The blog
          </SplitWords>
          <m.p
            className="lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EXPO, delay: 0.7 }}
          >
            Planning notes from the weddings and pre-weddings we photograph:
            where to shoot, how a day runs and what to ask before you book.
          </m.p>
        </header>

        <ul className="blog__list">
          {posts.map((post) => (
            <Reveal as="li" key={post.slug} className="blog__item">
              <a className="blog__card" href={`/blog/${post.slug}`} onClick={(e) => open(e, post.slug)} data-cursor="Read">
                <span className="blog__cover">
                  <Develop
                    name={post.cover.name}
                    alt={post.cover.alt}
                    sizes="(max-width: 900px) 100vw, 55vw"
                    widths={[540, 768, 1080, 1440]}
                    fill
                    ar="16:10"
                    amount={0.2}
                  />
                </span>
                <span className="blog__text">
                  <span className="caption">{post.kicker} · {formatDate(post.date)} · {post.readMins} min read</span>
                  <span className="blog__title display">{post.title}</span>
                  <span className="blog__excerpt">{post.excerpt}</span>
                  <span className="blog__more"><span className="tlink tlink--on">Read the guide</span></span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </main>
  );
}
