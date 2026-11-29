import type { Faq, Testimonial } from '../types';

/**
 * ⚠️ SAMPLE REVIEWS — replace with real parent reviews (Google / Instagram "Reviews"
 * highlight) before launch. While `sample: true`, a small "sample" chip is shown.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Parent name',
    session: 'Newborn Session',
    quote:
      'Our baby slept through almost the whole session. Chandini was so calm and gentle — we could just sit back and watch. The photos made us cry happy tears.',
    sample: true,
  },
  {
    id: 't2',
    name: 'Parent name',
    session: 'Maternity + Newborn',
    quote:
      'I was nervous about posing, but she guided every little thing. The gowns, the light, the colours — everything felt like a dream.',
    sample: true,
  },
  {
    id: 't3',
    name: 'Parent name',
    session: 'Cake Smash',
    quote:
      'The theme was exactly what we imagined and our son had the best time smashing his cake. Such a fun, happy experience for the whole family.',
    sample: true,
  },
];

export const FAQS: Faq[] = [
  {
    q: 'When should I book my newborn session?',
    a: 'Ideally during your pregnancy (second trimester is perfect). We pencil in your due date, and once baby arrives you message us and we fix a date within the first 5–15 days, when babies are sleepiest and curl up most comfortably.',
  },
  {
    q: 'Is a newborn photoshoot safe for my baby?',
    a: 'Yes — baby’s safety and comfort come before any photo. We keep the studio warm, sanitise wraps and props between sessions, never force a pose, and a parent or spotter’s hand is always close by. Any tricky-looking pose is created safely as a composite.',
  },
  {
    q: 'Do we need to bring outfits or props?',
    a: 'No, everything for baby is provided — wraps, bonnets, outfits and props. You’re welcome to bring something special, like a family heirloom, a name board or a favourite toy.',
  },
  {
    q: 'What does a session cost?',
    a: 'Our packages and current prices are listed in our WhatsApp catalogue, so they’re always up to date. Tap “View Packages” anywhere on this site, or message us and we’ll help you choose.',
  },
  {
    q: 'Can parents and siblings be in the photos?',
    a: 'Absolutely! Parent and sibling portraits are part of the fun, and grandparents are always welcome for family sessions.',
  },
  {
    q: 'Do you travel outside Theni?',
    a: 'We work with families across Theni district and nearby — Bodinayakanur, Periyakulam, Cumbum, Andipatti, Madurai and Dindigul. Outdoor locations can be planned on request.',
  },
  {
    q: 'When will we receive our photos?',
    a: 'Every image is hand-edited with care. We’ll share your delivery timeline when you book, and you’ll usually get a sneak peek first!',
  },
];

export const PROCESS = [
  { title: 'Say hello', text: 'Message us on WhatsApp or fill the booking form with your due date or baby’s age.' },
  { title: 'Plan together', text: 'Pick a package from our catalogue, choose themes, colours and outfits.' },
  { title: 'Shoot day', text: 'Relax in our warm studio while we go at baby’s pace — feeds and cuddles included.' },
  { title: 'Fall in love', text: 'Receive your hand-edited images, ready to print, frame and treasure.' },
];

export const PROMISES = [
  { title: 'Baby-safe always', text: 'Gentle handling, sanitised props and a warm studio. No pose is ever forced.' },
  { title: 'Professionally trained', text: 'Trained in newborn posing & safety by Mommy Shots by Amrita.' },
  { title: 'Everything provided', text: 'Wraps, outfits, gowns and props — just bring baby and yourselves.' },
  { title: 'Baby-led pace', text: 'Feeding, soothing and cuddle breaks whenever baby needs them.' },
];
