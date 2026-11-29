import { useState, type FormEvent, type ReactNode } from 'react';
import { Clock, MapPin, Phone, ShoppingBag, Send, CheckCircle2 } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal } from '../components/ui';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';
import { SESSIONS } from '../data/sessions';
import { SITE, waLink } from '../data/site';

interface Form {
  name: string;
  phone: string;
  session: string;
  stage: 'expecting' | 'born' | 'other';
  date: string;
  location: 'studio' | 'outdoor' | 'unsure';
  message: string;
}

const EMPTY: Form = { name: '', phone: '', session: SESSIONS[0].short, stage: 'expecting', date: '', location: 'studio', message: '' };

export function Contact() {
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (f.name.trim().length < 2) e.name = 'Please tell us your name';
    if (!/^[+\d][\d\s-]{8,15}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const dateLabel = f.stage === 'expecting' ? 'Due date' : f.stage === 'born' ? "Baby's birth date" : 'Preferred date';
    const msg =
      `Hi Chandini! 🌸 New booking enquiry from your website:\n\n` +
      `*Name:* ${f.name}\n*Phone:* ${f.phone}\n*Session:* ${f.session}\n` +
      (f.date ? `*${dateLabel}:* ${new Date(f.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}\n` : '') +
      `*Location:* ${f.location === 'unsure' ? 'Not sure yet' : f.location === 'studio' ? 'Studio' : 'Outdoor'}\n` +
      (f.message.trim() ? `\n${f.message.trim()}` : '');
    window.open(waLink(msg), '_blank', 'noopener');
    setSent(true);
  };

  const dateLabel = f.stage === 'expecting' ? 'Estimated due date' : f.stage === 'born' ? 'Baby’s date of birth' : 'Preferred shoot date';

  return (
    <>
      <Seo
        title="Book a Photoshoot — Contact The Little Bud Photography, Theni"
        description={`Book your newborn, maternity, cake smash or family photoshoot in Theni. WhatsApp or call ${SITE.phoneDisplay}, or send an enquiry online.`}
        jsonLd={breadcrumb([{ name: 'Contact', path: '/contact' }])}
      />

      <PageHero
        crumb="Contact"
        eyebrow="Book your session"
        title="Let’s create something"
        accent="beautiful"
        text="Tell us a little about your family and we’ll get back to you with available dates and packages — usually within the day."
      />

      <section className="container-x pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          {/* Form */}
          <Reveal className="card p-6 sm:p-10">
            {sent ? (
              <div className="grid min-h-[420px] place-items-center text-center animate-zoom-in">
                <div>
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sage-100 text-sage-600">
                    <CheckCircle2 className="h-10 w-10" />
                  </span>
                  <h2 className="mt-6 text-4xl font-medium">Almost there!</h2>
                  <p className="mx-auto mt-3 max-w-sm text-cocoa-500">
                    WhatsApp has opened with your enquiry filled in — just press <strong>send</strong>. We can’t wait to meet your little one!
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={submit} className="btn-wa">
                      <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp again
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setF(EMPTY);
                      }}
                      className="btn-ghost"
                    >
                      New enquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-6">
                <div>
                  <h2 className="text-3xl font-medium">Booking enquiry</h2>
                  <p className="mt-1 text-cocoa-500">Your details are sent straight to our WhatsApp — nothing is stored.</p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" error={errors.name}>
                    <input className="input" value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" placeholder="Priya" aria-invalid={!!errors.name} />
                  </Field>
                  <Field label="Phone / WhatsApp" error={errors.phone}>
                    <input className="input" type="tel" inputMode="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" aria-invalid={!!errors.phone} />
                  </Field>
                </div>

                <fieldset>
                  <legend className="mb-3 text-sm font-extrabold text-cocoa-700">Which session?</legend>
                  <div className="flex flex-wrap gap-2">
                    {SESSIONS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => set('session', s.short)}
                        aria-pressed={f.session === s.short}
                        className={`rounded-full px-4 py-2.5 text-sm font-bold ring-2 transition-all duration-300 ${
                          f.session === s.short ? 'bg-blush-500 text-white ring-blush-500' : 'bg-cream-50 text-cocoa-600 ring-cream-300 hover:ring-blush-200'
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-sm font-extrabold text-cocoa-700">Where are you in your journey?</legend>
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-cream-200 p-1.5">
                    {(
                      [
                        ['expecting', 'Expecting'],
                        ['born', 'Baby is here'],
                        ['other', 'Other'],
                      ] as const
                    ).map(([v, l]) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => set('stage', v)}
                        aria-pressed={f.stage === v}
                        className={`rounded-xl px-2 py-2.5 text-sm font-bold transition-all ${f.stage === v ? 'bg-white text-blush-600 shadow-soft' : 'text-cocoa-500'}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={dateLabel}>
                    <input className="input" type="date" value={f.date} onChange={(e) => set('date', e.target.value)} />
                  </Field>
                  <Field label="Location preference">
                    <select className="input" value={f.location} onChange={(e) => set('location', e.target.value as Form['location'])}>
                      <option value="studio">Studio</option>
                      <option value="outdoor">Outdoor</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                  </Field>
                </div>

                <Field label="Anything else? (themes, colours, questions)">
                  <textarea className="input min-h-[120px] resize-y" value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="We’d love a pastel floral theme for the cake smash…" />
                </Field>

                <button type="submit" className="btn-wa w-full !py-4 text-base">
                  <Send className="h-5 w-5" /> Send enquiry on WhatsApp
                </button>
              </form>
            )}
          </Reveal>

          {/* Contact details */}
          <div className="space-y-5">
            <Reveal delay={100} className="card space-y-1 p-3">
              <ContactRow href={waLink()} icon={<WhatsAppIcon className="h-5 w-5" />} tint="bg-[#25D366]/15 text-[#128C7E]" label="WhatsApp" value={SITE.phoneDisplay} external />
              <ContactRow href={SITE.phoneHref} icon={<Phone className="h-5 w-5" />} tint="bg-blush-100 text-blush-600" label="Call us" value={SITE.phoneDisplay} />
              <ContactRow href={SITE.catalogueUrl} icon={<ShoppingBag className="h-5 w-5" />} tint="bg-butter-100 text-[#9a7414]" label="Packages & prices" value="WhatsApp catalogue" external />
              <ContactRow href={SITE.instagramUrl} icon={<InstagramIcon className="h-5 w-5" />} tint="bg-sky-100 text-[#4F7EA0]" label="Instagram" value={SITE.instagramHandle} external />
            </Reveal>

            <Reveal delay={200} className="card overflow-hidden">
              <iframe
                title={`Map of ${SITE.address}`}
                src={SITE.mapEmbed}
                className="h-64 w-full border-0 grayscale-[30%] sepia-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="space-y-3 p-6">
                <p className="flex gap-3 text-cocoa-600">
                  <MapPin className="h-5 w-5 shrink-0 text-blush-500" />
                  <span>
                    <strong className="block text-cocoa-700">{SITE.name}</strong>
                    {SITE.address}
                  </span>
                </p>
                <p className="flex gap-3 text-cocoa-600">
                  <Clock className="h-5 w-5 shrink-0 text-blush-500" /> {SITE.hours}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-extrabold text-cocoa-700">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm font-semibold text-blush-600" role="alert">{error}</span>}
    </label>
  );
}

function ContactRow({ href, icon, tint, label, value, external }: { href: string; icon: ReactNode; tint: string; label: string; value: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className="group flex items-center gap-4 rounded-3xl p-3 transition hover:bg-cream-100"
    >
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${tint}`}>{icon}</span>
      <span>
        <span className="block text-xs font-extrabold uppercase tracking-[.14em] text-cocoa-400">{label}</span>
        <span className="font-bold text-cocoa-700">{value}</span>
      </span>
    </a>
  );
}

export default Contact;
