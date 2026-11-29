import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Baby, CalendarDays, CalendarPlus, CheckCircle2, Clock, HeartHandshake, Sparkles, Cake, Users } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal } from '../components/ui';
import { CtaBanner } from '../components/sections';
import { WhatsAppIcon, Heart } from '../components/Icons';
import { FEATURE } from '../data/photos';
import { SITE, waLink } from '../data/site';

type Mode = 'expecting' | 'born';
const DAY = 86_400_000;

const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY);
const addMonths = (d: Date, n: number) => {
  const x = new Date(d);
  x.setMonth(x.getMonth() + n);
  return x;
};
const fmt = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const iso = (d: Date) => d.toISOString().slice(0, 10);
const startOfToday = () => {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
};

interface Milestone {
  id: string;
  title: string;
  why: string;
  start: Date;
  end: Date;
  bookBy?: Date;
  icon: typeof Baby;
  color: string;
}

function buildPlan(mode: Mode, date: Date): Milestone[] {
  // For "expecting", the due date stands in for the birth date.
  const birth = date;
  const list: Milestone[] = [];
  if (mode === 'expecting') {
    list.push({
      id: 'maternity',
      title: 'Maternity session',
      why: 'Your bump is beautifully round, and you still feel comfortable posing.',
      start: addDays(birth, -12 * 7),
      end: addDays(birth, -6 * 7),
      bookBy: addDays(birth, -16 * 7),
      icon: HeartHandshake,
      color: 'bg-sky-100 text-[#4F7EA0]',
    });
  }
  list.push(
    {
      id: 'newborn',
      title: 'Newborn session',
      why: 'Babies are sleepiest and curl up most comfortably in the first two weeks.',
      start: addDays(birth, 5),
      end: addDays(birth, 15),
      bookBy: mode === 'expecting' ? addDays(birth, -14 * 7) : undefined,
      icon: Baby,
      color: 'bg-blush-100 text-blush-600',
    },
    {
      id: 'three',
      title: '3-month milestone',
      why: 'Big gummy smiles, cooing and strong tummy-time head lifts.',
      start: addDays(addMonths(birth, 3), -7),
      end: addDays(addMonths(birth, 3), 21),
      icon: Sparkles,
      color: 'bg-butter-100 text-[#9a7414]',
    },
    {
      id: 'sitter',
      title: '6-month sitter session',
      why: 'Sitting up, giggling and full of personality — a favourite stage!',
      start: addMonths(birth, 6),
      end: addMonths(birth, 8),
      icon: Sparkles,
      color: 'bg-sage-100 text-sage-600',
    },
    {
      id: 'cakesmash',
      title: 'Cake smash',
      why: 'Celebrate the first birthday with a themed set, a smash cake and a splash bath.',
      start: addMonths(birth, 11),
      end: addDays(addMonths(birth, 12), 30),
      bookBy: addMonths(birth, 10),
      icon: Cake,
      color: 'bg-blush-100 text-blush-500',
    },
    {
      id: 'family',
      title: 'Family session',
      why: 'Your growing family, every year — perfect around birthdays and festivals.',
      start: addMonths(birth, 12),
      end: addMonths(birth, 24),
      icon: Users,
      color: 'bg-sage-100 text-sage-600',
    },
  );
  return list;
}

function statusOf(m: Milestone, today: Date) {
  if (today > m.end) return 'past' as const;
  if (today >= m.start) return 'now' as const;
  if (m.bookBy && today >= m.bookBy) return 'book' as const;
  return 'upcoming' as const;
}

function downloadIcs(plan: Milestone[], name: string) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const d = (x: Date) => iso(x).replace(/-/g, '');
  const events = plan
    .map(
      (m) => `BEGIN:VEVENT
UID:${m.id}-${d(m.start)}@littlebud
DTSTAMP:${stamp}
DTSTART;VALUE=DATE:${d(m.start)}
DTEND;VALUE=DATE:${d(addDays(m.start, 1))}
SUMMARY:${name ? `${name}'s ` : ''}${m.title} window opens — ${SITE.shortName}
DESCRIPTION:Ideal window ${fmt(m.start)} – ${fmt(m.end)}. Book on WhatsApp ${SITE.phoneDisplay}
END:VEVENT`,
    )
    .join('\n');
  const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//${SITE.name}//Planner//EN\n${events}\nEND:VCALENDAR`;
  const url = URL.createObjectURL(new Blob([ics.replace(/\n/g, '\r\n')], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'little-bud-photo-plan.ics' });
  a.click();
  URL.revokeObjectURL(url);
}

const STORE = 'littlebud-planner';

export function Planner() {
  const saved = typeof localStorage !== 'undefined' ? JSON.parse(localStorage.getItem(STORE) ?? 'null') : null;
  const [mode, setMode] = useState<Mode>(saved?.mode ?? 'expecting');
  const [date, setDate] = useState<string>(saved?.date ?? iso(addMonths(new Date(), 3)));
  const [name, setName] = useState<string>(saved?.name ?? '');

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify({ mode, date, name }));
  }, [mode, date, name]);

  const today = startOfToday();
  const base = date ? new Date(`${date}T00:00:00`) : null;
  const valid = base && !Number.isNaN(base.getTime());
  const plan = useMemo(() => (valid ? buildPlan(mode, base!) : []), [mode, date]); // eslint-disable-line react-hooks/exhaustive-deps
  const who = name.trim() || (mode === 'expecting' ? 'your baby' : 'your little one');

  const message = (m: Milestone) =>
    `Hi Chandini! 🌸 I used the planner on your website.\n` +
    `${mode === 'expecting' ? 'Due date' : "Baby's birth date"}: ${base ? fmt(base) : ''}${name ? `\nBaby: ${name}` : ''}\n` +
    `I'd like to reserve a *${m.title}* (ideal window ${fmt(m.start)} – ${fmt(m.end)}). Could you share availability and packages?`;

  return (
    <>
      <Seo
        title="Baby Photoshoot Planner — When to Book Newborn, Sitter & Cake Smash"
        description="Free baby photoshoot planner: enter your due date or baby’s birth date to see the perfect dates for maternity, newborn, 6-month sitter and cake smash sessions in Theni."
        jsonLd={[
          breadcrumb([{ name: 'Baby Planner', path: '/planner' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Baby Photoshoot Planner',
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          },
        ]}
      />

      <PageHero
        crumb="Baby Planner"
        eyebrow="Free planning tool"
        title="Never miss a"
        accent="tiny milestone"
        text="Enter your due date or your baby’s birthday and we’ll map out the perfect window for every session — newborn, sitter, cake smash and more."
      />

      <section className="container-x pb-24">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr] lg:gap-12">
          {/* Form */}
          <Reveal as="form" onSubmit={(e: FormEvent) => e.preventDefault()} className="card h-max space-y-6 p-6 sm:p-8 lg:sticky lg:top-28">
            <div>
              <p className="mb-3 text-sm font-extrabold text-cocoa-700">I am…</p>
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream-200 p-1.5">
                {(
                  [
                    ['expecting', 'Expecting 🤰'],
                    ['born', 'A new parent 👶'],
                  ] as const
                ).map(([v, l]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setMode(v)}
                    aria-pressed={mode === v}
                    className={`rounded-xl px-3 py-3 text-sm font-bold transition-all duration-300 ${
                      mode === v ? 'bg-white text-blush-600 shadow-soft' : 'text-cocoa-500 hover:text-cocoa-700'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-extrabold text-cocoa-700">
                {mode === 'expecting' ? 'Estimated due date' : 'Baby’s date of birth'}
              </span>
              <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="input" />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-extrabold text-cocoa-700">
                Baby’s name <span className="font-semibold text-cocoa-400">(optional)</span>
              </span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aadhya" className="input" maxLength={30} />
            </label>

            <div className="rounded-2xl bg-blush-100/70 p-4 text-sm leading-relaxed text-cocoa-600">
              <Heart className="mb-1 inline h-4 w-4 text-blush-500" /> Newborn dates are limited each month — reserving during pregnancy is the
              surest way to get your spot.
            </div>

            {plan.length > 0 && (
              <button type="button" onClick={() => downloadIcs(plan, name.trim())} className="btn-ghost w-full">
                <CalendarPlus className="h-4 w-4" /> Add all dates to my calendar
              </button>
            )}
          </Reveal>

          {/* Timeline */}
          <div>
            {valid ? (
              <>
                <Reveal as="h2" className="text-3xl font-medium sm:text-4xl">
                  The photo plan for <span className="italic text-blush-500">{who}</span>
                </Reveal>
                <ol className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-[27px] before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-blush-300 before:via-butter-300 before:to-sage-300">
                  {plan.map((m, i) => {
                    const st = statusOf(m, today);
                    const days = Math.ceil((m.start.getTime() - today.getTime()) / DAY);
                    const I = m.icon;
                    return (
                      <Reveal as="li" key={`${m.id}-${date}-${mode}`} delay={i * 90} className="relative pl-20">
                        <span
                          className={`absolute left-0 top-4 grid h-14 w-14 place-items-center rounded-2xl ring-[6px] ring-cream-100 ${m.color} ${
                            st === 'now' || st === 'book' ? 'shadow-glow' : ''
                          } ${st === 'past' ? 'opacity-50' : ''}`}
                        >
                          <I className="h-6 w-6" />
                        </span>
                        <div
                          className={`rounded-4xl bg-white p-6 ring-1 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
                            st === 'now' || st === 'book' ? 'ring-2 ring-blush-300' : 'ring-cocoa-700/5'
                          } ${st === 'past' ? 'opacity-60' : ''}`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h3 className="text-2xl font-medium">{m.title}</h3>
                              <p className="mt-1 flex items-center gap-2 text-sm font-bold text-cocoa-500">
                                <CalendarDays className="h-4 w-4 text-blush-500" />
                                {fmt(m.start)} – {fmt(m.end)}
                              </p>
                            </div>
                            <StatusChip st={st} days={days} />
                          </div>
                          <p className="mt-3 leading-relaxed text-cocoa-500">{m.why}</p>
                          {m.bookBy && st === 'upcoming' && (
                            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-butter-100 px-3 py-1 text-xs font-extrabold text-[#9a7414]">
                              <Clock className="h-3.5 w-3.5" /> Best to reserve by {fmt(m.bookBy)}
                            </p>
                          )}
                          {st !== 'past' && (
                            <a href={waLink(message(m))} target="_blank" rel="noopener" className="btn-wa mt-5 !px-5 !py-2.5">
                              <WhatsAppIcon className="h-4 w-4" /> Reserve this session
                            </a>
                          )}
                        </div>
                      </Reveal>
                    );
                  })}
                </ol>
              </>
            ) : (
              <div className="card grid place-items-center p-12 text-center">
                <p className="font-hand text-3xl text-blush-500">pick a date to begin ♡</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner image={FEATURE.cta} />
    </>
  );
}

function StatusChip({ st, days }: { st: ReturnType<typeof statusOf>; days: number }) {
  const map = {
    now: { cls: 'bg-blush-500 text-white', text: 'Perfect time — now!', I: Sparkles },
    book: { cls: 'bg-blush-100 text-blush-600', text: `Book now · in ${days} days`, I: Clock },
    upcoming: { cls: 'bg-cream-200 text-cocoa-600', text: `In ${days} days`, I: Clock },
    past: { cls: 'bg-cream-200 text-cocoa-400', text: 'Window passed', I: CheckCircle2 },
  }[st];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold ${map.cls}`}>
      <map.I className="h-3.5 w-3.5" />
      {map.text}
    </span>
  );
}

export default Planner;
