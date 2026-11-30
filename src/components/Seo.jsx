import { useEffect } from 'react';
import { useLocation, useMatch } from 'react-router-dom';
import { INFO, FAQS, STORIES } from '../data';
import { cld } from '../utils/cloudinary';

/* JSON-LD structured data (generated from data.js so it never drifts from the visible
 * content) plus per-route <head> management. The SPA otherwise ships one static title /
 * description / canonical for every URL, which would make /gallery and /stories/:id read
 * as duplicates of the homepage. Googlebot renders JS, so updating the head per route
 * lets each page index distinctly. (Non-JS social scrapers still read the static tags in
 * index.html; full per-route social cards would need prerendering/SSR.) */

const LOGO_URL = 'https://res.cloudinary.com/dvbnkndyc/image/upload/f_auto,q_auto/foreverknots/logo.png';
const HOME_DESC =
  'Forever Knots (foreverknots) — cinematic wedding photography for Indian weddings, based in Kolkata and travelling across India. Documentary, unhurried, printed on paper. Tying knots since 2020.';

// Cloudinary rejects "1.91:1" (a ratio's terms must be integers), which made every
// share image a 400; "1.91" is the decimal form it accepts. Local /photos files are
// passed through, so they need the site origin to be a usable absolute URL.
const SHARE_CARD = 'https://foreverknots.studio/og-image.jpg';
const ogImage = (name) =>
  name.startsWith('/') ? INFO.site + name : cld(name, { w: 1200, fill: true, ar: '1.91' });

const business = {
  '@context': 'https://schema.org',
  '@type': 'Photographer',
  name: INFO.brand,
  alternateName: 'Forever Knots',
  description:
    'Cinematic wedding photography studio based in Kolkata, photographing weddings across India. Pre-weddings, wedding days, candid rituals and heirloom albums. Tying knots since 2020.',
  url: INFO.site,
  email: INFO.email,
  telephone: `+${INFO.phone.replace(/\D/g, '')}`,
  image: cld('hero-couple', { w: 1200 }),
  logo: LOGO_URL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    addressCountry: 'IN',
  },
  areaServed: INFO.serves.map((city) => ({ '@type': 'City', name: city })),
  sameAs: [INFO.instagram, INFO.facebook],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '11:00',
    closes: '19:00',
  },
  priceRange: '₹₹',
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: INFO.brand,
  alternateName: 'Forever Knots',
  url: INFO.site,
};

const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

function metaFor(pathname, storyId) {
  const story = storyId ? STORIES.find((s) => s.id === storyId) : null;
  if (story) {
    return {
      title: `${story.couple} · ${story.type}, ${story.place} · foreverknots`,
      description: story.excerpt,
      path: `/stories/${story.id}`,
      image: ogImage(story.cover),
    };
  }
  if (pathname.startsWith('/gallery')) {
    return {
      title: 'The Gallery · foreverknots · Wedding Photography across India',
      description:
        'The full foreverknots archive: pre-weddings, weddings, candid rituals, portraits and details, from Kolkata to Kashmir.',
      path: '/gallery',
      image: SHARE_CARD,
    };
  }
  if (pathname.startsWith('/review')) {
    return {
      title: 'Review us on Google · foreverknots',
      description:
        'Did we photograph your wedding? A few words on Google help the next couple find us. It takes a minute.',
      path: '/review',
      image: SHARE_CARD,
    };
  }
  if (pathname.startsWith('/privacy')) {
    return {
      title: 'Privacy Policy · foreverknots',
      description:
        'How foreverknots collects, uses and protects the information you share through this site.',
      path: '/privacy',
      image: SHARE_CARD,
    };
  }
  return {
    title: 'foreverknots · Wedding Photography across India',
    description: HOME_DESC,
    path: '/',
    image: SHARE_CARD,
  };
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo() {
  const location = useLocation();
  const storyMatch = useMatch('/stories/:id');
  const storyId = storyMatch?.params.id;

  useEffect(() => {
    const { title, description, path, image } = metaFor(location.pathname, storyId);
    const url = INFO.site + path;
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertCanonical(url);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
  }, [location.pathname, storyId]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  );
}
