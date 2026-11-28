import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Flame,
  MapPin,
  Music,
  Phone,
} from 'lucide-react';
import {
  CAFE_ASSETS,
  CAFE_PROFILE,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MUSIC_EVENTS,
  PARK_WAYFINDING_STEPS,
  type MenuCategoryId,
  type MenuItem,
} from '../data/cafeData';
import {
  filterMenuItems,
  formatPriceRub,
  getCategoryCount,
  getCategoryLabel,
} from '../utils/menuLogic';
import { ResilientImage } from './ResilientImage';

interface MenuSheetContentProps {
  activeCategory: MenuCategoryId;
  onCategoryChange: (category: MenuCategoryId) => void;
}

export function MenuSheetContent({
  activeCategory,
  onCategoryChange,
}: MenuSheetContentProps) {
  const [onlySignature, setOnlySignature] = useState(false);
  const [expandedDishId, setExpandedDishId] = useState<string | null>(null);

  const visibleItems = filterMenuItems(MENU_ITEMS, activeCategory, onlySignature);
  const activeMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  const handleSelectCategory = (category: MenuCategoryId) => {
    onCategoryChange(category);
    setExpandedDishId(null);
  };

  const handleToggleDish = (dish: MenuItem) => {
    setExpandedDishId((prev) => (prev === dish.id ? null : dish.id));
  };

  return (
    <div>
      {/* Exact 6 categories provided by the user */}
      <div
        role="tablist"
        aria-label="Разделы меню"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1"
      >
        {MENU_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory;
          const count = getCategoryCount(MENU_ITEMS, category.id, onlySignature);
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectCategory(category.id)}
              className={`min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] cursor-pointer ${
                isActive
                  ? 'bg-[#f3ede4] text-[#141210]'
                  : 'bg-[#1f1b18] text-[#f3ede4]/80 hover:text-[#f3ede4] border border-[#f3ede4]/10'
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? 'text-[#141210]/65' : 'text-[#aba194]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtitle + Signature filter */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f3ede4]/10">
        <p className="text-sm text-[#aba194] max-w-sm">
          {activeMeta?.subtitle}
        </p>
        <button
          type="button"
          aria-pressed={onlySignature}
          onClick={() => {
            setOnlySignature((prev) => !prev);
            setExpandedDishId(null);
          }}
          className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] cursor-pointer ${
            onlySignature
              ? 'bg-[#d96b27] text-[#f3ede4] border-[#d96b27]'
              : 'bg-transparent text-[#f3ede4]/80 border-[#f3ede4]/15 hover:border-[#f3ede4]/35'
          }`}
        >
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Только хиты</span>
        </button>
      </div>

      {/* Dish rows */}
      <div className="divide-y divide-[#f3ede4]/10">
        {visibleItems.map((item) => {
          const isExpanded = expandedDishId === item.id;
          return (
            <article key={item.id} className="py-4 fade-reveal">
              <button
                type="button"
                onClick={() => handleToggleDish(item)}
                aria-expanded={isExpanded}
                className="w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] rounded-sm cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="text-[15px] font-medium text-[#f3ede4] group-hover:text-white transition-colors">
                        {item.name}
                      </h3>
                      {item.highlightNote && (
                        <span className="text-xs text-[#d96b27] font-medium whitespace-nowrap">
                          · {item.highlightNote}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[#aba194] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-right shrink-0 pl-2">
                    <p className="font-mono text-[15px] font-medium text-[#f3ede4] tabular-nums whitespace-nowrap">
                      {formatPriceRub(item.priceRub)}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#aba194] tabular-nums whitespace-nowrap">
                      {item.weight}
                    </p>
                  </div>
                </div>

                <div className="mt-2 inline-flex items-center gap-1 text-xs text-[#aba194] group-hover:text-[#f3ede4] transition-colors">
                  <span>{isExpanded ? 'Скрыть состав' : 'Состав и сочетание'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-[#f3ede4]/8 text-sm space-y-2 fade-reveal">
                  <p className="text-[#f3ede4]/85 leading-relaxed">
                    <span className="text-[#aba194]">Состав: </span>
                    {item.ingredients}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#aba194]">
                      В пару:{' '}
                      <span className="text-[#f3ede4]">{item.pairing.label}</span>
                    </p>
                    {item.pairing.targetCategory !== activeCategory && (
                      <button
                        type="button"
                        onClick={() => handleSelectCategory(item.pairing.targetCategory)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#d96b27] hover:text-[#e57a35] whitespace-nowrap cursor-pointer"
                      >
                        <span>
                          {getCategoryLabel(MENU_CATEGORIES, item.pairing.targetCategory)}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function LocationSheetContent() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CAFE_PROFILE.addressFull);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div className="space-y-6">
      {/* Compact architectural SVG park schematic */}
      <div className="rounded-lg overflow-hidden bg-[#12100e] border border-[#f3ede4]/10">
        <svg
          viewBox="0 0 640 330"
          role="img"
          aria-label="Схема расположения кафе Лён в Фатьяновском парке, Вязники"
          className="w-full h-auto block"
        >
          <g fill="none" stroke="#f3ede4" strokeOpacity="0.06" strokeWidth="1">
            <path d="M-20 75 C 120 40, 260 110, 410 70 C 520 40, 600 90, 660 65" />
            <path d="M-20 170 C 140 135, 270 205, 430 155 C 550 120, 610 175, 660 150" />
            <path d="M-20 270 C 150 245, 310 295, 480 255 C 570 230, 620 270, 660 250" />
          </g>
          <g fill="#23291f" fillOpacity="0.58">
            <circle cx="100" cy="85" r="46" />
            <circle cx="530" cy="95" r="54" />
            <circle cx="105" cy="260" r="42" />
            <circle cx="505" cy="275" r="48" />
          </g>
          <g fill="none" stroke="#f3ede4" strokeOpacity="0.16" strokeWidth="5" strokeLinecap="round">
            <path d="M 40 165 C 160 160, 275 130, 405 138 C 495 144, 570 172, 625 184" />
            <path d="M 310 320 C 312 255, 330 212, 370 175" />
          </g>
          <path
            d="M 92 286 C 155 252, 224 222, 290 194 C 325 178, 352 162, 372 149"
            fill="none"
            stroke="#d96b27"
            strokeWidth="3"
            strokeDasharray="7 7"
            strokeLinecap="round"
          />
          <g transform="translate(92, 286)">
            <circle r="6.5" fill="#141210" stroke="#f3ede4" strokeWidth="2.5" />
            <text x="16" y="4" fill="#f3ede4" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="500">
              Вход в Фатьяновский парк
            </text>
          </g>
          <text x="34" y="38" fill="#aba194" fontSize="13" fontFamily="Manrope, sans-serif">
            Фатьяновский парк · Вязники
          </text>
          <text
            x="194"
            y="214"
            fill="#aba194"
            fontSize="12"
            fontFamily="Manrope, sans-serif"
            transform="rotate(-22 194 214)"
          >
            Центральная аллея · 4 мин
          </text>
          <g transform="translate(402, 132)">
            <circle r="33" fill="#d96b27" fillOpacity="0.15" stroke="#d96b27" strokeOpacity="0.45" strokeWidth="1" />
            <circle r="18" fill="#26211d" stroke="#d96b27" strokeWidth="2.5" />
            <circle r="6" fill="#d96b27" />
            <rect
              x="28"
              y="-22"
              width="148"
              height="44"
              rx="6"
              fill="#141210"
              fillOpacity="0.94"
              stroke="#f3ede4"
              strokeOpacity="0.18"
            />
            <text x="41" y="-2" fill="#f3ede4" fontSize="15" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600">
              Кафе «Лён»
            </text>
            <text x="41" y="14" fill="#aba194" fontSize="11.5" fontFamily="Manrope, sans-serif">
              Круглый павильон
            </text>
          </g>
        </svg>
      </div>

      {/* Exact Address + Actions */}
      <div>
        <div className="flex items-center gap-2 text-xs text-[#aba194] mb-1.5">
          <MapPin className="h-3.5 w-3.5 text-[#d96b27]" aria-hidden="true" />
          <span>Адрес</span>
        </div>
        <p className="text-lg font-medium text-[#f3ede4]">{CAFE_PROFILE.addressFull}</p>

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#f3ede4] bg-[#d96b27] hover:bg-[#e57a35] rounded-md whitespace-nowrap btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3ede4] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Адрес скопирован</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Скопировать адрес</span>
              </>
            )}
          </button>

          <a
            href={CAFE_PROFILE.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#f3ede4] bg-[#26211d] hover:bg-[#322b25] border border-[#f3ede4]/15 rounded-md whitespace-nowrap btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27]"
          >
            <span>Открыть на карте</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Hours & Phone */}
      <div className="pt-5 border-t border-[#f3ede4]/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#aba194] mb-2">
            <Clock className="h-3.5 w-3.5 text-[#d96b27]" aria-hidden="true" />
            <span>Часы работы</span>
          </div>
          <p className="text-sm text-[#f3ede4] tabular-nums">
            Пн–Чт: {CAFE_PROFILE.hoursWeekdays}
          </p>
          <p className="mt-1 text-sm text-[#f3ede4] tabular-nums">
            Пт–Вс: {CAFE_PROFILE.hoursWeekend}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-2 text-xs text-[#aba194] mb-2">
            <Phone className="h-3.5 w-3.5 text-[#d96b27]" aria-hidden="true" />
            <span>Телефон</span>
          </div>
          <a
            href={CAFE_PROFILE.phoneHref}
            className="font-mono text-base text-[#f3ede4] hover:text-[#d96b27] transition-colors tabular-nums"
          >
            {CAFE_PROFILE.phoneDisplay}
          </a>
        </div>
      </div>

      {/* 3 walking landmarks */}
      <div className="pt-5 border-t border-[#f3ede4]/10 space-y-3.5">
        <p className="text-xs text-[#aba194]">Ориентиры от входа</p>
        {PARK_WAYFINDING_STEPS.map((item) => (
          <div key={item.step} className="flex gap-3">
            <span className="font-mono text-xs text-[#d96b27] tabular-nums pt-0.5">
              {item.step}.
            </span>
            <div>
              <p className="text-sm font-medium text-[#f3ede4]">{item.title}</p>
              <p className="mt-0.5 text-xs text-[#aba194] leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface KitchenSheetContentProps {
  onOpenMenuCategory: (category: MenuCategoryId) => void;
}

export function KitchenSheetContent({ onOpenMenuCategory }: KitchenSheetContentProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-[#aba194] leading-relaxed">
        В основе кухни «Льна» — живой дубовый дым, честные порции и локальные вкусы:
        брискет 14-часового томления, рёбра барбекю, бургеры, рамен, авторские коктейли,
        кофе и лимонады из местных ягод.
      </p>

      <div className="space-y-4">
        <button
          type="button"
          onClick={() => onOpenMenuCategory('mains')}
          className="group w-full overflow-hidden rounded-lg border border-[#f3ede4]/10 bg-[#1d1916] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27]"
        >
          <div className="aspect-[16/10] w-full overflow-hidden">
            <ResilientImage
              src={CAFE_ASSETS.foodBrisketRibs}
              alt="Брискет и рёбра барбекю на дубовых дровах"
              className="w-full h-full object-cover img-zoom"
            />
          </div>
          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-base font-medium text-[#f3ede4]">Брискет и рёбра из смокера</p>
              <p className="text-xs text-[#aba194] mt-0.5">Томление на дубовых дровах · Основные блюда</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#d96b27] shrink-0" aria-hidden="true" />
          </div>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onOpenMenuCategory('soups')}
            className="group overflow-hidden rounded-lg border border-[#f3ede4]/10 bg-[#1d1916] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ResilientImage
                src={CAFE_ASSETS.foodBurgerRamen}
                alt="Рамен и бургер"
                className="w-full h-full object-cover img-zoom"
              />
            </div>
            <div className="p-3.5">
              <p className="text-sm font-medium text-[#f3ede4]">Рамен и бургеры</p>
              <p className="text-xs text-[#aba194] mt-0.5">Супы и горячее</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenMenuCategory('drinks')}
            className="group overflow-hidden rounded-lg border border-[#f3ede4]/10 bg-[#1d1916] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ResilientImage
                src={CAFE_ASSETS.drinksCocktailsBerry}
                alt="Авторские коктейли и лимонады из местных ягод"
                className="w-full h-full object-cover img-zoom"
              />
            </div>
            <div className="p-3.5">
              <p className="text-sm font-medium text-[#f3ede4]">Коктейли и ягоды</p>
              <p className="text-xs text-[#aba194] mt-0.5">Напитки и кофе</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export function MusicSheetContent() {
  const [activeEventId, setActiveEventId] = useState(MUSIC_EVENTS[0].id);
  const activeEvent =
    MUSIC_EVENTS.find((ev) => ev.id === activeEventId) ?? MUSIC_EVENTS[0];

  return (
    <div className="space-y-6">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#f3ede4]/10 bg-[#1d1916]">
        <ResilientImage
          src={CAFE_ASSETS.musicEvening}
          alt="Живая акустическая музыка в кафе Лён"
          className="w-full h-full object-cover"
        />
      </div>

      <div
        role="tablist"
        aria-label="Программа живой музыки по дням"
        className="inline-flex items-center gap-1.5 p-1 bg-[#1f1b18] border border-[#f3ede4]/10 rounded-lg"
      >
        {MUSIC_EVENTS.map((ev) => {
          const isActive = ev.id === activeEvent.id;
          return (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveEventId(ev.id)}
              className={`min-h-[40px] px-4 py-1.5 text-sm font-medium rounded-md whitespace-nowrap btn-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] cursor-pointer ${
                isActive
                  ? 'bg-[#d96b27] text-[#f3ede4]'
                  : 'text-[#aba194] hover:text-[#f3ede4]'
              }`}
            >
              {ev.dayShort}
            </button>
          );
        })}
      </div>

      <div key={activeEvent.id} className="pt-4 border-t border-[#f3ede4]/12 fade-reveal">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#aba194]">
          <span className="inline-flex items-center gap-1.5">
            <Music className="h-4 w-4 text-[#d96b27]" aria-hidden="true" />
            <span>{activeEvent.genre}</span>
          </span>
          <span className="font-mono text-[#f3ede4] tabular-nums">
            {activeEvent.dateLabel}, {activeEvent.time}
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-medium text-[#f3ede4]">
          {activeEvent.artist}
        </h3>
        <p className="mt-2.5 text-sm text-[#aba194] leading-relaxed">
          {activeEvent.description}
        </p>
        <p className="mt-4 text-xs text-[#f3ede4]/75">{activeEvent.vibeNote}</p>
      </div>
    </div>
  );
}
