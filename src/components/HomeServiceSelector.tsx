import {
  ArrowRight,
  FileText,
  Flower2,
  HeartHandshake,
  Home,
  Scale,
  ShieldCheck,
  Stethoscope,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { Language, ServiceId } from '../data/content';
import { SERVICE_CARDS, UI_COPY } from '../data/content';

interface HomeServiceSelectorProps {
  lang: Language;
  onSelectService: (service: ServiceId) => void;
  onSpeakText: (text: string, label: string) => void;
}

const HERO_IMG = '/src/assets/images/hero_nirmala_sanctuary_1796178217504.jpg';

function renderServiceIcon(id: ServiceId) {
  const cls = 'h-6 w-6 shrink-0';
  switch (id) {
    case 'safe-space':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'legal-aid':
      return <Scale className={cls} aria-hidden="true" />;
    case 'counseling':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case 'reporting':
      return <FileText className={cls} aria-hidden="true" />;
    case 'safe-house':
      return <Home className={cls} aria-hidden="true" />;
    case 'health-visum':
      return <Stethoscope className={cls} aria-hidden="true" />;
  }
}

export function HomeServiceSelector({
  lang,
  onSelectService,
  onSpeakText,
}: HomeServiceSelectorProps) {
  const t = UI_COPY[lang];
  const [imgError, setImgError] = useState(false);

  const coreServices = SERVICE_CARDS.filter((s) => s.group === 'core');
  const urgentServices = SERVICE_CARDS.filter((s) => s.group === 'urgent');

  const homeOverviewNarration = [
    t.brand,
    t.hero.headline,
    t.hero.subheadline,
    t.hero.slogan,
    t.hero.coreHeading,
    ...coreServices.map((s) => `${s.title[lang]}: ${s.shortDesc[lang]}`),
    t.hero.urgentHeading,
    ...urgentServices.map((s) => `${s.title[lang]}: ${s.shortDesc[lang]}`),
  ].join('. ');

  return (
    <div id="top">
      {/* Calm & Focused Hero */}
      <section className="relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-14">
        <div
          aria-hidden="true"
          className="animate-gentle-float pointer-events-none absolute -top-16 right-8 h-56 w-56 rounded-full opacity-45 blur-3xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-6xl px-4 sm:px-6"
        >
          {/* Privacy Guarantee Notice */}
          <div
            className="mb-6 inline-flex items-center gap-2.5 rounded-2xl border px-4 py-2 text-xs sm:text-sm font-medium"
            style={{
              backgroundColor: 'var(--bg-soft)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-accent)',
            }}
          >
            <ShieldCheck className="animate-gentle-float h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.privacyNotice}</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center gap-5 lg:col-span-7">
              <div>
                <p
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  <Flower2 className="animate-gentle-float h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.kicker}</span>
                </p>

                <h1
                  className="font-display mt-3 font-semibold tracking-tight leading-[1.12]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                    color: 'var(--text-accent)',
                    textWrap: 'balance',
                  }}
                >
                  {t.hero.headline}
                </h1>

                <p
                  className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.hero.subheadline}
                </p>

                <p
                  className="font-display mt-4 text-lg sm:text-xl font-semibold italic"
                  style={{ color: 'var(--text-accent)' }}
                >
                  “{t.hero.slogan}”
                </p>
              </div>

              <div className="pt-1 pb-1">
                <button
                  type="button"
                  onClick={() => onSpeakText(homeOverviewNarration, t.hero.headline)}
                  aria-label={t.hero.readOverviewBtn}
                  className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.readOverviewBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Column Visual Anchor */}
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="animate-gentle-float pointer-events-none absolute -bottom-3 -left-3 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Flower2 className="h-5 w-5" />
              </div>

              <div
                className="h-full overflow-hidden rounded-3xl border"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-soft)',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                {!imgError ? (
                  <img
                    src={HERO_IMG}
                    alt={t.hero.heroImgAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-64 w-full object-cover lg:h-full lg:max-h-[340px]"
                  />
                ) : (
                  <div
                    className="flex h-64 lg:h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    <ShieldCheck className="animate-gentle-float h-12 w-12" aria-hidden="true" />
                    <p className="font-display text-2xl italic">{t.brand}</p>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {t.hero.slogan}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4 Core Service Choice Cards (2x2 Desktop, 1 Column Mobile) */}
      <section
        aria-labelledby="core-services-heading"
        className="py-10 sm:py-14 border-t"
        style={{
          backgroundColor: 'var(--bg-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <div className="max-w-2xl">
            <h2
              id="core-services-heading"
              className="font-display text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {t.hero.coreHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.hero.coreSubheading}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 pb-1">
            {coreServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                aria-label={`${service.title[lang]} — ${t.hero.chooseServiceBtn}`}
                className="card-3d-soft group flex min-h-[190px] flex-col justify-between rounded-3xl p-6 sm:p-7 text-left cursor-pointer"
              >
                <div>
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-accent)',
                    }}
                  >
                    {renderServiceIcon(service.id)}
                  </span>

                  <h3
                    className="font-display mt-4 text-2xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {service.title[lang]}
                  </h3>

                  <p
                    className="mt-1.5 text-sm sm:text-base leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {service.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <span className="btn-3d-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap">
                    <span>{t.hero.chooseServiceBtn}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2 Urgent Support Services (Rumah Aman & Kesehatan & Visum) */}
      <section
        aria-labelledby="urgent-services-heading"
        className="py-10 sm:py-14 border-t"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <div className="max-w-2xl">
            <h2
              id="urgent-services-heading"
              className="font-display text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {t.hero.urgentHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.hero.urgentSubheading}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 pb-1">
            {urgentServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                aria-label={`${service.title[lang]} — ${t.hero.chooseServiceBtn}`}
                className="card-3d-soft group flex min-h-[180px] flex-col justify-between rounded-3xl p-6 sm:p-7 text-left cursor-pointer"
              >
                <div>
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-accent)',
                    }}
                  >
                    {renderServiceIcon(service.id)}
                  </span>

                  <h3
                    className="font-display mt-4 text-xl sm:text-2xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {service.title[lang]}
                  </h3>

                  <p
                    className="mt-1.5 text-sm sm:text-base leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {service.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <span className="btn-3d-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap">
                    <span>{t.hero.chooseServiceBtn}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
