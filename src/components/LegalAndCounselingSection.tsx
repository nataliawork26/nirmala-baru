import {
  CheckCircle2,
  HeartHandshake,
  Home,
  Scale,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { CategoryId, Language } from '../data/content';
import { LEGAL_AND_COUNSELING_CONTENT } from '../data/content';

interface LegalAndCounselingSectionProps {
  lang: Language;
  onSpeakText: (text: string, label: string) => void;
  onFilterCategory: (category: CategoryId) => void;
}

export function LegalAndCounselingSection({
  lang,
  onSpeakText,
  onFilterCategory,
}: LegalAndCounselingSectionProps) {
  const c = LEGAL_AND_COUNSELING_CONTENT[lang];

  const legalNarration = [
    c.legalSectionHeading,
    c.legalSectionIntro,
    c.whyLegalTitle,
    ...c.whyLegalPoints,
    c.rightsTitle,
    ...c.rightsGroups.flatMap((g) => [g.label, ...g.items]),
    c.legalStepsTitle,
    ...c.legalSteps.map((s) => `${s.num}. ${s.title}. ${s.desc}`),
  ].join(' ');

  const counselingNarration = [
    c.counselingSectionHeading,
    c.whyCounselingTitle,
    c.whyCounselingDesc,
    c.whySafeSpaceTitle,
    c.whySafeSpaceDesc,
  ].join(' ');

  return (
    <section
      id="legal-aid"
      aria-labelledby="legal-aid-heading"
      className="py-12 sm:py-16 border-t"
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12"
      >
        {/* Part 1: Expanded Legal Aid & Survivor Rights (UU TPKS No. 12 Tahun 2022) */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold"
                style={{ color: 'var(--text-accent)' }}
              >
                <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>UU TPKS No. 12 Tahun 2022</span>
              </div>
              <h2
                id="legal-aid-heading"
                className="font-display mt-2 text-2xl sm:text-3xl font-semibold"
                style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
              >
                {c.legalSectionHeading}
              </h2>
              <p
                className="mt-2 text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {c.legalSectionIntro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSpeakText(legalNarration, c.legalSectionHeading)}
              aria-label={c.readLegalBtn}
              className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{c.readLegalBtn}</span>
            </button>
          </div>

          {/* Why Legal Aid Matters */}
          <div className="nirmala-card mt-8 rounded-3xl p-6 sm:p-7">
            <h3
              className="font-display flex items-center gap-2.5 text-xl font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{c.whyLegalTitle}</span>
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {c.whyLegalPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-2xl border p-4 text-sm leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rights Under UU TPKS */}
          <div className="mt-8">
            <h3
              className="font-display text-xl sm:text-2xl font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              {c.rightsTitle}
            </h3>

            <div className="mt-4 grid gap-5 lg:grid-cols-3">
              {c.rightsGroups.map((group) => (
                <article key={group.id} className="nirmala-card rounded-2xl p-6">
                  <h4
                    className="font-display text-lg font-semibold leading-snug"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {group.label}
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* 5 Legal Steps */}
          <div className="mt-8">
            <h3
              className="font-display text-xl sm:text-2xl font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              {c.legalStepsTitle}
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {c.legalSteps.map((step) => (
                <article
                  key={step.num}
                  className="nirmala-card flex flex-col rounded-2xl p-5"
                >
                  <span
                    className="font-display text-2xl font-semibold italic tabular-nums"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {step.num}
                  </span>
                  <h4
                    className="font-display mt-2 text-base font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {step.title}
                  </h4>
                  <p
                    className="mt-2 text-xs sm:text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {step.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 pb-1">
              <button
                type="button"
                onClick={() => onFilterCategory('legal')}
                className="btn-3d-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{c.filterLegalCta}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Part 2: Why Counseling & Safe Spaces Matter */}
        <div
          id="counseling-safe-space"
          aria-labelledby="counseling-safe-space-heading"
          className="pt-10 border-t"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3
              id="counseling-safe-space-heading"
              className="font-display max-w-2xl text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {c.counselingSectionHeading}
            </h3>

            <button
              type="button"
              onClick={() =>
                onSpeakText(counselingNarration, c.counselingSectionHeading)
              }
              aria-label={c.readCounselingBtn}
              className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{c.readCounselingBtn}</span>
            </button>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article className="nirmala-card flex flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      color: 'var(--text-accent)',
                    }}
                  >
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h4
                    className="font-display text-xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {c.whyCounselingTitle}
                  </h4>
                </div>
                <p
                  className="mt-3.5 text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {c.whyCounselingDesc}
                </p>
              </div>

              <div className="mt-5 pb-1">
                <button
                  type="button"
                  onClick={() => onFilterCategory('counseling')}
                  className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold cursor-pointer"
                >
                  <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{c.filterCounselingCta}</span>
                </button>
              </div>
            </article>

            <article className="nirmala-card flex flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      color: 'var(--text-accent)',
                    }}
                  >
                    <Home className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h4
                    className="font-display text-xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {c.whySafeSpaceTitle}
                  </h4>
                </div>
                <p
                  className="mt-3.5 text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {c.whySafeSpaceDesc}
                </p>
              </div>

              <div className="mt-5 pb-1">
                <button
                  type="button"
                  onClick={() => onFilterCategory('shelter')}
                  className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold cursor-pointer"
                >
                  <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{c.filterShelterCta}</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
