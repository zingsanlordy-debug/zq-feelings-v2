import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  GlobalLanguageId,
  GlobalLanguageOption,
  GLOBAL_LANGUAGES,
  UI_TRANSLATIONS,
  UiStrings,
  getSyncTranslation,
  convertHindiToHinglish,
  requestDynamicTranslation,
  detectDeviceGlobalLanguage
} from '../utils/globalTranslations';
import { LanguageType } from '../types/shayari';
import {
  STATIC35_GLOBAL_ID_BY_CODE,
  parseStatic35LangToken
} from '../data/static35/static35Meta';

const GLOBAL_LANG_STORAGE_KEY = 'zq_global_language_v1';

const VALID_LANGUAGE_IDS = new Set<string>([
  'default',
  ...GLOBAL_LANGUAGES.map((l) => l.id)
]);

interface GlobalLanguageContextValue {
  globalLanguage: GlobalLanguageId;
  setGlobalLanguage: (lang: GlobalLanguageId) => void;
  activeLanguageOption: GlobalLanguageOption;
  ui: UiStrings;
  isRtl: boolean;
  speechLangCode: string;
}

const GlobalLanguageContext = createContext<GlobalLanguageContextValue>({
  globalLanguage: 'default',
  setGlobalLanguage: () => {},
  activeLanguageOption: GLOBAL_LANGUAGES[0],
  ui: UI_TRANSLATIONS.default,
  isRtl: false,
  speechLangCode: 'hi-IN'
});

function extractLanguageFromPathOrQuery(): GlobalLanguageId | null {
  if (typeof window === 'undefined') return null;
  try {
    if (window.location?.search) {
      const searchParams = new URLSearchParams(window.location.search);
      const langParam = searchParams.get('lang')?.toLowerCase().trim();
      if (langParam) {
        const matched = GLOBAL_LANGUAGES.find(
          (l) => l.id === langParam || l.apiCode.toLowerCase() === langParam
        );
        if (matched) return matched.id;
        const tokenCode = parseStatic35LangToken(langParam);
        if (tokenCode && STATIC35_GLOBAL_ID_BY_CODE[tokenCode]) {
          return STATIC35_GLOBAL_ID_BY_CODE[tokenCode];
        }
      }
    }

    const rawPath = (window.location?.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
    const cleanPath = rawPath.replace(/\/page\/\d+$/, '') || '/';
    const segs = cleanPath.split('/').filter(Boolean);

    if (segs.length >= 2) {
      const s0 = segs[0];
      if (
        s0 !== 'feelings' &&
        s0 !== 'religious' &&
        s0 !== 'family-rituals' &&
        s0 !== 'valentine-week' &&
        s0 !== 'maafi' &&
        s0 !== 'shayari'
      ) {
        const prefixCode = parseStatic35LangToken(s0);
        if (prefixCode && STATIC35_GLOBAL_ID_BY_CODE[prefixCode]) {
          return STATIC35_GLOBAL_ID_BY_CODE[prefixCode];
        }
      }
    }

    if (segs[0] === 'feelings-shayari') {
      if (segs.length === 1) return 'hindi';
      const token = parseStatic35LangToken(segs[1]);
      if (token && STATIC35_GLOBAL_ID_BY_CODE[token]) {
        return STATIC35_GLOBAL_ID_BY_CODE[token];
      }
      return 'hindi';
    }

    if (segs[0] === 'valentine-week') {
      if (segs.length === 1) return 'hindi';
      if (segs.length === 2) {
        const token = parseStatic35LangToken(segs[1]);
        if (token && STATIC35_GLOBAL_ID_BY_CODE[token]) {
          return STATIC35_GLOBAL_ID_BY_CODE[token];
        }
        return 'hindi';
      }
      const token = parseStatic35LangToken(segs[2]);
      if (token && STATIC35_GLOBAL_ID_BY_CODE[token]) {
        return STATIC35_GLOBAL_ID_BY_CODE[token];
      }
      return 'hindi';
    }

    if (segs[0] === 'feelings' || segs[0] === 'maafi') {
      if (segs.length >= 3) {
        const token = parseStatic35LangToken(segs[2]);
        if (token && STATIC35_GLOBAL_ID_BY_CODE[token]) {
          return STATIC35_GLOBAL_ID_BY_CODE[token];
        }
      }
      return 'hindi';
    }

    if (
      segs[0] === 'diwali-shayari' ||
      segs[0] === 'christmas-shayari' ||
      segs[0] === 'new-year-shayari'
    ) {
      if (segs.length >= 2) {
        const token = parseStatic35LangToken(segs[1]);
        if (token && STATIC35_GLOBAL_ID_BY_CODE[token]) {
          return STATIC35_GLOBAL_ID_BY_CODE[token];
        }
      }
      return 'hindi';
    }

    if (segs.length >= 2) {
      const tailToken = parseStatic35LangToken(segs[segs.length - 1]);
      if (tailToken && STATIC35_GLOBAL_ID_BY_CODE[tailToken]) {
        return STATIC35_GLOBAL_ID_BY_CODE[tailToken];
      }
    }

    for (const seg of segs) {
      const matched = GLOBAL_LANGUAGES.find(
        (l) => seg === l.id || seg === l.apiCode.toLowerCase()
      );
      if (matched) return matched.id;
    }
  } catch {
    // ignore
  }
  return null;
}

export const GlobalLanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [globalLanguage, setGlobalLanguageState] = useState<GlobalLanguageId>(() => {
    // 1st Priority: URL language (/ta/, /ur/, etc.)
    const fromUrl = extractLanguageFromPathOrQuery();
    if (fromUrl) return fromUrl;

    // 2nd Priority: Saved user preference in localStorage
    try {
      const saved = window.localStorage.getItem(GLOBAL_LANG_STORAGE_KEY);
      if (saved && VALID_LANGUAGE_IDS.has(saved)) {
        return saved as GlobalLanguageId;
      }
    } catch {
      // ignore storage read error
    }

    // 3rd Priority: Mobile / Browser language auto-detection (77 languages)
    const detected = detectDeviceGlobalLanguage();
    if (detected && VALID_LANGUAGE_IDS.has(detected) && detected !== 'hinglish') {
      return detected;
    }

    // 4th Priority: English fallback
    return 'english';
  });

  useEffect(() => {
    const handleUrlChange = () => {
      const fromUrl = extractLanguageFromPathOrQuery();
      if (fromUrl) {
        setGlobalLanguageState((prev) => (prev !== fromUrl ? fromUrl : prev));
      }
    };
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const setGlobalLanguage = (nextLang: GlobalLanguageId) => {
    setGlobalLanguageState(nextLang);
    try {
      window.localStorage.setItem(GLOBAL_LANG_STORAGE_KEY, nextLang);
    } catch {
      // ignore storage write error
    }
  };

  const activeLanguageOption = useMemo(
    () => {
      const targetId = globalLanguage === 'default' ? 'hinglish' : globalLanguage;
      return (
        GLOBAL_LANGUAGES.find((l) => l.id === targetId) ||
        GLOBAL_LANGUAGES.find((l) => l.id === 'hinglish') ||
        GLOBAL_LANGUAGES[0]
      );
    },
    [globalLanguage]
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = activeLanguageOption?.apiCode || 'hi';
    }
  }, [activeLanguageOption]);

  const value = useMemo<GlobalLanguageContextValue>(() => {
    const uiKey = globalLanguage === 'default' ? 'hinglish' : globalLanguage;
    const ui = UI_TRANSLATIONS[uiKey] || UI_TRANSLATIONS.hinglish || UI_TRANSLATIONS.default;
    return {
      globalLanguage,
      setGlobalLanguage,
      activeLanguageOption,
      ui,
      isRtl: Boolean(activeLanguageOption?.rtl),
      speechLangCode: activeLanguageOption?.speechLang || 'hi-IN'
    };
  }, [globalLanguage, activeLanguageOption]);

  return (
    <GlobalLanguageContext.Provider value={value}>
      {children}
    </GlobalLanguageContext.Provider>
  );
};

export function useGlobalLanguage(): GlobalLanguageContextValue {
  return useContext(GlobalLanguageContext);
}

/**
 * Translates a single dynamic string (e.g., shayari title, category name, day name)
 * into the active global language with 0ms cache lookup + 30ms micro-batched fetch.
 */
export function useTranslatedText(
  sourceHindiOrText: string,
  englishFallback?: string
): string {
  const { globalLanguage } = useGlobalLanguage();

  const syncValue = getSyncTranslation(sourceHindiOrText, englishFallback, globalLanguage);
  const [translated, setTranslated] = useState<string>(syncValue ?? sourceHindiOrText);

  useEffect(() => {
    let cancelled = false;
    const immediate = getSyncTranslation(sourceHindiOrText, englishFallback, globalLanguage);
    if (immediate !== null) {
      setTranslated(immediate);
      return;
    }

    setTranslated(sourceHindiOrText);
    void requestDynamicTranslation(sourceHindiOrText, globalLanguage, englishFallback)
      .then((res) => {
        if (!cancelled) {
          setTranslated(res);
        }
      })
      .catch(() => {
        // ignore network error
      });

    return () => {
      cancelled = true;
    };
  }, [sourceHindiOrText, englishFallback, globalLanguage]);

  return syncValue ?? translated;
}

/**
 * Translates multi-line Shayari poetry with full stanza context across all 35 languages (15 Indian + 20 Global).
 */
export function useTranslatedShayariLines(
  linesHindi: string[],
  linesEnglish?: string[],
  linesHinglish?: string[],
  legacyCardLanguage: LanguageType = 'hindi',
  linesUrdu?: string[]
): { lines: string[]; languageBadge: string; isRtl: boolean } {
  const { globalLanguage, activeLanguageOption, isRtl } = useGlobalLanguage();

  const safeLinesHindi = Array.isArray(linesHindi) ? linesHindi : [];
  const joinedHindi = useMemo(() => safeLinesHindi.join('\n'), [safeLinesHindi]);
  const joinedEnglish = useMemo(
    () => (linesEnglish && linesEnglish.length > 0 ? linesEnglish.join('\n') : undefined),
    [linesEnglish]
  );

  const syncStanza = useMemo(() => {
    if (globalLanguage === 'default' || globalLanguage === 'hinglish') {
      if (linesHinglish && linesHinglish.length > 0) {
        return linesHinglish.join('\n');
      }
      return getSyncTranslation(joinedHindi, joinedEnglish, 'hinglish');
    }
    if (
      (globalLanguage === 'english' || globalLanguage === 'english-uk') &&
      linesEnglish &&
      linesEnglish.length > 0 &&
      !linesEnglish.some((l) => l.includes('— (') || l.includes('Sweet whispers of eternal love'))
    ) {
      return linesEnglish.join('\n');
    }
    if (globalLanguage === 'urdu' && linesUrdu && linesUrdu.length > 0) {
      return linesUrdu.join('\n');
    }
    if (globalLanguage === 'hindi') {
      return joinedHindi;
    }
    return getSyncTranslation(joinedHindi, joinedEnglish, globalLanguage);
  }, [globalLanguage, linesUrdu, linesHinglish, linesEnglish, joinedHindi, joinedEnglish]);

  const fallbackText =
    globalLanguage === 'hindi' || globalLanguage === 'hinglish' || globalLanguage === 'default'
      ? joinedHindi
      : (joinedEnglish || joinedHindi);

  const [asyncStanza, setAsyncStanza] = useState<string>(syncStanza ?? fallbackText);

  useEffect(() => {
    let cancelled = false;
    if (syncStanza !== null) {
      setAsyncStanza(syncStanza);
      return;
    }

    setAsyncStanza(fallbackText);
    void requestDynamicTranslation(joinedHindi, globalLanguage, joinedEnglish)
      .then((res) => {
        if (!cancelled) {
          setAsyncStanza(res);
        }
      })
      .catch(() => {
        // ignore network error
      });

    return () => {
      cancelled = true;
    };
  }, [syncStanza, joinedHindi, joinedEnglish, globalLanguage, fallbackText]);

  const finalStanza = syncStanza ?? asyncStanza;
  const lines = useMemo(
    () =>
      finalStanza
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.length > 0),
    [finalStanza]
  );

  const languageBadge = useMemo(() => {
    if (activeLanguageOption) {
      return `${activeLanguageOption.flag} ${activeLanguageOption.nativeLabel}`;
    }
    if (legacyCardLanguage === 'urdu') return '☪️ اردو (Urdu)';
    if (legacyCardLanguage === 'english') return '🇬🇧 English';
    if (legacyCardLanguage === 'hinglish') return '💬 Hinglish';
    return '🇮🇳 हिन्दी';
  }, [activeLanguageOption, legacyCardLanguage]);

  const cardIsRtl = isRtl || (globalLanguage === 'default' && legacyCardLanguage === 'urdu');

  return { lines: lines.length > 0 ? lines : linesHindi, languageBadge, isRtl: cardIsRtl };
}

/**
 * Helper inline component for translating category names, month names, or labels inside .map() loops.
 */
export const TranslatedText: React.FC<{
  text: string;
  english?: string;
  defaultDisplay?: string;
}> = ({ text, english, defaultDisplay }) => {
  const { globalLanguage } = useGlobalLanguage();
  const isHinglishMode = globalLanguage === 'default' || globalLanguage === 'hinglish';
  const fallback = english || defaultDisplay;
  const translated = useTranslatedText(text, fallback);
  const source = defaultDisplay || text;
  const hinglishText = /[\u0900-\u097F]/.test(source) ? convertHindiToHinglish(source) : source;

  if (isHinglishMode) {
    return <>{hinglishText}</>;
  }
  return <>{translated}</>;
};
