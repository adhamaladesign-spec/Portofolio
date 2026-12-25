import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PROFILE_CONFIG, UI_COPY } from '../data/projects';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

const SECTION_IDS = ['case-studies', 'work', 'services', 'about', 'contact'];

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 220) {
        setActiveSection('');
        return;
      }

      const probe = y + 180;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'case-studies', href: '#case-studies', label: UI_COPY.nav.caseStudies[lang] },
    { id: 'work', href: '#work', label: UI_COPY.nav.work[lang] },
    { id: 'services', href: '#services', label: UI_COPY.nav.services[lang] },
    { id: 'about', href: '#about', label: UI_COPY.nav.about[lang] },
    { id: 'contact', href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0B0B0E]/94 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0B0B0E]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-ring rounded-sm"
        >
          {PROFILE_CONFIG.brandWordmark.replace('.', '')}
          <span className="text-[#DC2626]">.</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links with Active Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-[14px] font-medium text-[#94A3B8]"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-1 font-['Cairo',sans-serif] transition-colors whitespace-nowrap shrink-0 focus-ring rounded-sm after:content-[''] after:absolute after:bottom-0 after:start-0 after:h-[1.5px] after:bg-[#DC2626] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#F8FAFC] after:w-full'
                    : 'hover:text-[#F8FAFC] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={UI_COPY.nav.langToggleAria[lang]}
            className="h-9 px-3 text-xs font-semibold text-[#F8FAFC] border border-white/[0.12] rounded-lg hover:border-white/30 hover:bg-white/[0.04] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring"
          >
            {UI_COPY.nav.langToggle[lang]}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 text-[13px] font-['Cairo',sans-serif] font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring"
          >
            {UI_COPY.nav.letsTalk[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F8FAFC] border border-white/[0.12] rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer focus-ring"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0B0B0E] px-5 py-5">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`py-3 text-[15px] font-medium border-b border-white/[0.05] transition-colors ${
                    isActive ? 'text-[#DC2626]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="mt-4 w-full inline-flex items-center justify-center h-11 px-4 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors"
          >
            {UI_COPY.nav.letsTalk[lang]}
          </a>
        </div>
      )}
    </header>
  );
};
