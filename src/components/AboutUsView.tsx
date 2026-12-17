import {
  ArrowLeft,
  Code2,
  Globe,
  Info,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import type { Language } from '../data/content';
import { ABOUT_CONTENT } from '../data/content';

interface AboutUsViewProps {
  lang: Language;
  onBackHome: () => void;
  onSpeakText: (text: string, label: string) => void;
}

function renderToolIcon(id: string) {
  const cls = 'h-5 w-5 shrink-0';
  switch (id) {
    case 'gemini':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'ai-studio':
      return <Code2 className={cls} aria-hidden="true" />;
    default:
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export function AboutUsView({
  lang,
  onBackHome,
  onSpeakText,
}: AboutUsViewProps) {
  const c = ABOUT_CONTENT[lang];
  const backBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    backBtnRef.current?.focus();
  }, []);

  const aboutNarration = [
    c.title,
    c.subtitle,
    c.profileTitle,
    ...c.profileParagraphs,
    `${c.identityLabel}: ${c.teamNameLabel} ${c.teamName}`,
    c.membersTitle,
    ...c.members.map((m) => `${m.num}. ${m.name}, NPM ${m.npm}`),
    c.toolsTitle,
    ...c.tools.map((tool) => `${tool.name}. ${tool.desc}`),
  ].join('. ');

  return (
    <motion.div
      key="about-us"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top Action Bar & Header */}
      <section className="pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              ref={backBtnRef}
              type="button"
              onClick={onBackHome}
              aria-label={c.backBtn}
              className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{c.backBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onSpeakText(aboutNarration, c.title)}
              aria-label={c.readAboutBtn}
              className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{c.readAboutBtn}</span>
            </button>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <span
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-accent)',
              }}
            >
              <Info className="h-6 w-6 shrink-0" aria-hidden="true" />
            </span>

            <div>
              <h1
                className="font-display text-3xl sm:text-4xl font-semibold leading-tight"
                style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
              >
                {c.title}
              </h1>
              <p className="mt-1.5 text-base sm:text-lg" style={{ color: 'var(--text-muted)' }}>
                {c.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* a) Profil Singkat Nirmala & b) Identitas Kelompok */}
      <section
        aria-labelledby="about-profile-heading"
        className="py-10 sm:py-12 border-t"
        style={{
          backgroundColor: 'var(--bg-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <article className="nirmala-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                className="h-5 w-5 shrink-0"
                style={{ color: 'var(--accent-primary)' }}
                aria-hidden="true"
              />
              <h2
                id="about-profile-heading"
                className="font-display text-2xl font-semibold"
                style={{ color: 'var(--text-accent)' }}
              >
                {c.profileTitle}
              </h2>
            </div>

            <div
              className="mt-4 space-y-3.5 text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--text-primary)' }}
            >
              {c.profileParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <article className="nirmala-card flex flex-col justify-center rounded-3xl p-6 sm:p-8 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <Users
                className="h-5 w-5 shrink-0"
                style={{ color: 'var(--accent-primary)' }}
                aria-hidden="true"
              />
              <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
                {c.identityLabel}
              </p>
            </div>
            <p className="mt-3 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              {c.teamNameLabel}
            </p>
            <h2
              className="font-display mt-1 text-2xl sm:text-3xl font-semibold italic"
              style={{ color: 'var(--text-accent)' }}
            >
              {c.teamName}
            </h2>
          </article>
        </div>
      </section>

      {/* c) Daftar Anggota Kelompok */}
      <section
        aria-labelledby="about-members-heading"
        className="py-10 sm:py-12 border-t"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2
            id="about-members-heading"
            className="font-display text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {c.membersTitle}
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {c.members.map((member) => (
              <article
                key={member.npm}
                className="nirmala-card nirmala-card-interactive flex items-center gap-4 rounded-2xl p-5 sm:p-6"
              >
                <span
                  className="font-display inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-lg font-semibold italic tabular-nums"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-accent)',
                  }}
                >
                  {member.num}
                </span>
                <div className="min-w-0">
                  <h3
                    className="font-display text-lg sm:text-xl font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="mt-0.5 text-xs sm:text-sm font-semibold tabular-nums"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    NPM: {member.npm}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* d) Alat Kecerdasan Buatan (AI) & Teknologi yang Digunakan */}
      <section
        aria-labelledby="about-tools-heading"
        className="py-10 sm:py-14 border-t"
        style={{
          backgroundColor: 'var(--bg-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2
            id="about-tools-heading"
            className="font-display text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {c.toolsTitle}
          </h2>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {c.tools.map((tool) => (
              <article
                key={tool.id}
                className="nirmala-card nirmala-card-interactive flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-accent)',
                    }}
                  >
                    {renderToolIcon(tool.id)}
                  </span>

                  <p
                    className="mt-4 text-xs font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {tool.role}
                  </p>

                  <h3
                    className="font-display mt-1 text-xl font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {tool.name}
                  </h3>

                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {tool.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 pb-1">
            <button
              type="button"
              onClick={onBackHome}
              aria-label={c.backBtn}
              className="btn-3d-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{c.backBtn}</span>
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
