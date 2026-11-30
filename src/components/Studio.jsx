import { useRef } from 'react';
import { m, useScroll } from 'motion/react';
import Develop from './Develop';
import SplitWords from './SplitWords';
import Reveal from './Reveal';
import { useRange } from '../utils/motion';

/* Our story: the founder's letter, beside his portrait. On wide screens the
 * portrait holds its place while the letter scrolls past it. */
export default function Studio() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useRange(scrollYProgress, [0, 1], ['4%', '-4%']);

  return (
    <section id="about" className="studio section" data-tone="garnet" ref={ref} aria-labelledby="studio-title">
      <div className="wrap studio__grid">
        <figure className="studio__media">
          <m.div className="studio__big" style={{ y }}>
            <Develop
              className="studio__photo"
              name="/photos/arnab-founder.jpg"
              alt="Arnab, founder of Forever Knots, seated in a cane chair beneath a glowing wall clock"
              sizes="(max-width: 900px) 92vw, 40vw"
              fill
              ar="5:7"
            />
          </m.div>
          <figcaption className="label studio__cap">Arnab, founder and creative director</figcaption>
        </figure>

        <div className="studio__body">
          <p className="label studio__eyebrow">Our story</p>
          <SplitWords as="h2" id="studio-title" className="display studio__title">
            Every beautiful journey begins with a story.
          </SplitWords>
          <Reveal className="studio__copy" delay={0.1}>
            <p className="studio__lede">
              Hello, I'm Arnab, the founder and creative mind behind Forever Knots.
            </p>
            <p>
              Our journey began in 2020, during one of the most uncertain times
              in the world. While everything came to a standstill, I found my
              beginning in intimate weddings: small celebrations, close families
              and two hearts starting a forever together.
            </p>
            <p>
              What started as a passion for photography gradually became a
              profession. After gaining experience as a freelancer and completing
              professional training in photography and cinematography in Kolkata,
              I continued capturing weddings and refining my craft.
            </p>
            <p>
              With just two wedding assignments, the foundation of Forever Knots
              was laid. Through dedication, creativity and the trust of our
              clients, that small beginning grew into a team with one shared
              vision: to tell stories through timeless photographs and cinematic
              films.
            </p>
            <p>
              Today, every celebration we capture carries the same passion that
              started this journey.
            </p>
            <p className="studio__pull">
              We don't just capture weddings; we preserve emotions, traditions
              and memories that last a lifetime.
            </p>
            <p>Now, let us make your story a part of ours.</p>
            <p className="studio__motto display it">Forever Knots: Emotions. Unscripted.</p>
            <p className="studio__sign">
              <span className="label">With love,</span>
              <span className="studio__sig display it">Arnab</span>
              <span className="label">Founder &amp; Creative Director</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
