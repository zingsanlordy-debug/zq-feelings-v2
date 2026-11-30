import {
  ValentineBaseShayari,
  ValentineLangCode
} from './valentineWeekMeta';
import { VALENTINE_TITLES_INLINE } from './valentineTitlesInline';
import { convertHindiTitleToHinglish } from '../utils/globalTranslations';

export type StaticLangMap = Record<string, readonly [string, string]>;
export type StaticTitleMap = Record<string, string>;

const loadedLanguageMaps = new Map<ValentineLangCode, StaticLangMap>();
const loadedTitleMaps = new Map<ValentineLangCode, StaticTitleMap>();
const inflightPackPromises = new Map<string, Promise<void>>();

const BASE_INLINE_LANGS = new Set<ValentineLangCode>([
  'hi',
  'hi-Latn',
  'en-US',
  'en-GB',
  'bho',
  'bgc'
]);

const INDIC_1_LANGS = new Set<ValentineLangCode>(['ta', 'te', 'kn', 'ml', 'mr']);
const INDIC_2_LANGS = new Set<ValentineLangCode>(['gu', 'bn', 'pa', 'or', 'as', 'ur', 'ne']);
const GLOBAL_1_LANGS = new Set<ValentineLangCode>(['es', 'pt', 'fr', 'de', 'it', 'nl', 'pl']);
const GLOBAL_2_LANGS = new Set<ValentineLangCode>(['ja', 'ko', 'zh-CN', 'th', 'vi', 'id', 'tl']);
const GLOBAL_3_LANGS = new Set<ValentineLangCode>(['ar', 'fa', 'tr', 'ru']);

function registerPackData(
  packRecord: Record<string, Record<string, readonly [string, string]>>,
  titleRecord?: Record<string, Record<string, string>>
): void {
  for (const [langKey, entries] of Object.entries(packRecord)) {
    loadedLanguageMaps.set(langKey as ValentineLangCode, entries);
  }
  if (titleRecord) {
    for (const [langKey, titles] of Object.entries(titleRecord)) {
      loadedTitleMaps.set(langKey as ValentineLangCode, titles);
    }
  }
}

function capFirstTitle(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

/**
 * Loads the pre-translated static bundle (lines + titles) for `lang` from local code-split chunks.
 * Makes ZERO external API or machine-translation calls at runtime.
 */
export async function ensureValentineLanguageLoaded(lang: ValentineLangCode): Promise<void> {
  if (
    BASE_INLINE_LANGS.has(lang) ||
    (loadedLanguageMaps.has(lang) && loadedTitleMaps.has(lang))
  ) {
    return;
  }

  let packKey = '';
  let loader: (() => Promise<void>) | null = null;

  if (INDIC_1_LANGS.has(lang)) {
    packKey = 'indic1';
    loader = async () => {
      const [mod, titleMod] = await Promise.all([
        import('./valentineWeekIndic1'),
        import('./valentineTitlesIndic1')
      ]);
      registerPackData(mod.VALENTINE_PACK_INDIC_1, titleMod.VALENTINE_TITLES_INDIC_1);
    };
  } else if (INDIC_2_LANGS.has(lang)) {
    packKey = 'indic2';
    loader = async () => {
      const [mod, titleMod] = await Promise.all([
        import('./valentineWeekIndic2'),
        import('./valentineTitlesIndic2')
      ]);
      registerPackData(mod.VALENTINE_PACK_INDIC_2, titleMod.VALENTINE_TITLES_INDIC_2);
    };
  } else if (GLOBAL_1_LANGS.has(lang)) {
    packKey = 'global1';
    loader = async () => {
      const [mod, titleMod] = await Promise.all([
        import('./valentineWeekGlobal1'),
        import('./valentineTitlesGlobal1')
      ]);
      registerPackData(mod.VALENTINE_PACK_GLOBAL_1, titleMod.VALENTINE_TITLES_GLOBAL_1);
    };
  } else if (GLOBAL_2_LANGS.has(lang)) {
    packKey = 'global2';
    loader = async () => {
      const [mod, titleMod] = await Promise.all([
        import('./valentineWeekGlobal2'),
        import('./valentineTitlesGlobal2')
      ]);
      registerPackData(mod.VALENTINE_PACK_GLOBAL_2, titleMod.VALENTINE_TITLES_GLOBAL_2);
    };
  } else if (GLOBAL_3_LANGS.has(lang)) {
    packKey = 'global3';
    loader = async () => {
      const [mod, titleMod] = await Promise.all([
        import('./valentineWeekGlobal3'),
        import('./valentineTitlesGlobal3')
      ]);
      registerPackData(mod.VALENTINE_PACK_GLOBAL_3, titleMod.VALENTINE_TITLES_GLOBAL_3);
    };
  }

  if (!loader) return;

  const existingPromise = inflightPackPromises.get(packKey);
  if (existingPromise) {
    await existingPromise;
    return;
  }

  const promise = loader().finally(() => {
    inflightPackPromises.delete(packKey);
  });
  inflightPackPromises.set(packKey, promise);
  await promise;
}

export function isValentineLanguageReady(lang: ValentineLangCode): boolean {
  return (
    BASE_INLINE_LANGS.has(lang) ||
    (loadedLanguageMaps.has(lang) && loadedTitleMaps.has(lang))
  );
}

/**
 * Synchronously resolves ONLY the selected language's couplet lines for a Valentine shayari.
 */
export function getValentineShayariLines(
  item: ValentineBaseShayari,
  lang: ValentineLangCode
): readonly string[] {
  switch (lang) {
    case 'hi':
      return item.hi;
    case 'hi-Latn':
      return item['hi-Latn'];
    case 'en-US':
      return item['en-US'];
    case 'en-GB':
      return item['en-GB'];
    case 'bho':
      return item.bho;
    case 'bgc':
      return item.bgc;
    default: {
      const pack = loadedLanguageMaps.get(lang);
      const found = pack?.[item.id];
      if (found && found.length > 0) {
        return found;
      }
      return lang.startsWith('en') ? item['en-US'] : item.hi;
    }
  }
}

/**
 * Synchronously resolves ONLY the selected language's pre-translated card title for a Valentine shayari.
 */
export function getValentineShayariTitle(
  item: ValentineBaseShayari,
  lang: ValentineLangCode
): string {
  switch (lang) {
    case 'hi':
      return item.titleHindi;
    case 'hi-Latn':
      return convertHindiTitleToHinglish(item.titleHindi);
    case 'en-US':
    case 'en-GB':
      return capFirstTitle(item.title);
    case 'bho':
      return VALENTINE_TITLES_INLINE.bho?.[item.id] || item.titleHindi;
    case 'bgc':
      return VALENTINE_TITLES_INLINE.bgc?.[item.id] || item.titleHindi;
    default: {
      const titlePack = loadedTitleMaps.get(lang);
      const found = titlePack?.[item.id];
      if (found && found.trim()) {
        return found;
      }
      return lang.startsWith('en') ? capFirstTitle(item.title) : item.titleHindi;
    }
  }
}
