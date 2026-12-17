import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChefHat,
  FileText,
  HeartHandshake,
  Home,
  Lock,
  Scale,
  ShieldCheck,
  Stethoscope,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  CityName,
  EducationArticle,
  Language,
  Organization,
  ServiceId,
} from '../data/content';
import {
  CITIES,
  EDUCATION_ARTICLES,
  LEGAL_AND_COUNSELING_CONTENT,
  ORGANIZATIONS,
  SERVICE_DETAILS,
  UI_COPY,
} from '../data/content';
import type { ChronologyFormState, ReportActionType } from './ChronologyReportForm';
import { ChronologyReportForm } from './ChronologyReportForm';
import { DirectorySection } from './DirectorySection';
import { ThreePhaseGuide } from './ThreePhaseGuide';

interface ServiceDetailViewProps {
  activeService: ServiceId;
  lang: Language;
  onBackHome: () => void;
  onSpeakText: (text: string, label: string) => void;
  onOpenChatHelper: (org: Organization) => void;
  onOpenArticle: (article: EducationArticle) => void;
  onActivateRecipeMode: () => void;
  reportForm: ChronologyFormState;
  onChangeReportForm: (updater: (prev: ChronologyFormState) => ChronologyFormState) => void;
  onReportCompleted: (action: ReportActionType) => void;
}

function renderHeaderIcon(id: ServiceId) {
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

export function ServiceDetailView({
  activeService,
  lang,
  onBackHome,
  onSpeakText,
  onOpenChatHelper,
  onOpenArticle,
  onActivateRecipeMode,
  reportForm,
  onChangeReportForm,
  onReportCompleted,
}: ServiceDetailViewProps) {
  const t = UI_COPY[lang];
  const detail = SERVICE_DETAILS[lang][activeService];
  const legalContent = LEGAL_AND_COUNSELING_CONTENT[lang];
  const [selectedCity, setSelectedCity] = useState<CityName | 'all'>('all');
  const backButtonRef = useRef<HTMLButtonElement>(null);

  // Reset city filter and move focus to top control when switching services
  useEffect(() => {
    setSelectedCity('all');
    backButtonRef.current?.focus();
  }, [activeService]);

  // Filter relevant organizations for this service
  const serviceOrganizations = useMemo(() => {
    return ORGANIZATIONS.filter((org) => org.services.includes(activeService));
  }, [activeService]);

  const availableCities = useMemo(() => {
    const citySet = new Set(serviceOrganizations.map((org) => org.city));
    return CITIES.filter((c) => citySet.has(c));
  }, [serviceOrganizations]);

  const filteredOrganizations = useMemo(() => {
    if (selectedCity === 'all') return serviceOrganizations;
    return serviceOrganizations.filter((org) => org.city === selectedCity);
  }, [selectedCity, serviceOrganizations]);

  const buildServiceNarration = (): string => {
    const base: string[] = [
      detail.title,
      detail.subtitle,
      detail.partATitle,
      detail.partADesc,
      ...detail.partAPoints,
      detail.partBTitle,
    ];

    if (activeService === 'legal-aid') {
      base.push(
        legalContent.legalBasesTitle,
        ...legalContent.legalBases.map((b) => `${b.regulation} ${b.about}. ${b.summary}`),
        legalContent.rightsTitle,
        ...legalContent.rightsGroups.flatMap((g) => [g.label, ...g.items]),
        legalContent.legalStepsTitle,
        ...legalContent.legalSteps.map((s) => `${s.num}. ${s.title}. ${s.desc}`)
      );
    } else if (activeService === 'counseling') {
      const c = SERVICE_DETAILS[lang].counseling;
      base.push(
        c.impactsTitle,
        ...c.impacts,
        c.signsTitle,
        ...c.signs,
        c.firstSessionTitle,
        ...c.firstSessionSteps.map((s) => `${s.num}. ${s.title}. ${s.desc}`)
      );
    } else if (activeService === 'safe-house') {
      const sh = SERVICE_DETAILS[lang]['safe-house'];
      base.push(
        sh.secrecyNotice,
        sh.accessStepsTitle,
        ...sh.accessSteps.map((s) => `${s.num}. ${s.title}. ${s.desc}`),
        sh.packingTitle,
        sh.packingSafetyNote,
        ...sh.packingList
      );
    } else if (activeService === 'health-visum') {
      const hv = SERVICE_DETAILS[lang]['health-visum'];
      base.push(
        hv.stepsTitle,
        ...hv.steps.map((s) => `${s.num}. ${s.title}. ${s.desc}`)
      );
    } else if (activeService === 'reporting') {
      const rp = SERVICE_DETAILS[lang].reporting;
      base.push(
        rp.rolesGuideTitle,
        ...rp.rolesGuide.map((r) => `${r.title}. ${r.desc}`),
        rp.evidenceTitle,
        ...rp.evidenceList
      );
    } else if (activeService === 'safe-space') {
      const ss = SERVICE_DETAILS[lang]['safe-space'];
      base.push(
        ss.disguiseTitle,
        ...ss.disguiseSteps.map((d) => `${d.title}. ${d.desc}`)
      );
    }

    return base.join('. ');
  };

  return (
    <motion.div
      key={activeService}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top Action Bar & Service Header */}
      <section className="pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
            <button
              ref={backButtonRef}
              type="button"
              onClick={onBackHome}
              aria-label={t.hero.backToServicesBtn}
              className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.backToServicesBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onSpeakText(buildServiceNarration(), detail.title)}
              aria-label={t.hero.readServiceBtn}
              className="btn-3d-soft inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.readServiceBtn}</span>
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
              {renderHeaderIcon(activeService)}
            </span>

            <div>
              <h1
                className="font-display text-3xl sm:text-4xl font-semibold leading-tight"
                style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
              >
                {detail.title}
              </h1>
              <p
                className="mt-1.5 text-base sm:text-lg"
                style={{ color: 'var(--text-muted)' }}
              >
                {detail.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN A: Pengertian & Mengapa Penting */}
      <section
        aria-labelledby="part-a-heading"
        className="py-10 sm:py-12 border-t"
        style={{
          backgroundColor: 'var(--bg-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
            {t.hero.partALabel}
          </p>
          <h2
            id="part-a-heading"
            className="font-display mt-1 text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {detail.partATitle}
          </h2>
          <p
            className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--text-primary)' }}
          >
            {detail.partADesc}
          </p>

          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {detail.partAPoints.map((pt) => (
              <li
                key={pt}
                className="nirmala-card flex items-start gap-2.5 rounded-2xl p-5 text-sm leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BAGIAN B: Tahapan & Panduan Lengkap (Tailored per Service) */}
      <section
        aria-labelledby="part-b-heading"
        className="py-10 sm:py-14 border-t"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
            {t.hero.partBLabel}
          </p>
          <h2
            id="part-b-heading"
            className="font-display mt-1 text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {detail.partBTitle}
          </h2>

          {/* 1. SAFE SPACE CONTENT */}
          {activeService === 'safe-space' && (
            <div className="mt-6 space-y-10">
              {/* Mode Resep & Keluar Cepat Explanation */}
              <div className="nirmala-card rounded-3xl p-6 sm:p-8">
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {SERVICE_DETAILS[lang]['safe-space'].disguiseTitle}
                </h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {SERVICE_DETAILS[lang]['safe-space'].disguiseSteps.map((step) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border p-5"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      <h4
                        className="text-base font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {step.title}
                      </h4>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pb-1">
                  <button
                    type="button"
                    onClick={onActivateRecipeMode}
                    className="btn-3d-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{SERVICE_DETAILS[lang]['safe-space'].tryRecipeBtn}</span>
                  </button>
                </div>
              </div>

              {/* Three-Phase Safety Guide embedded seamlessly */}
              <div className="overflow-hidden rounded-3xl border" style={{ borderColor: 'var(--border-hairline)' }}>
                <ThreePhaseGuide lang={lang} onSpeakText={onSpeakText} />
              </div>

              {/* Brief Educational Articles for Safe Space */}
              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {t.education.heading}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
                  {t.education.subheading}
                </p>

                <div className="mt-5 grid gap-5 lg:grid-cols-3">
                  {EDUCATION_ARTICLES.map((article) => (
                    <article
                      key={article.id}
                      className="nirmala-card flex flex-col justify-between rounded-2xl p-6"
                    >
                      <div>
                        <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
                          {article.category[lang]} · {article.readTime[lang]}
                        </p>
                        <h4
                          className="font-display mt-2 text-lg font-semibold leading-snug"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {article.title[lang]}
                        </h4>
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {article.excerpt[lang]}
                        </p>
                      </div>

                      <div className="mt-4 pb-1">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(article)}
                          className="btn-3d-soft inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
                        >
                          <span>{t.education.readMoreBtn}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. LEGAL AID CONTENT */}
          {activeService === 'legal-aid' && (
            <div className="mt-6 space-y-8">
              {/* Dasar Hukum Khusus Kekerasan Seksual */}
              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {legalContent.legalBasesTitle}
                </h3>
                <div className="mt-4 grid gap-5 lg:grid-cols-3">
                  {legalContent.legalBases.map((basis) => (
                    <article key={basis.id} className="nirmala-card rounded-2xl p-6">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: 'var(--bg-soft)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-accent)',
                        }}
                      >
                        <Scale className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h4
                        className="font-display mt-3.5 text-lg font-semibold leading-snug"
                        style={{ color: 'var(--text-accent)' }}
                      >
                        {basis.regulation}
                      </h4>
                      <p
                        className="mt-1 text-xs sm:text-sm font-semibold leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {basis.about}
                      </p>
                      <p
                        className="mt-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {basis.summary}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {legalContent.rightsTitle}
                </h3>
                <div className="mt-4 grid gap-5 lg:grid-cols-3">
                  {legalContent.rightsGroups.map((group) => (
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

              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {legalContent.legalStepsTitle}
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {legalContent.legalSteps.map((step) => (
                    <article key={step.num} className="nirmala-card flex flex-col rounded-2xl p-5">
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
              </div>
            </div>
          )}

          {/* 3. COUNSELING CONTENT */}
          {activeService === 'counseling' && (
            <div className="mt-6 space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <article className="nirmala-card rounded-3xl p-6 sm:p-7">
                  <h3
                    className="font-display text-xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {SERVICE_DETAILS[lang].counseling.impactsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {SERVICE_DETAILS[lang].counseling.impacts.map((impact) => (
                      <li
                        key={impact}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="nirmala-card rounded-3xl p-6 sm:p-7">
                  <h3
                    className="font-display text-xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {SERVICE_DETAILS[lang].counseling.signsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {SERVICE_DETAILS[lang].counseling.signs.map((sign) => (
                      <li
                        key={sign}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <AlertTriangle
                          className="mt-1 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {SERVICE_DETAILS[lang].counseling.firstSessionTitle}
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {SERVICE_DETAILS[lang].counseling.firstSessionSteps.map((step) => (
                    <article key={step.num} className="nirmala-card rounded-2xl p-5">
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
              </div>
            </div>
          )}

          {/* 4. REPORTING CONTENT */}
          {activeService === 'reporting' && (
            <div className="mt-6 space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <article className="nirmala-card rounded-3xl p-6 sm:p-7">
                  <h3
                    className="font-display text-xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {SERVICE_DETAILS[lang].reporting.rolesGuideTitle}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {SERVICE_DETAILS[lang].reporting.rolesGuide.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border p-4"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-hairline)',
                        }}
                      >
                        <h4
                          className="text-sm sm:text-base font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="mt-1.5 text-xs sm:text-sm leading-relaxed"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="nirmala-card rounded-3xl p-6 sm:p-7">
                  <h3
                    className="font-display text-xl font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {SERVICE_DETAILS[lang].reporting.evidenceTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {SERVICE_DETAILS[lang].reporting.evidenceList.map((ev) => (
                      <li
                        key={ev}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Embedded Anonymous Chronology Report Form */}
              <div className="overflow-hidden rounded-3xl border" style={{ borderColor: 'var(--border-hairline)' }}>
                <ChronologyReportForm
                  lang={lang}
                  formState={reportForm}
                  onChangeForm={onChangeReportForm}
                  onActivateRecipeMode={onActivateRecipeMode}
                  onSpeakText={onSpeakText}
                  onReportCompleted={onReportCompleted}
                />
              </div>
            </div>
          )}

          {/* 5. SAFE HOUSE CONTENT */}
          {activeService === 'safe-house' && (
            <div className="mt-6 space-y-8">
              <div
                className="flex items-start gap-3 rounded-2xl border p-4 sm:p-5 text-sm sm:text-base font-medium"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-accent)',
                }}
              >
                <Lock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{SERVICE_DETAILS[lang]['safe-house'].secrecyNotice}</span>
              </div>

              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {SERVICE_DETAILS[lang]['safe-house'].accessStepsTitle}
                </h3>
                <div className="mt-4 grid gap-5 md:grid-cols-3">
                  {SERVICE_DETAILS[lang]['safe-house'].accessSteps.map((step) => (
                    <article key={step.num} className="nirmala-card rounded-2xl p-6">
                      <span
                        className="font-display text-2xl font-semibold italic tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {step.num}
                      </span>
                      <h4
                        className="font-display mt-2 text-lg font-semibold leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {step.title}
                      </h4>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {step.desc}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <article className="nirmala-card rounded-3xl p-6 sm:p-8">
                <h3
                  className="font-display text-xl sm:text-2xl font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {SERVICE_DETAILS[lang]['safe-house'].packingTitle}
                </h3>
                <p
                  className="mt-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm font-semibold leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--danger-bg)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {SERVICE_DETAILS[lang]['safe-house'].packingSafetyNote}
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {SERVICE_DETAILS[lang]['safe-house'].packingList.map((item) => (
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
            </div>
          )}

          {/* 6. HEALTHCARE & VISUM CONTENT */}
          {activeService === 'health-visum' && (
            <div className="mt-6 space-y-6">
              <h3
                className="font-display text-xl sm:text-2xl font-semibold"
                style={{ color: 'var(--text-accent)' }}
              >
                {SERVICE_DETAILS[lang]['health-visum'].stepsTitle}
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                {SERVICE_DETAILS[lang]['health-visum'].steps.map((step) => (
                  <article key={step.num} className="nirmala-card rounded-2xl p-6">
                    <span
                      className="font-display text-2xl font-semibold italic tabular-nums"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {step.num}
                    </span>
                    <h4
                      className="font-display mt-2 text-lg font-semibold leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {step.title}
                    </h4>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {step.desc}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BAGIAN C: Daftar Kontak Resmi yang Relevan */}
      <DirectorySection
        lang={lang}
        organizations={filteredOrganizations}
        heading={detail.partCTitle}
        subheading={detail.partCDesc}
        availableCities={availableCities}
        selectedCity={selectedCity}
        onChangeCity={setSelectedCity}
        onResetFilters={() => setSelectedCity('all')}
        onSpeakText={onSpeakText}
        onOpenChatHelper={onOpenChatHelper}
      />
    </motion.div>
  );
}
