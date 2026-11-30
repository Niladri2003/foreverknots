import { useEffect, useState } from 'react';
import { INFO } from '../data';
import Reveal from '../components/Reveal';
import SplitWords from '../components/SplitWords';
import { waLink } from '../utils/whatsapp';
import { cld, srcSet } from '../utils/cloudinary';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/* /review: the short link we send couples with their photographs
 * (foreverknots.studio/review). Google only accepts reviews written on Google
 * by a signed-in account, so this page doesn't collect anything itself: it
 * thanks them, says what helps, and opens our Business Profile's review box. */

const STEPS = [
  ['Tap the stars', 'However many feel right.'],
  ['A few honest lines', 'A moment you remember, how the day felt, how we were to work with.'],
  ['A photograph, if you like', 'One frame from your gallery helps the next couple picture theirs.'],
];

const WA = "Hi foreverknots! We just received our photographs and wanted to say";

// Five couples from five different shoots, all portrait so they fill the 2:3
// mount without losing anyone to the crop. Like the hero, each one drifts
// slowly in and cross-fades to the next.
const FRAMES = [
  { id: '/photos/aman-bharti-01.jpg', alt: 'A couple cheek to cheek, eyes closed, in Colaba, Mumbai' },
  { id: 'p10', alt: 'A bride and groom forehead to forehead' },
  { id: 'p20', alt: 'A couple holding hands beside green shutters' },
  { id: 'p19', alt: 'A couple in white, sharing a kiss in dappled light' },
  { id: 'p02', alt: 'A couple close together by lamplight' },
];
const INTERVAL = 5600;

function Frames() {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const t = setTimeout(() => setIdx((i) => (i + 1) % FRAMES.length), INTERVAL);
    return () => clearTimeout(t);
  }, [idx, reduced]);

  return (
    <>
      <div className="review__mount">
        <div className="review__photo">
          {FRAMES.map((f, i) => (
            <img
              key={f.id}
              className={`review__slide ${i === idx ? 'is-on' : ''}`}
              src={cld(f.id, { w: 1080 })}
              srcSet={srcSet(f.id, [480, 768, 1080])}
              sizes="(max-width: 900px) 80vw, 34vw"
              alt={i === idx ? f.alt : ''}
              aria-hidden={i === idx ? undefined : 'true'}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchpriority={i === 0 ? 'high' : undefined}
              decoding="async"
            />
          ))}
        </div>
      </div>
      <ol className="review__ticks" aria-hidden="true">
        {FRAMES.map((f, i) => (
          <li key={f.id} className={i === idx ? 'is-on' : ''}>
            {i === idx && !reduced && <span style={{ animationDuration: `${INTERVAL}ms` }} />}
          </li>
        ))}
      </ol>
    </>
  );
}

export default function ReviewPage() {
  return (
    <main className="review" data-tone="garnet">
      <div className="review__inner wrap">
        <figure className="review__media">
          <Frames />
        </figure>

        <div className="review__body">
          <p className="label review__eyebrow">For our couples</p>
          <SplitWords as="h1" className="display review__title">
            Tell the next couple how it felt.
          </SplitWords>

          <Reveal delay={0.15}>
            <p className="review__lede">
              Most couples find us through someone who trusted us first. If we
              were part of your day, a few words on Google help the next couple
              decide, and they mean a great deal to us. It takes about a minute.
            </p>

            <ol className="review__steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}>
                  <span className="review__n display">{String(i + 1).padStart(2, '0')}</span>
                  <span className="review__step">
                    <strong>{t}</strong>
                    <span>{d}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="review__cta">
              <a
                className="btn btn--solid"
                href={INFO.googleReview}
                target="_blank"
                rel="noopener noreferrer"
              >
                Leave us a Google review
                <span aria-hidden="true">&#8599;</span>
              </a>
              <p className="review__note caption">
                Opens Google in a new tab. You may be asked to sign in to your
                Google account first.
              </p>
            </div>

            <p className="review__alt">
              Rather tell us first?{' '}
              <a className="tlink tlink--on" href={waLink(INFO.phone, WA)} target="_blank" rel="noopener noreferrer">
                Write to us on WhatsApp
              </a>
            </p>

            <p className="review__sign display">With love, Arnab &amp; the foreverknots team</p>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
