import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ClassBand, PageRoute } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  route: PageRoute;
  preferredClass: ClassBand;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ route, preferredClass, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems: Array<{
    key: string;
    label: string;
    target: PageRoute;
    active: boolean;
  }> = [
    {
      key: 'home',
      label: t.navHome,
      target: { name: 'home' },
      active: route.name === 'home',
    },
    {
      key: 'learn',
      label: t.navLearn,
      target: { name: 'learn' },
      active:
        route.name === 'learn' ||
        route.name === 'classes' ||
        route.name === 'math-hub' ||
        route.name === 'visual-3d',
    },
    {
      key: 'subjects',
      label: t.navSubjects,
      target: { name: 'subjects', classBand: preferredClass, classNumber: preferredClass === '9-10' ? 10 : undefined },
      active:
        route.name === 'subjects' ||
        route.name === 'class10-science-branches' ||
        route.name === 'topics' ||
        route.name === 'topic' ||
        route.name === 'class10-subtopics' ||
        route.name === 'class10-subtopic',
    },
    {
      key: 'about',
      label: t.navAbout,
      target: { name: 'about' },
      active: route.name === 'about',
    },
  ];

  const handleNav = (target: PageRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 border-b border-slate-200 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand mark + EDUVERSE */}
        <button
          type="button"
          onClick={() => handleNav({ name: 'home' })}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded-lg cursor-pointer"
        >
          <span
            className="w-8 h-8 rounded-lg bg-[#1E40AF] text-white flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.1">
              <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
              <path d="M12 12 20 7.5M12 12 4 7.5M12 12v9" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            EDUVERSE
          </span>
        </button>

        {/* Zone 2: Center single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNav(item.target)}
              className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                item.active
                  ? 'text-[#1E40AF]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
              {item.active && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1E40AF]" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language selector + mobile trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-[#1E40AF] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('te')}
              aria-pressed={language === 'te'}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                language === 'te'
                  ? 'bg-white text-[#1E40AF] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              తెలుగు
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.closeNavMenu : t.openNavMenu}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNav(item.target)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                item.active
                  ? 'bg-[#EFF6FF] text-[#1E40AF]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
