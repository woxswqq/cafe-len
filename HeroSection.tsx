import { ArrowUpRight } from 'lucide-react';
import {
  CAFE_ASSETS,
  CAFE_PROFILE,
  MENU_CATEGORIES,
} from '../data/cafeData';
import { Header } from './Header';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Кафе Лён в Фатьяновском парке"
      className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[700px] lg:max-h-[1080px] flex flex-col justify-between overflow-hidden bg-[#141210]"
    >
      {/* Full-bleed real twilight photograph of Cafe Lyen pavilion */}
      <div className="absolute inset-0">
        <ResilientImage
          src={CAFE_ASSETS.heroPavilion}
          alt="Вечерний павильон кафе «Лён» с гирляндами и гостями в Фатьяновском парке"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-[center_42%]"
        />
        {/* Sculpted directional scrims: vivid glowing pavilion & blue-hour sky on right, effortless contrast on left & bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210]/70 via-transparent via-35% to-[#141210]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141210]/90 via-[#141210]/48 via-46% to-transparent"
        />
      </div>

      {/* Top 3-zone header integrated seamlessly into the first screen */}
      <Header />

      {/* Center-left editorial thesis */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-end pb-7 sm:pb-10 pt-14">
        <div className="max-w-2xl">
          <p className="text-sm text-[#f3ede4]/85 flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4">
            <span>Фатьяновский парк, Вязники</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#aba194]/65">
              ·
            </span>
            <span className="hidden sm:inline text-[#f3ede4]/75">
              еда / люди / музыка
            </span>
          </p>

          <h1
            className="font-display font-medium text-[#f3ede4] tracking-[-0.02em] leading-[1.02]"
            style={{ fontSize: 'clamp(2.65rem, 5.1vw, 4.65rem)' }}
          >
            Еда на дубовом огне, люди и живая музыка
          </h1>

          <p className="mt-5 text-base sm:text-[17px] text-[#f3ede4]/85 leading-relaxed max-w-xl">
            Атмосферный павильон в парке: томлёный брискет и рёбра барбекю из
            смокера, бургеры, рамен, авторские коктейли, кофе и лимонады из
            местных ягод.
          </p>

          {/* Single primary CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 text-[15px] font-medium text-[#f3ede4] bg-[#d96b27] hover:bg-[#e57a35] rounded-md whitespace-nowrap shrink-0 btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3ede4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] cursor-pointer"
            >
              <span>Открыть меню</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Quiet category row (no drawers opened for now per user request) */}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#aba194]">
            {MENU_CATEGORIES.map((category, index) => (
              <span key={category.id} className="inline-flex items-center gap-4">
                <button
                  type="button"
                  className="hover:text-[#f3ede4] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] rounded-sm cursor-pointer"
                >
                  {category.label}
                </button>
                {index < MENU_CATEGORIES.length - 1 && (
                  <span aria-hidden="true" className="text-[#aba194]/35">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom quiet architectural facts rail inside the single viewport */}
        <footer className="mt-9 sm:mt-12 pt-5 border-t border-[#f3ede4]/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-sm">
          <div>
            <p className="text-[#aba194] text-xs">Локация</p>
            <p className="mt-1 text-[#f3ede4] font-medium">
              {CAFE_PROFILE.addressFull}
            </p>
          </div>

          <div>
            <p className="text-[#aba194] text-xs">Часы работы</p>
            <p className="mt-1 text-[#f3ede4] font-medium tabular-nums">
              Вт–Чт, Вс 12–22 · Пт–Сб 12–23 ·{' '}
              <span className="whitespace-nowrap">Пн — выходной</span>
            </p>
          </div>

          <div>
            <p className="text-[#aba194] text-xs">Живая музыка</p>
            <p className="mt-1 text-[#f3ede4] font-medium">
              {CAFE_PROFILE.musicScheduleSummary}
            </p>
          </div>
        </footer>
      </main>
    </section>
  );
}
