// Conversion events for GA4 (gtag, set up in index.html) and Microsoft Clarity.
// Both globals are stubs that queue until their scripts load, so calling
// track() early is safe; if a blocker removed them, track() is a no-op.

export function track(name, params = {}) {
  try {
    window.gtag?.('event', name, params);
    window.clarity?.('event', name);
  } catch {
    /* analytics must never break the site */
  }
}

// Where on the page a link was tapped: the nearest section id, else the path.
function placeOf(el) {
  const sec = el.closest('section[id], footer, nav, header, [data-track]');
  if (sec) return sec.dataset.track || sec.id || sec.tagName.toLowerCase();
  return window.location.pathname;
}

// One delegated listener catches every WhatsApp / phone / email link on the
// site, including ones added later, without touching each component.
export function initLinkTracking() {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const link_location = placeOf(a);
      if (href.startsWith('https://wa.me/')) track('whatsapp_click', { link_location });
      else if (href.startsWith('tel:')) track('phone_click', { link_location });
      else if (href.startsWith('mailto:')) track('email_click', { link_location });
    },
    { capture: true },
  );
}
