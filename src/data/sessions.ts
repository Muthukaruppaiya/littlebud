import type { Session } from '../types';
import { PHOTOS } from './photos';

const photo = (id: string) => PHOTOS.find((p) => p.id === id)?.src;

/**
 * Session types offered by the studio (from the Instagram bio: Maternity, Newborn,
 * Cakesmash & Family). Prices are deliberately NOT listed here — they live in the
 * WhatsApp catalogue so they only need updating in one place.
 */
export const SESSIONS: Session[] = [
  {
    id: 'newborn',
    slug: 'newborn-photography',
    name: 'Newborn',
    short: 'Newborn Session',
    tagline: 'Those sleepy, curly first days — held gently forever.',
    description:
      'Our signature session. Baby is wrapped, soothed and posed only in safe, comfortable positions while you relax. We go at baby’s pace — feeding, cuddling and nappy breaks whenever they’re needed.',
    idealAge: '5 – 15 days old',
    duration: '3 – 4 hours, baby-led',
    includes: [
      'Soft wraps, bonnets, outfits & props provided',
      'Warm, sanitised, baby-safe studio setup',
      'Parent & sibling portraits',
      'Hand-edited, high-resolution images',
    ],
    goodToKnow: [
      'Book during pregnancy — we pencil in your due date',
      'Feed baby just before you arrive',
      'Message us within a day or two of birth to fix the date',
    ],
    image: photo('sleeping'),
    emoji: '👶',
    icon: 'baby',
    tint: { bg: 'bg-blush-100', text: 'text-blush-600', ring: 'ring-blush-200', soft: 'from-blush-100' },
  },
  {
    id: 'maternity',
    slug: 'maternity-photoshoot',
    name: 'Maternity',
    short: 'Maternity Session',
    tagline: 'Celebrate the bump, the glow and the waiting.',
    description:
      'Flowing gowns, soft light and a little bit of magic. Studio or outdoor, solo or with your partner and little ones — we guide every pose so you feel beautiful and at ease.',
    idealAge: '28 – 34 weeks pregnant',
    duration: '1 – 2 hours',
    includes: [
      'Maternity gowns available to wear',
      'Studio or outdoor location',
      'Partner & sibling shots welcome',
      'Gentle posing guidance throughout',
    ],
    goodToKnow: [
      'Book around 20–24 weeks for the best dates',
      'Combine with a newborn session for a full story',
    ],
    image: undefined, // add a maternity photo, e.g. photo('maternity-01')
    emoji: '🤰',
    icon: 'heart',
    tint: { bg: 'bg-sky-100', text: 'text-[#4F7EA0]', ring: 'ring-sky-200', soft: 'from-sky-100' },
  },
  {
    id: 'milestone',
    slug: 'baby-milestone-photography',
    name: 'Milestones',
    short: 'Baby Milestone Session',
    tagline: 'First smiles, tummy time and wobbly sitting.',
    description:
      'Babies change every single month. Capture the big little moments — the 3-month smiles, the 6-month sitter stage and the 9-month crawler — in fun, colourful themed setups.',
    idealAge: '3, 6 & 9 months',
    duration: '1 – 2 hours',
    includes: [
      'Themed setups & props',
      'Outfits for baby',
      'Play-based, giggle-first approach',
      'Family shots included',
    ],
    goodToKnow: [
      'Sitter sessions work best when baby sits unaided',
      'Bring baby’s favourite toy or rattle',
    ],
    image: photo('floral-basket'),
    emoji: '🌸',
    icon: 'sparkles',
    tint: { bg: 'bg-butter-100', text: 'text-[#B98A1F]', ring: 'ring-butter-200', soft: 'from-butter-100' },
  },
  {
    id: 'cakesmash',
    slug: 'cake-smash-photoshoot',
    name: 'Cake Smash',
    short: 'Cake Smash Session',
    tagline: 'One year old, one big cake, zero rules.',
    description:
      'The happiest mess you’ll ever see! A themed first-birthday setup, a smash cake and a splash bath to finish — little ones absolutely love it, and so will you.',
    idealAge: '11 – 13 months',
    duration: '1.5 – 2 hours',
    includes: [
      'Custom first-birthday theme & décor',
      'Smash cake',
      'Splash / bubble bath after the smash',
      'Outfit for baby',
    ],
    goodToKnow: [
      'Share your theme ideas a week ahead',
      'Book 4–6 weeks before the birthday',
    ],
    image: undefined, // add a cake smash photo
    emoji: '🎂',
    icon: 'cake',
    tint: { bg: 'bg-blush-100', text: 'text-blush-500', ring: 'ring-blush-200', soft: 'from-blush-100' },
  },
  {
    id: 'family',
    slug: 'family-photography',
    name: 'Family',
    short: 'Family Session',
    tagline: 'Your people, your love — just as you are.',
    description:
      'Relaxed, joyful portraits of the whole family — grandparents welcome! Indoors or out, we prompt real hugs and real laughter instead of stiff poses.',
    idealAge: 'Any age',
    duration: '1 – 2 hours',
    includes: [
      'Studio or outdoor location',
      'Colour & outfit guidance',
      'Grandparents & siblings welcome',
      'Candid, natural direction',
    ],
    goodToKnow: [
      'Golden hour (late afternoon) gives the softest light outdoors',
      'Coordinate colours rather than matching exactly',
    ],
    image: photo('family-smile'),
    emoji: '👨‍👩‍👧',
    icon: 'users',
    tint: { bg: 'bg-sage-100', text: 'text-sage-600', ring: 'ring-sage-200', soft: 'from-sage-100' },
  },
];
