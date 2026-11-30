import type { Photo, PhotoCategory } from '../types';

/**
 * ─── STUDIO PHOTOS ────────────────────────────────────────────────────────
 * All images live in /public/photos/. To add more:
 *   1. Drop the file in public/photos/ (JPG/WebP, ~1600px long edge, < 400 KB)
 *   2. Add an entry below with a descriptive `alt` (Google Images reads it)
 * Categories with no photos are hidden from the gallery filters automatically.
 */

const p = (file: string) => `/photos/${file}.jpg`;

/** Kept for compatibility: local images are served as-is */
export const img = (src: string, _w = 1200) => src;
export const srcSet = (_src: string): string | undefined => undefined;

export const CATEGORIES: { id: PhotoCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'newborn', label: 'Newborn' },
  { id: 'milestone', label: 'Milestones & Themes' },
  { id: 'maternity', label: 'Maternity' },
  { id: 'family', label: 'Family & Portraits' },
];

export const PHOTOS: Photo[] = [
  { id: 'golden-carriage', src: p('newborn-golden-carriage'), alt: 'Newborn girl asleep in a golden carriage cradle with pink roses and pearls against an enchanted garden backdrop — newborn photoshoot in Theni', category: 'newborn', shape: 'landscape', caption: 'Once upon a dream' },
  { id: 'cake-smash-bath', src: p('cake-smash-milk-bath'), alt: 'Smiling baby in a clear milk bath tub surrounded by watermelon, oranges and grapes on a sunny yellow backdrop — fruit bath cake smash session', category: 'milestone', shape: 'portrait', caption: 'Fruit & milk bath' },
  { id: 'twins-daisies', src: p('newborn-twins-basket-daisies'), alt: 'Newborn twins swaddled in cream side by side in a woven basket with daisies, ferns and a white lantern', category: 'newborn', shape: 'landscape', caption: 'Double the love' },
  { id: 'maternity-saree', src: p('maternity-silk-saree'), alt: 'Expectant mother in a teal and gold Kanchipuram silk saree with jasmine and marigold strings — maternity photoshoot in Theni', category: 'maternity', shape: 'portrait', caption: 'Silk & glow' },
  { id: 'mermaid', src: p('baby-mermaid-shell'), alt: 'Laughing baby girl in a crochet mermaid outfit sitting in a giant seashell against an underwater backdrop', category: 'milestone', shape: 'square', caption: 'Little mermaid' },
  { id: 'krishna', src: p('baby-krishna-theme'), alt: 'Baby dressed as little Krishna with a peacock feather, holding a butter pot among brass urns and clay pots', category: 'milestone', shape: 'landscape', caption: 'Little Kanna' },
  { id: 'maternity-moon', src: p('maternity-silhouette-moon'), alt: 'Black and white silhouette of an expectant couple touching foreheads inside a glowing moon circle', category: 'maternity', shape: 'square', caption: 'Moonlit bump' },
  { id: 'lavender-barrel', src: p('baby-lavender-barrel'), alt: 'Smiling baby girl in a lavender wrap peeking out of a wooden barrel with purple ferns and flowers', category: 'milestone', shape: 'square', caption: 'Lavender days' },
  { id: 'lips-macro', src: p('newborn-lips-macro-bw'), alt: 'Black and white macro detail of a sleeping newborn’s lips and nose', category: 'newborn', shape: 'landscape', caption: 'Tiny details' },
  { id: 'twins-peacock', src: p('newborn-twins-peacock'), alt: 'Sleeping newborn twins in cream wraps with pearls on purple fur, surrounded by peacock feathers', category: 'newborn', shape: 'landscape', caption: 'Twin blessings' },
  { id: 'jungle-barrel', src: p('baby-jungle-barrel'), alt: 'Baby boy with a leaf crown in a wooden barrel against a jungle animal backdrop', category: 'milestone', shape: 'portrait', caption: 'Jungle explorer' },
  { id: 'purple-bowl', src: p('newborn-purple-bowl'), alt: 'Sleeping newborn swaddled in purple with a floral headband in a wooden bowl surrounded by green leaves and pink orchids', category: 'newborn', shape: 'landscape', caption: 'Purple dreams' },
  { id: 'silhouette-bw', src: p('family-newborn-silhouette-bw'), alt: 'Black and white backlit silhouette of mother and father touching foreheads over their sleeping newborn', category: 'family', shape: 'square', caption: 'Three of us' },
  { id: 'peacock-gold', src: p('newborn-peacock-gold-silk'), alt: 'Smiling newborn wrapped in gold silk in a glass bowl, framed by peacock feathers and pearls on an olive backdrop', category: 'newborn', shape: 'landscape', caption: 'Gold & peacock' },
  { id: 'birthday-balloon', src: p('first-birthday-pink-balloon'), alt: 'One-year-old girl in a pink tulle dress holding a pearl string beside a number one balloon with a gold crown', category: 'milestone', shape: 'portrait', caption: 'Turning one' },
  { id: 'parents-kiss', src: p('parents-kiss-newborn'), alt: 'Father kissing mother’s forehead as they cradle their sleeping newborn in soft window light', category: 'family', shape: 'portrait', caption: 'Forehead kisses' },
  { id: 'pink-sunglasses', src: p('newborn-pink-sunglasses'), alt: 'Newborn girl wrapped in blush pink wearing tiny round sunglasses and a floral headband', category: 'newborn', shape: 'landscape', caption: 'Too cool' },
  { id: 'pavadai', src: p('baby-traditional-pavadai'), alt: 'Smiling baby girl in a traditional magenta silk pavadai and orange dupatta beside a carved wooden stool and brass lamps', category: 'milestone', shape: 'square', caption: 'Pattu pavadai' },
  { id: 'party-hat', src: p('newborn-sleeping-party-hat'), alt: 'Smiling sleeping newborn with a tiny pink party hat, resting her chin on her hands on a blush backdrop', category: 'newborn', shape: 'landscape', caption: 'Party of one' },
  { id: 'teal-peacock', src: p('newborn-teal-peacock'), alt: 'Newborn wrapped in teal in a wooden bowl with fur, framed by peacock feathers and gold beads', category: 'newborn', shape: 'landscape', caption: 'Peacock blue' },
  { id: 'one-crawl', src: p('first-birthday-one-crawl'), alt: 'Laughing baby girl with a lace crown crawling toward a gold bead string in front of a ONE sign', category: 'milestone', shape: 'portrait', caption: 'Hello, one!' },
  { id: 'gold-lace', src: p('baby-gold-lace-tulle'), alt: 'Smiling baby girl in a gold lace romper and pearl headband lying on deep maroon tulle', category: 'milestone', shape: 'landscape', caption: 'Golden giggles' },
  { id: 'white-flokati', src: p('newborn-white-flokati'), alt: 'Smiling sleeping newborn swaddled in white on a cream flokati rug with a feather headband', category: 'newborn', shape: 'landscape', caption: 'Cloud nine' },
  { id: 'grapes-basket', src: p('newborn-grapes-basket'), alt: 'Wide-eyed baby swaddled in green and purple in a wicker basket with bunches of grapes on dark wood', category: 'newborn', shape: 'square', caption: 'Vineyard baby' },
  { id: 'floral-basket', src: p('baby-floral-basket'), alt: 'Baby girl in a pink lace romper lying in a basket of peonies and roses — 100 days milestone photoshoot in Theni', category: 'milestone', shape: 'portrait', caption: 'In full bloom' },
  { id: 'family-gaze', src: p('family-portrait-gaze'), alt: 'Parents gazing at each other while holding their baby girl against a brown studio backdrop', category: 'family', shape: 'square', caption: 'Our little world' },
  { id: 'sleeping', src: p('newborn-sleeping-flokati'), alt: 'Sleeping baby on a cream flokati rug with a blush knit wrap and aqua flower headband', category: 'newborn', shape: 'portrait', caption: 'Sweet dreams' },
  { id: 'woodland', src: p('baby-woodland-barrel-theme'), alt: 'Baby sitting in a wooden barrel with bunnies and ivy in a woodland themed sitter session', category: 'milestone', shape: 'landscape', caption: 'Woodland wonder' },
  { id: 'family-smile', src: p('family-portrait-smile'), alt: 'Smiling family portrait with baby in a rainbow striped dress on a brown backdrop', category: 'family', shape: 'portrait', caption: 'All smiles' },
  { id: 'yellow-florals', src: p('baby-yellow-dress-florals'), alt: 'Baby in a yellow dress lying on lace among pink and white roses, looking up at the camera', category: 'milestone', shape: 'portrait', caption: 'Sunshine baby' },
  { id: 'silhouette', src: p('family-silhouette-moon'), alt: 'Black and white silhouette of parents and baby inside a glowing moon circle', category: 'family', shape: 'square', caption: 'Under the moon' },
  { id: 'family-laugh', src: p('family-laughing-white-drapes'), alt: 'Laughing parents with their baby on a white fur rug under green and white drapes', category: 'family', shape: 'landscape', caption: 'Giggles & joy' },
  { id: 'mother-baby', src: p('mother-baby-portrait'), alt: 'Mother holding her smiling baby girl in a rainbow dress, studio portrait', category: 'family', shape: 'square', caption: 'Amma’s girl' },
  { id: 'floral-arch', src: p('family-floral-arch'), alt: 'Family standing under a floral arch with green drapes, holding their baby daughter', category: 'family', shape: 'portrait', caption: 'Blooming together' },
  { id: 'family-sit', src: p('family-sitting-white-drapes'), alt: 'Parents sitting on a white rug with their baby on mum’s lap in soft window light', category: 'family', shape: 'portrait', caption: 'Soft mornings' },
];

const byId = (id: string) => PHOTOS.find((x) => x.id === id)!.src;

/** Named images used in specific places across the site */
export const FEATURE = {
  hero: byId('floral-basket'),
  heroAlt: byId('sleeping'),
  heroAlt2: byId('yellow-florals'),
  about: byId('mother-baby'),
  aboutAlt: byId('sleeping'),
  cta: byId('family-laugh'),
  byId,
};

/** Curated order for the home page's side-scrolling gallery */
export const HOME_PICKS: Photo[] = [
  'golden-carriage', 'twins-daisies', 'cake-smash-bath', 'maternity-saree', 'parents-kiss', 'mermaid',
  'peacock-gold', 'krishna', 'birthday-balloon', 'maternity-moon', 'pink-sunglasses', 'lavender-barrel',
].map((id) => PHOTOS.find((x) => x.id === id)!);
