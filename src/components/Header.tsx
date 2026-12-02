import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { LanguageSelectorDropdown } from './LanguageSelectorDropdown';
import { useGlobalLanguage, useTranslatedText } from '../context/GlobalLanguageContext';
import {
  STATIC35_CODE_BY_GLOBAL_ID,
  buildFeelingsCleanPath
} from '../data/static35/static35Meta';
import { buildValentineCleanPath, ValentineLangCode } from '../data/valentineWeekMeta';

export type AppRoute =
  | 'home'
  | 'festival'
  | 'feelings'
  | 'valentine-week'
  | 'religious'
  | 'family-rituals'
  | 'zq-moments'
  | 'zq-mansoon-special'
  | 'zq-official'
  | 'public-wall'
  | 'favorites'
  | 'admin-zq'
  | 'shayari-detail'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'about'
  | 'contact'
  | 'not-found';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, category?: string, page?: number, staticLang?: ValentineLangCode) => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  favoritesCount?: number;
  activeCategory?: string;
}

export const EXACT_HOME_SEO_TITLE =
  'All in One Shayari Collection - Love, Sad, Festival, Diwali, Holi, Sanatan Hindu, Islamic Muslim & Hindi Urdu English Special Shayari | ZQ-FEELINGS - Dil Ki Awaaz';

export const EXACT_HOME_SEO_DESCRIPTION =
  '11,340+ Shayari — Love, Sad, Attitude, Dosti, Festival, Dharmik aur Sanskar jaise 204+ Categories me. 77 Languages aur 240+ Stylish Fonts ka support, jisme shayari ka font badal kar 1-click me Copy aur Audio sun sakte hain. WhatsApp, Instagram aur Facebook par turant share karein, ya sundar Photo Card banakar Download karein. Apna Moment (Apni Shayari Likhe) me apne jazbaat bayan karein aur ZQ Moments me yaadein sajayein — 100% Free!';

interface MenuNavItem {
  route: AppRoute;
  href: string;
  emoji: string;
  uiKey:
    | 'btnHome'
    | 'btnFeeling'
    | 'btnFestival'
    | 'navValentineWeek'
    | 'navReligious'
    | 'navFamilyRituals'
    | 'btnSpecialDays'
    | 'btnWriteShayari'
    | 'btnZqMoments'
    | 'btnPasandida'
    | 'navAbout'
    | 'navPrivacy'
    | 'navTerms'
    | 'navContact';
}

const MENU_NAV_ITEMS: ReadonlyArray<MenuNavItem> = [
  { route: 'home', href: '/', emoji: '🏠', uiKey: 'btnHome' },
  { route: 'feelings', href: '/feelings-shayari', emoji: '💗', uiKey: 'btnFeeling' },
  { route: 'festival', href: '/festival-shayari', emoji: '🎉', uiKey: 'btnFestival' },
  { route: 'valentine-week', href: '/valentine-week', emoji: '🌹', uiKey: 'navValentineWeek' },
  { route: 'religious', href: '/religious/sanatan-hindu', emoji: '🙏', uiKey: 'navReligious' },
  { route: 'family-rituals', href: '/newborn-babies-shayari/', emoji: '👶', uiKey: 'navFamilyRituals' },
  { route: 'zq-mansoon-special', href: '/12-months-special-days-shayari', emoji: '📅', uiKey: 'btnSpecialDays' },
  { route: 'public-wall', href: '/apni-shayari-likhe', emoji: '✍️', uiKey: 'btnWriteShayari' },
  { route: 'zq-moments', href: '/zq-moments', emoji: '📸', uiKey: 'btnZqMoments' },
  { route: 'favorites', href: '/pasandida-shayari', emoji: '❤️', uiKey: 'btnPasandida' },
  { route: 'about', href: '/about-us', emoji: 'ℹ️', uiKey: 'navAbout' },
  { route: 'privacy', href: '/privacy-policy', emoji: '🛡️', uiKey: 'navPrivacy' },
  { route: 'terms', href: '/terms-and-conditions', emoji: '📄', uiKey: 'navTerms' },
  { route: 'contact', href: '/contact-us', emoji: '✉️', uiKey: 'navContact' }
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  searchQuery = '',
  onSearchChange,
  favoritesCount = 0,
  activeCategory
}) => {
  const { globalLanguage, ui, isRtl } = useGlobalLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('zq_dark_mode') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('zq_dark_mode', isDarkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDarkMode]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(route);
  };

  const fullHomeDescription = useTranslatedText(EXACT_HOME_SEO_DESCRIPTION);
  const translatedDesktopSeoTitle = useTranslatedText(
    'ऑल इन वन शायरी कलेक्शन - लव, सैड, फेस्टिवल, दिवाली, होली, सनातन हिंदू, इस्लामिक मुस्लिम व हिंदी उर्दू इंग्लिश स्पेशल शायरी | ZQ-FEELINGS - दिल की आवाज़',
    EXACT_HOME_SEO_TITLE
  );
  const desktopHeroTitle =
    globalLanguage === 'default' || globalLanguage === 'hinglish'
      ? EXACT_HOME_SEO_TITLE
      : translatedDesktopSeoTitle;

  return (
    <header className="w-full max-w-full border-b border-[#ffe4e8] bg-white shadow-xs">
      {/* STICKY TOP NAVIGATION BAR ONLY: LOGO + 1 LANGUAGE SELECTOR + SEARCH BAR + FAVORITES + MENU BUTTON */}
      <div className="sticky top-0 z-50 w-full max-w-full border-b border-[#fff0f3] bg-white/95 shadow-2xs">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3"
        >
          {/* Left: Back to Home (on subpages) + Clickable ZQ FEELINGS Logo + THE ONLY 1 LANGUAGE BUTTON */}
          <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2.5 w-full sm:w-auto min-w-0 max-w-full">
            <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
              {currentRoute !== 'home' && (
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="min-h-[34px] sm:min-h-[40px] inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-[#fff0f3] hover:bg-[#d94f70] text-[#d94f70] hover:text-white border border-[#ffe4e8] text-[12px] sm:text-[14px] font-extrabold transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">{ui.btnHome}</span>
                </a>
              )}

              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'home')}
                aria-label="ZQ FEELINGS - Dil Ki Awaaz | Best New Shayari 2026"
                className="inline-flex items-center gap-1.5 sm:gap-2 select-none cursor-pointer group min-w-0"
              >
                <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full btn-glossy-pink border border-[#ffe4e8] flex items-center justify-center text-white shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                  <Heart className="w-3 h-3 sm:w-4 sm:h-4 fill-white text-white" />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="zq-feelings-logo text-[15px] sm:text-[22px] font-black text-[#d94f70] leading-tight whitespace-nowrap">
                    ZQ FEELINGS
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#d94f70] leading-tight hidden sm:block">
                    Dil Ki Awaaz
                  </span>
                </span>
              </a>
            </div>

            {/* THE ONLY 1 LANGUAGE BUTTON ON THE ENTIRE WEBSITE */}
            <LanguageSelectorDropdown />
          </div>

          {/* Center: Live Global Search Bar */}
          {onSearchChange && (
            <div className="order-3 sm:order-2 w-full sm:flex-1 sm:max-w-md min-w-0">
              <div className="relative flex items-center w-full">
                <Search className="w-4 h-4 text-[#d94f70] absolute left-3 sm:left-3.5 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchPlaceholder}
                  className="w-full min-h-[36px] sm:min-h-[42px] pl-9 sm:pl-10 pr-8 sm:pr-9 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl bg-[#fff8f9] border border-[#ffd6df] focus:border-[#d94f70] focus:bg-white focus:outline-none text-[13px] sm:text-[15px] font-semibold text-slate-900 placeholder:text-slate-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 p-1 rounded-full text-slate-400 hover:text-[#d94f70] hover:bg-[#fff0f3] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Right: Favorites + Dark Mode + Menu Toggle Button */}
          <div className="order-2 sm:order-3 flex items-center gap-1.5 sm:gap-2">
            <a
              href="/pasandida-shayari"
              onClick={(e) => handleLinkClick(e, 'favorites')}
              title={ui.btnPasandida}
              className="min-h-[34px] sm:min-h-[42px] inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-[#fff8f9] hover:bg-[#fff0f3] border border-[#ffe4e8] text-[#d94f70] text-[12px] sm:text-[14px] font-extrabold transition-colors cursor-pointer tabular-nums"
            >
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#d94f70] text-[#d94f70]" />
              <span>{favoritesCount}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label={isDarkMode ? ui.lightModeLabel : ui.darkModeLabel}
              title={isDarkMode ? ui.lightModeLabel : ui.darkModeLabel}
              className="min-h-[34px] min-w-[34px] sm:min-h-[42px] sm:min-w-[42px] inline-flex items-center justify-center p-1.5 sm:p-2 rounded-xl sm:rounded-2xl bg-[#fff8f9] hover:bg-[#fff0f3] border border-[#ffe4e8] text-[#d94f70] transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={ui.menuLabel}
              className={`min-h-[34px] sm:min-h-[42px] inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl border text-[12px] sm:text-[14px] font-extrabold transition-colors cursor-pointer ${
                menuOpen
                  ? 'bg-[#d94f70] text-white border-[#d94f70]'
                  : 'bg-[#fff8f9] text-slate-800 border-[#ffd6df] hover:border-[#d94f70] hover:text-[#d94f70]'
              }`}
            >
              {menuOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              <span>{ui.menuLabel}</span>
            </button>
          </div>
        </div>

        {/* Expandable Quick Navigation Menu Drawer */}
        {menuOpen && (
          <nav
            aria-label="Main Website Menu"
            className="border-t border-[#ffe4e8] bg-[#fff8f9] px-4 sm:px-6 lg:px-8 py-4 shadow-md max-h-[70vh] overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {MENU_NAV_ITEMS.map((item) => {
                const active = currentRoute === item.route;
                const uiLabel = ui[item.uiKey];
                const label = uiLabel.startsWith(item.emoji) ? uiLabel : `${item.emoji} ${uiLabel}`;

                const activeStaticCode =
                  globalLanguage !== 'default'
                    ? STATIC35_CODE_BY_GLOBAL_ID[globalLanguage] || 'hi'
                    : 'hi';
                const localizedHref =
                  item.route === 'feelings'
                    ? buildFeelingsCleanPath('all', activeStaticCode, 1, false)
                    : item.route === 'valentine-week'
                      ? buildValentineCleanPath(undefined, activeStaticCode, false)
                      : item.href;

                return (
                  <a
                    key={item.route}
                    href={localizedHref}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-[14px] font-extrabold flex items-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#d94f70] text-white border-[#d94f70]'
                        : 'bg-white text-slate-800 border-[#ffd6df] hover:border-[#d94f70] hover:text-[#d94f70]'
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>

      {/* HOMEPAGE HERO (SCROLLS NORMALLY SO MOBILE NEVER GETS STUCK): 1. TITLE -> 2. DESCRIPTION */}
      {currentRoute === 'home' && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="relative z-20 w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-3 sm:pt-6 sm:pb-6 space-y-2 sm:space-y-4 overflow-x-hidden"
        >
          {/* 1. VERY TOP — SHORT ON MOBILE, EXACT SEO TITLE ON DESKTOP */}
          <div className="text-center max-w-5xl mx-auto">
            <h1 className="text-[17px] sm:text-[26px] md:text-[30px] font-extrabold tracking-tight text-[#991B1B] leading-[1.3] sm:leading-[1.4]">
              <span className="sm:hidden">{ui.heroTitle}</span>
              <span className="hidden sm:inline">{desktopHeroTitle}</span>
            </h1>
          </div>

          {/* 2. JUST BELOW TITLE — 2-LINE EXPANDABLE ON MOBILE, EXACT FULL DESCRIPTION ON DESKTOP */}
          <div className="max-w-5xl mx-auto bg-[#fff8f9] border sm:border-2 border-[#ffd6df] rounded-xl sm:rounded-2xl px-3.5 py-2 sm:px-8 sm:py-5 text-center shadow-2xs">
            <div className="sm:hidden">
              {isDescExpanded ? (
                <p className="text-[12.5px] font-medium text-slate-900 leading-[1.45]">
                  {fullHomeDescription}
                </p>
              ) : (
                <div className="space-y-1.5 text-center">
                  <p className="text-[13px] font-bold text-[#9f1239] leading-[1.35]">
                    {ui.heroShortDesc}
                  </p>
                  <p className="text-[12.5px] font-extrabold leading-[1.5] flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                    <span className="text-[#d94f70]">{ui.heroStatShayari}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-[#7c3aed]">{ui.heroStatLanguages}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-[#059669]">{ui.heroStatCategories}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-[#d97706]">{ui.heroStatFonts}</span>
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsDescExpanded((prev) => !prev)}
                className="mt-1.5 inline-block text-[12px] font-extrabold text-[#d94f70] underline cursor-pointer"
              >
                {isDescExpanded ? ui.showLessBtn : ui.readMoreBtn}
              </button>
            </div>

            <p className="hidden sm:block text-[18px] font-medium text-slate-900 leading-[1.8]">
              {fullHomeDescription}
            </p>
          </div>

          {/* 3. TWO QUICK ACCESS BUTTONS JUST BELOW MAIN DESCRIPTION */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 max-w-5xl mx-auto">
            <a
              href="/christmas-shayari"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('festival', 'christmas');
              }}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-emerald-600 hover:from-red-700 hover:to-emerald-700 text-white text-[15px] sm:text-[16px] font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-105"
            >
              <span>🎄 Christmas Day Shayari</span>
            </a>

            <a
              href="/new-year-shayari"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('festival', 'new-year');
              }}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-blue-600 hover:from-amber-600 hover:to-blue-700 text-white text-[15px] sm:text-[16px] font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer transition-transform hover:scale-105"
            >
              <span>🎉 New Year Shayari 2027</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
