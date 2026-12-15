import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'editorial', label: 'Editorial' },
  { id: 'styling-guides', label: 'Styling Guides' },
  { id: 'maison-archives', label: 'Maison Archives' },
  { id: 'fitting-room', label: 'Fitting Room' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D0D0D] text-[#FAF9F6] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#editorial"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('editorial');
          }}
          className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-[#FAF9F6] hover:text-[#E2DDD8] transition-colors whitespace-nowrap shrink-0"
        >
          THE EDIT
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-xs font-normal tracking-[0.08em] text-[#E2DDD8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="py-1 border-b border-transparent hover:border-[#961626] hover:text-[#FAF9F6] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('style-dna')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Style DNA Quiz
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#FAF9F6] hover:text-[#E2DDD8] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0D0D0D] border-t border-white/10 px-6 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-sm text-[#E2DDD8] hover:text-[#FAF9F6] py-1.5 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => handleNavClick('style-dna')}
            className="w-full py-3 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-[0.08em] transition-colors cursor-pointer"
          >
            Style DNA Quiz
          </button>
        </div>
      )}
    </header>
  );
}
