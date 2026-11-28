import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_ASSETS, CAFE_PROFILE } from '../data/cafeData';

const NAV_ITEMS = [
  { id: 'menu', label: 'Меню' },
  { id: 'kitchen', label: 'Кухня' },
  { id: 'music', label: 'Музыка' },
  { id: 'location', label: 'Локация' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="relative z-30 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-[86px] flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-6">
        {/* Left: Brand logo */}
        <a
          href="#top"
          aria-label={`Кафе «${CAFE_PROFILE.name}» — главная`}
          className="inline-flex items-center shrink-0 justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] rounded-sm"
        >
          <img
            src={CAFE_ASSETS.logo}
            alt={`${CAFE_PROFILE.name} — ${CAFE_PROFILE.tagline}`}
            referrerPolicy="no-referrer"
            className="h-12 sm:h-[60px] w-auto object-contain select-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
          />
        </a>

        {/* Center: 4 single-line navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center justify-self-center gap-8 text-[15px] font-medium text-[#f3ede4]/85"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#f3ede4] hover:border-[#f3ede4]/45 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] rounded-sm cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Empty balance cell on desktop, menu button on mobile */}
        <div className="flex items-center justify-self-end md:justify-end">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Закрыть навигацию' : 'Открыть навигацию'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#f3ede4] hover:bg-[#f3ede4]/10 btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden absolute inset-x-0 top-full bg-[#141210]/98 backdrop-blur-md border-y border-[#f3ede4]/12 px-4 pt-2 pb-4 shadow-2xl fade-reveal"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] w-full text-left flex items-center text-base font-medium text-[#f3ede4]/90 hover:text-[#f3ede4] border-b border-[#f3ede4]/8 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
