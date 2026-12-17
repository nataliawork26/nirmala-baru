import { Accessibility, ChefHat, LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import type { Language, ServiceId } from '../data/content';
import { UI_COPY } from '../data/content';

const LOGO_SRC = '/assets/aistudio/Gemini_Generated_Image_wxzwziwxzwziwxzw_ecff56a8.jpg';

interface SafetyHeaderProps {
  lang: Language;
  activeService: ServiceId | 'about' | null;
  onSelectService: (service: ServiceId | 'about' | null) => void;
  onChangeLang: (lang: Language) => void;
  accessibilityOpen: boolean;
  onToggleAccessibility: () => void;
  onActivateRecipeMode: () => void;
  onQuickExit: () => void;
}

export function SafetyHeader({
  lang,
  activeService,
  onSelectService,
  onChangeLang,
  accessibilityOpen,
  onToggleAccessibility,
  onActivateRecipeMode,
  onQuickExit,
}: SafetyHeaderProps) {
  const t = UI_COPY[lang];
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: ServiceId | 'about' | null; label: string }> = [
    { id: null, label: t.nav.home },
    { id: 'safe-space', label: t.nav.safeSpace },
    { id: 'legal-aid', label: t.nav.legalAid },
    { id: 'counseling', label: t.nav.counseling },
    { id: 'reporting', label: t.nav.reporting },
    { id: 'safe-house', label: t.nav.safeHouse },
    { id: 'health-visum', label: t.nav.healthVisum },
    { id: 'about', label: t.nav.about },
  ];

  const handleNavClick = (serviceId: ServiceId | 'about' | null) => {
    onSelectService(serviceId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 94%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2.5 px-4 sm:px-6">
        {/* Zone 1: Official Nirmala logo + single-line wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick(null)}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer text-left"
          style={{ color: 'var(--text-accent)' }}
          aria-label={`${t.brand} — ${t.nav.home}`}
        >
          {!logoError ? (
            <img
              src={LOGO_SRC}
              alt={lang === 'id' ? 'Logo Nirmala' : 'Nirmala Logo'}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 rounded-xl object-cover border shrink-0"
              style={{ borderColor: 'var(--border-hairline)' }}
            />
          ) : (
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border shrink-0"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-accent)',
              }}
            >
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
          <span className="font-display text-2xl font-semibold italic tracking-tight">
            {t.brand}
          </span>
        </button>

        {/* Zone 2: Desktop single-line service navigation links */}
        <nav
          aria-label={lang === 'id' ? 'Navigasi Layanan Nirmala' : 'Nirmala Services Navigation'}
          className="hidden xl:flex items-center gap-3 2xl:gap-4 text-xs 2xl:text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeService === item.id;
            return (
              <button
                key={item.id ?? 'home'}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-2 cursor-pointer transition-colors underline-offset-4 ${
                  isActive ? 'font-bold underline' : 'hover:underline'
                }`}
                style={{
                  color: isActive ? 'var(--text-accent)' : 'var(--text-primary)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher, Accessibility Toggle, Mobile Menu, and Sticky Safety Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* ID | EN Switcher */}
          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Select Language'}
            className="flex items-center gap-1 rounded-xl border p-1"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-soft)',
            }}
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'id' ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              aria-label="English"
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en' ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile / Tablet Service Menu Toggle (< xl) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-service-nav"
            aria-label={t.nav.menuBtn}
            className={`xl:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              mobileMenuOpen ? 'btn-3d-primary' : 'btn-3d-soft'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden md:inline">{t.nav.menuBtn}</span>
          </button>

          {/* Accessibility Panel Toggle */}
          <button
            type="button"
            onClick={onToggleAccessibility}
            aria-expanded={accessibilityOpen}
            aria-controls="accessibility-panel"
            aria-label={t.accessibilityToggle}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              accessibilityOpen ? 'btn-3d-primary' : 'btn-3d-soft'
            }`}
          >
            <Accessibility className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{t.accessibilityToggle}</span>
          </button>

          {/* Sticky Safety 1: Recipe Mode */}
          <button
            type="button"
            onClick={onActivateRecipeMode}
            aria-label={t.recipeModeAria}
            className="btn-3d-soft inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.recipeModeShort}</span>
            <span className="hidden sm:inline">{t.recipeModeBtn}</span>
          </button>

          {/* Sticky Safety 2: Quick Exit */}
          <button
            type="button"
            onClick={onQuickExit}
            aria-label={t.quickExitAria}
            className="btn-3d-danger inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.quickExitShort}</span>
            <span className="hidden sm:inline">{t.quickExitBtn}</span>
          </button>
        </div>
      </div>

      {/* Responsive Service Navigation Drawer on < xl viewports */}
      {mobileMenuOpen && (
        <nav
          id="mobile-service-nav"
          aria-label={lang === 'id' ? 'Navigasi Layanan' : 'Services Navigation'}
          className="xl:hidden border-t px-4 py-3"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
            {navItems.map((item) => {
              const isActive = activeService === item.id;
              return (
                <button
                  key={item.id ?? 'home-mobile'}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[42px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                    isActive ? 'btn-3d-primary' : 'btn-3d-soft'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
