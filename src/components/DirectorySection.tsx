import {
  ExternalLink,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { CategoryId, CityName, Language, Organization } from '../data/content';
import { HELP_CATEGORIES, UI_COPY } from '../data/content';

interface DirectorySectionProps {
  lang: Language;
  organizations: Organization[];
  heading?: string;
  subheading?: string;
  availableCities?: CityName[];
  selectedCity: CityName | 'all';
  onChangeCity?: (city: CityName | 'all') => void;
  onResetFilters: () => void;
  onSpeakText: (text: string, label: string) => void;
  onOpenChatHelper: (org: Organization) => void;
}

export function DirectorySection({
  lang,
  organizations,
  heading,
  subheading,
  availableCities,
  selectedCity,
  onChangeCity,
  onResetFilters,
  onSpeakText,
  onOpenChatHelper,
}: DirectorySectionProps) {
  const t = UI_COPY[lang];

  const getCategoryTitle = (catId: CategoryId) => {
    const found = HELP_CATEGORIES.find((c) => c.id === catId);
    return found ? found.title[lang] : catId;
  };

  return (
    <section
      id="directory"
      aria-labelledby="directory-heading"
      className="py-10 sm:py-14 border-t"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
              {t.hero.partCLabel}
            </p>
            <h2
              id="directory-heading"
              className="font-display mt-1 text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {heading ?? t.directory.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {subheading ?? t.directory.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            {availableCities && availableCities.length > 1 && onChangeCity && (
              <div>
                <label
                  htmlFor="service-city-filter"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {t.hero.cityFilterLabel}
                </label>
                <select
                  id="service-city-filter"
                  value={selectedCity}
                  onChange={(e) => onChangeCity(e.target.value as CityName | 'all')}
                  aria-label={t.hero.cityFilterLabel}
                  className="min-h-[44px] rounded-xl border px-3.5 py-2 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <option value="all">{t.hero.allCities}</option>
                  {availableCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div
              className="pb-2 text-sm font-semibold tabular-nums"
              style={{ color: 'var(--text-accent)' }}
              aria-live="polite"
            >
              {organizations.length} {t.directory.resultsCount}
            </div>
          </div>
        </div>

        {organizations.length === 0 ? (
          <div className="nirmala-card mt-8 rounded-3xl p-8 text-center">
            <h3
              className="font-display text-xl font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              {t.directory.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
              {t.directory.emptyDesc}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              aria-label={t.directory.showAllBtn}
              className="btn-3d-primary mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.directory.showAllBtn}</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {organizations.map((org) => {
              const categoryName = getCategoryTitle(org.category);
              const contactFacts = [
                org.phoneDisplay ? `${t.directory.callBtn}: ${org.phoneDisplay}` : '',
                org.whatsappDisplay ? `WhatsApp: ${org.whatsappDisplay}` : '',
                org.email ? `${t.directory.emailBtn}: ${org.email}` : '',
              ]
                .filter(Boolean)
                .join(' · ');

              const cardNarration = `${org.name[lang]}. ${categoryName}, ${org.city}. ${org.hours[lang]}. ${org.description[lang]}. ${contactFacts}. ${org.textFriendlyNote[lang]}`;

              return (
                <article
                  key={org.id}
                  className="nirmala-card nirmala-card-interactive flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p
                          className="text-xs font-semibold"
                          style={{ color: 'var(--text-accent)' }}
                        >
                          <span>{categoryName}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{org.city}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{org.hours[lang]}</span>
                        </p>

                        <h3
                          className="font-display mt-1.5 text-xl font-semibold leading-snug"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {org.name[lang]}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSpeakText(cardNarration, org.name[lang])}
                        aria-label={`${t.ttsControls.readCardAria}: ${org.name[lang]}`}
                        className="btn-3d-soft inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p
                      className="mt-3 text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {org.description[lang]}
                    </p>

                    {contactFacts && (
                      <p
                        className="mt-3 text-xs sm:text-sm font-semibold leading-relaxed"
                        style={{ color: 'var(--text-accent)' }}
                      >
                        {contactFacts}
                      </p>
                    )}

                    <p
                      className="mt-2.5 flex items-start gap-2 text-xs sm:text-sm"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <MessageSquare
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-primary)' }}
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold" style={{ color: 'var(--text-accent)' }}>
                          {t.directory.textBadge}:
                        </strong>{' '}
                        {org.textFriendlyNote[lang]}
                      </span>
                    </p>
                  </div>

                  <div
                    className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 pb-1 border-t"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {org.whatsapp && (
                      <button
                        type="button"
                        onClick={() => onOpenChatHelper(org)}
                        aria-label={`${t.directory.whatsappBtn} - ${org.name[lang]}`}
                        className="btn-3d-primary inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                      >
                        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.directory.whatsappBtn}</span>
                      </button>
                    )}

                    {org.phone && (
                      <a
                        href={`tel:${org.phone}`}
                        aria-label={`${t.directory.callBtn} ${org.name[lang]} (${org.phoneDisplay ?? org.phone})`}
                        className="btn-3d-soft inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap"
                      >
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.directory.callBtn}</span>
                      </a>
                    )}

                    {org.email && (
                      <a
                        href={`mailto:${org.email}`}
                        aria-label={`${t.directory.emailBtn} ${org.name[lang]} (${org.email})`}
                        className={`${
                          !org.whatsapp && !org.phone ? 'btn-3d-primary flex-1' : 'btn-3d-soft'
                        } inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap`}
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.directory.emailBtn}</span>
                      </a>
                    )}

                    {org.portalUrl && (
                      <a
                        href={org.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.directory.portalBtn} ${org.name[lang]}`}
                        className="btn-3d-soft inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap"
                      >
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.directory.portalBtn}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
