/* The blog: planning guides, written from the shoots in the journal.
 *
 * This file is plain data (no JSX, no imports) on purpose: the pages render it
 * in the browser and scripts/prerender-blog.mjs renders the same blocks to
 * static HTML at build time, so the two can never drift.
 *
 * Block types
 *   { type: 'p', text: [...] }        a paragraph; items are strings or
 *                                     { text, to } for a link inside the site
 *   { type: 'h2', id, text }          a numbered section heading
 *                                     (plain: true leaves the number off)
 *   { type: 'photos', items: [...] }  one photograph, or two side by side
 *   { type: 'facts', rows: [[k, v]] } the "good to know" table under a section
 *
 * Photo names follow the rest of the site: a bare name is a Cloudinary id,
 * a path starting with / is a local file in public/photos.
 *
 * TODO(client): the practical details in post 1 (timings, what is open when,
 * what needs permission) were drafted from general knowledge of the city and
 * the journal notes. Read them once against your own experience before the
 * post is shared widely. */

export const POSTS = [
  {
    slug: 'pre-wedding-shoot-locations-kolkata',
    title: 'The best pre-wedding shoot locations in Kolkata',
    kicker: 'Pre-wedding guide',
    description:
      'Seven places in Kolkata we keep going back to for pre-wedding shoots, with the best time to go, what to expect there and photographs from each one.',
    excerpt:
      'The river, the Maidan, College Street, the old lanes of the north and a rajbari or two. Seven places we go back to, and what we have learned at each.',
    date: '2026-12-02',
    readMins: 5,
    cover: {
      name: '/photos/yujanti-subham-04.jpg',
      alt: 'A couple standing close on the riverbank with the Howrah Bridge behind them in the morning haze',
      ratio: 1.451,
    },
    blocks: [
      {
        type: 'p',
        text: [
          'Most couples who write to us about a pre-wedding ask the same first question: where should we shoot? In Kolkata there are a lot of good answers. These are the seven places we go back to most, with photographs we made at each one, the time of day that works and the things we wish every couple knew before they arrive.',
        ],
      },

      { type: 'h2', id: 'hooghly-ghats', text: 'The Hooghly ghats, from Princep Ghat to the Howrah Bridge' },
      {
        type: 'p',
        text: [
          'If you want one photograph that says Kolkata, it is probably here. Princep Ghat has the white pillars with the second Hooghly bridge rising behind them. Further north, the ghats near the flower market look straight at the Howrah Bridge.',
        ],
      },
      {
        type: 'p',
        text: [
          'We photographed ',
          { text: 'Yujanti and Shubham', to: '/stories/yujanti-subham' },
          ' by the river in the first hour of light, and the photograph at the top of this page is from that morning. In winter the water holds a haze until about eight, and it softens the bridge and everything behind it. By ten the light is hard and the ghats are busy.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: 'p12',
            alt: 'A couple sitting on a ghat with their backs to the camera, watching a ferry cross the Hooghly',
            ratio: 1.5,
            title: 'On the Ghat',
            place: 'Hooghly',
            year: '2025',
          },
          {
            name: 'p06',
            alt: 'A woman in a red saree spinning on the riverbank with sunflowers in her hand and the Howrah Bridge behind',
            ratio: 0.896,
            title: 'A Red Saree, Spun',
            place: 'The Hooghly, by the Howrah',
            year: '2024',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'Sunrise to about 8 am, or the last hour before sunset.'],
          ['What to wear', 'One strong colour. Red looks beautiful against the grey of the river.'],
          ['Good to know', 'Shooting on the Howrah Bridge itself is restricted, so we frame it from the ghats and the riverbank.'],
        ],
      },

      { type: 'h2', id: 'maidan-victoria', text: 'The Maidan and Victoria Memorial' },
      {
        type: 'p',
        text: [
          'The Maidan is the biggest open ground in the city, and from its southern side the Victoria Memorial sits in the distance behind the trees. It gives you room. Nobody hurries you along, and there is always an old tree to sit under.',
        ],
      },
      {
        type: 'p',
        text: [
          { text: 'Avi and Rimpa', to: '/stories/avi-rimpa' },
          ' started their afternoon here, under a big tree with the Memorial fading into the haze, and finished with Rimpa’s bridal portraits on the grass in a white and red saree.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: '/photos/avirimpa-01.jpg',
            alt: 'A couple sitting on the grass under a large tree on the Maidan, with the Victoria Memorial faint in the distance',
            ratio: 1.5,
            title: 'Avi & Rimpa',
            place: 'The Maidan, Kolkata',
            year: '2025',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'The last two hours before sunset.'],
          ['What to wear', 'It suits both a casual look and a saree, so bring a change.'],
          ['Good to know', 'The Memorial’s own gardens have a ticket and their own rules for cameras. We check before planning anything inside the gates.'],
        ],
      },

      { type: 'h2', id: 'college-street', text: 'College Street' },
      {
        type: 'p',
        text: [
          'Boi Para, the book neighbourhood. Stalls stacked to the roof with second-hand books, painted shutters, hand-pulled carts and the Coffee House up a flight of stairs. It suits couples who want their photographs to look like their own city.',
        ],
      },
      {
        type: 'p',
        text: [
          'For ',
          { text: 'Sudipta and Shaheli', to: '/stories/sudipta-shaheli' },
          ' we brought a yellow Ambassador here and photographed them through its window, with the street behind.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: 'p17',
            alt: 'A couple sitting against a blue shutter beside a tall stack of second-hand books on College Street',
            ratio: 1.5,
            title: 'Among the Books',
            place: 'College Street',
            year: '2024',
          },
          {
            name: '/photos/sudipta-shaheli-01.jpg',
            alt: 'A couple seen through the window of a yellow Ambassador taxi, foreheads together',
            ratio: 1.5,
            title: 'Sudipta & Shaheli',
            place: 'College Street, Kolkata',
            year: '2024',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'A weekday morning, while the stalls are opening.'],
          ['What to wear', 'Keep it simple. The background is already busy.'],
          ['Good to know', 'Most of the book market is shut on Sundays. The street is empty then, which is easier to work in, but the books are not out.'],
        ],
      },

      { type: 'h2', id: 'north-kolkata', text: 'North Kolkata lanes and Kumartuli' },
      {
        type: 'p',
        text: [
          'North Kolkata is where the old houses are: green wooden shutters, red cement floors, iron balconies. You do not need a famous address. A quiet lane in Bowbazar or Shobhabazar with good shade is enough.',
        ],
      },
      {
        type: 'p',
        text: [
          'Kumartuli, the potters’ quarter, is a short drive from there. The lanes are lined with clay idols at every stage of making, and some of the house fronts are painted with murals.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: 'p20',
            alt: 'A couple in white holding hands in front of a yellow wall with tall green shutters',
            ratio: 0.667,
            title: 'Green Shutters',
            place: 'Bowbazar Lane',
            year: '2024',
          },
          {
            name: 'p04',
            alt: 'A couple in pink sitting on the steps of a house painted with folk murals in Kumartuli',
            ratio: 0.672,
            title: 'Painted Walls',
            place: 'Kumartuli, Kolkata',
            year: '2024',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'Early morning, before the lanes fill with traffic.'],
          ['What to wear', 'White or a soft pastel stands out against the yellow and green walls.'],
          ['Good to know', 'Kumartuli is a workplace, and it gets very busy in the weeks before Durga Puja. We always ask before shooting near someone’s studio.'],
        ],
      },

      { type: 'h2', id: 'rajbari', text: 'A rajbari' },
      {
        type: 'p',
        text: [
          'A rajbari is an old landlord’s mansion: a courtyard, rows of arches and a hall for the family deity. Several in and around Kolkata open their doors for shoots, and a few now run as heritage hotels.',
        ],
      },
      {
        type: 'p',
        text: [
          { text: 'Soumaydip and Arina', to: '/stories/soumaydip-arina' },
          ' had a whole house to themselves for an afternoon in Chandannagar, up the river from the city. We asked them to dance in the courtyard, and the spin below was a single take.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: '/photos/soumaydip-arina-03.jpg',
            alt: 'A couple spinning hand in hand in the courtyard of an old rajbari with carved arches',
            ratio: 1.5,
            title: 'Soumaydip & Arina',
            place: 'A heritage rajbari, Bengal',
            year: '2025',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'Afternoon, when the light comes into the courtyard at an angle.'],
          ['What to wear', 'A silk saree and a kurta sit well with the setting.'],
          ['Good to know', 'These are private homes. They need to be booked ahead with the family or the caretaker, and most charge a fee.'],
        ],
      },

      { type: 'h2', id: 'ferry', text: 'A ferry across the Hooghly' },
      {
        type: 'p',
        text: [
          'The cross-river ferries cost very little and are one of the best places in the city to shoot. You get open water, the skyline behind you and a breeze that moves a saree for you.',
        ],
      },
      {
        type: 'p',
        text: [
          'We often end a river shoot on one. On other days we sit the couple on the ghat steps and wait for a ferry to pass behind them.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: '/photos/sudipta-shaheli-05.jpg',
            alt: 'A couple face to face by the river in black and white, with a ferry passing behind them',
            ratio: 1.5,
            title: 'Sudipta & Shaheli',
            place: 'The Hooghly, Kolkata',
            year: '2024',
          },
          {
            name: '/photos/avirimpa-05.jpg',
            alt: 'A couple resting against each other on the worn steps of a ghat',
            ratio: 1.5,
            title: 'Avi & Rimpa',
            place: 'The old ghats, Kolkata',
            year: '2025',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'Early morning or the last light of the day.'],
          ['What to wear', 'Something that moves in the wind.'],
          ['Good to know', 'Ferries are public transport, so there will be other passengers. We keep the equipment small and work quickly.'],
        ],
      },

      { type: 'h2', id: 'rabindra-sarobar', text: 'Rabindra Sarobar' },
      {
        type: 'p',
        text: [
          'The lake in South Kolkata. It is quieter than the river and lined with old trees, and the water stays still in the morning. If both families live in the south, it also saves a long drive across the city.',
        ],
      },
      {
        type: 'photos',
        items: [
          {
            name: 'p03',
            alt: 'A couple in pink sitting at the edge of Rabindra Sarobar lake with trees reflected in the water',
            ratio: 0.667,
            title: 'Beside the Lake',
            place: 'Rabindra Sarobar',
            year: '2024',
          },
        ],
      },
      {
        type: 'facts',
        rows: [
          ['Best time', 'Just after sunrise.'],
          ['What to wear', 'Light colours. The background is all green and water.'],
          ['Good to know', 'Mornings belong to walkers and rowers. Weekdays are calmer than weekends.'],
        ],
      },

      { type: 'h2', id: 'planning', text: 'How to plan the day', plain: true },
      {
        type: 'p',
        text: [
          'Two locations fit comfortably in half a day. A full day can take three or four, with an outfit change in between. Sudipta and Shaheli did a graffiti wall, College Street, the ferry and a rajbari after dark in one day.',
        ],
      },
      {
        type: 'p',
        text: [
          'The best months are November to February. The air is cool, the haze is soft and nobody is uncomfortable in a heavy outfit. The monsoon can be beautiful too, if you do not mind a little rain.',
        ],
      },
      {
        type: 'p',
        text: [
          'Start early. Almost every place on this list is at its best in the first hour after sunrise, and the city is still quiet then.',
        ],
      },
      {
        type: 'p',
        text: [
          'Rules change, and some places need a phone call or a fee in advance, so we check each one while we plan the route with you.',
        ],
      },
      {
        type: 'p',
        text: [
          'If you are planning a pre-wedding in Kolkata and are not sure where to begin, write to us with your dates and a few photographs you like. We will suggest a route that fits them.',
        ],
      },
    ],
  },
];

export const postBySlug = (slug) => POSTS.find((p) => p.slug === slug) || null;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** '2026-12-02' → '2 December 2026' (no Date object, so no timezone drift). */
export function formatDate(iso) {
  const [y, mo, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[mo - 1]} ${y}`;
}

/** Every photograph in a post, in reading order, shaped for the lightbox. */
export function postPhotos(post) {
  return post.blocks
    .filter((b) => b.type === 'photos')
    .flatMap((b) => b.items)
    .map((p) => ({ name: p.name, title: p.title, place: p.place, year: p.year }));
}
