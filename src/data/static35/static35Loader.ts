import { Shayari } from '../../types/shayari';
import { ValentineLangCode } from '../valentineWeekMeta';
import {
  STATIC35_CATEGORY_HEADINGS,
  STATIC35_INLINE_TITLES
} from './static35TitlesBase';
import { DIWALI_35_PACKS } from './diwali35Data';
import { convertHindiTitleToHinglish } from '../../utils/globalTranslations';

export type Static35EntryTuple = readonly [string, ...string[]];
export type Static35LangMap = Record<string, Static35EntryTuple>;

const loadedLanguageMaps = new Map<ValentineLangCode, Static35LangMap>();
const inflightPackPromises = new Map<string, Promise<void>>();

const BASE_INLINE_LANGS = new Set<ValentineLangCode>(['hi', 'hi-Latn', 'en-US']);
const STATIC35_PACK_LANGS = new Set<ValentineLangCode>([
  'bho', 'bgc', 'en-GB',
  'ta', 'te', 'kn', 'ml', 'mr',
  'gu', 'bn', 'pa', 'or', 'as', 'ur', 'ne',
  'es', 'pt', 'fr', 'de', 'it', 'nl', 'pl',
  'ja', 'ko', 'zh-CN', 'th', 'vi', 'id', 'tl',
  'ar', 'fa', 'tr', 'ru'
]);

async function fetchAndDecompressStatic35Pack(lang: ValentineLangCode): Promise<Static35LangMap> {
  const res = await fetch(`/static35/${encodeURIComponent(lang)}.bin`);
  if (!res.ok) {
    throw new Error(`Failed to load static35 pack for ${lang}: HTTP ${res.status}`);
  }
  const buf = await res.arrayBuffer();
  if (typeof DecompressionStream !== 'undefined') {
    const ds = new DecompressionStream('gzip');
    const decompressedStream = new Blob([buf]).stream().pipeThrough(ds);
    return (await new Response(decompressedStream).json()) as Static35LangMap;
  }
  return JSON.parse(new TextDecoder().decode(buf)) as Static35LangMap;
}

/**
 * Loads the pre-translated static bundle for `lang` from per-language compressed static assets.
 * Makes ZERO external API or machine-translation calls at runtime.
 */
export async function ensureStatic35LanguageLoaded(lang: ValentineLangCode): Promise<void> {
  if (BASE_INLINE_LANGS.has(lang) || loadedLanguageMaps.has(lang)) {
    return;
  }
  if (!STATIC35_PACK_LANGS.has(lang)) {
    return;
  }

  const existingPromise = inflightPackPromises.get(lang);
  if (existingPromise) {
    await existingPromise;
    return;
  }

  const promise = fetchAndDecompressStatic35Pack(lang)
    .then((entries) => {
      loadedLanguageMaps.set(lang, entries);
    })
    .catch((err) => {
      console.warn(`[static35Loader] Unable to load pack for ${lang}:`, err);
    })
    .finally(() => {
      inflightPackPromises.delete(lang);
    });
  inflightPackPromises.set(lang, promise);
  await promise;
}

export function isStatic35LanguageReady(lang: ValentineLangCode): boolean {
  return BASE_INLINE_LANGS.has(lang) || loadedLanguageMaps.has(lang);
}

/**
 * Synchronously resolves ONLY the selected language's pre-translated poetry lines.
 * Zero live API calls.
 */
export function getStatic35ShayariLines(
  shayari: Shayari,
  lang: ValentineLangCode
): readonly string[] {
  if (shayari.id.startsWith('diwali-')) {
    const dTuple = DIWALI_35_PACKS[lang]?.[shayari.id];
    if (dTuple && dTuple.length > 1) {
      return dTuple.slice(1);
    }
  }

  const hiLines =
    shayari.linesHindi && shayari.linesHindi.length > 0 ? shayari.linesHindi : shayari.lines;
  const enLines =
    shayari.linesEnglish && shayari.linesEnglish.length > 0 ? shayari.linesEnglish : hiLines;
  const hinglishLines =
    shayari.linesHinglish && shayari.linesHinglish.length > 0 ? shayari.linesHinglish : hiLines;

  switch (lang) {
    case 'hi':
      return hiLines;
    case 'hi-Latn':
      return hinglishLines;
    case 'en-US':
      return enLines;
    default: {
      const pack = loadedLanguageMaps.get(lang);
      const tuple = pack?.[shayari.id];
      if (tuple && tuple.length > 1) {
        return tuple.slice(1);
      }
      return lang.startsWith('en') ? enLines : hiLines;
    }
  }
}

/**
 * Synchronously resolves ONLY the selected language's pre-translated shayari title.
 * Zero live API calls.
 */
export function getStatic35ShayariTitle(
  shayari: Shayari,
  lang: ValentineLangCode
): string {
  if (shayari.id.startsWith('diwali-')) {
    const dTuple = DIWALI_35_PACKS[lang]?.[shayari.id];
    if (dTuple && dTuple[0]) {
      return dTuple[0];
    }
  }

  if (lang === 'hi') {
    return shayari.title;
  }
  const inlinePair = STATIC35_INLINE_TITLES[shayari.id];
  if (lang === 'en-US') {
    return inlinePair?.[0] || shayari.titleEnglish || shayari.title;
  }
  if (lang === 'hi-Latn') {
    return inlinePair?.[1] || convertHindiTitleToHinglish(shayari.title);
  }
  const pack = loadedLanguageMaps.get(lang);
  const tuple = pack?.[shayari.id];
  if (tuple && tuple[0]) {
    return tuple[0];
  }
  return lang.startsWith('en') ? inlinePair?.[0] || shayari.title : shayari.title;
}

export function hasStatic35CategoryHeading(
  catKey: string,
  lang: ValentineLangCode
): boolean {
  return Boolean(STATIC35_CATEGORY_HEADINGS[lang]?.[catKey]);
}

export function hasStatic35ContentForShayari(
  shayari: Shayari,
  lang: ValentineLangCode
): boolean {
  if (lang === 'hi' || lang === 'hi-Latn') {
    return true;
  }
  if (shayari.id.startsWith('diwali-')) {
    return Boolean(DIWALI_35_PACKS[lang]?.[shayari.id]);
  }
  if (lang === 'en-US') {
    return Boolean(STATIC35_INLINE_TITLES[shayari.id]?.[0] || shayari.titleEnglish);
  }
  return Boolean(loadedLanguageMaps.get(lang)?.[shayari.id]);
}

/**
 * Synchronously resolves pre-translated category/page heading in any of the 35 languages.
 */
export function getStatic35CategoryHeading(
  catKey: string,
  lang: ValentineLangCode,
  fallback: string
): string {
  const langMap = STATIC35_CATEGORY_HEADINGS[lang];
  if (langMap && langMap[catKey]) {
    return langMap[catKey];
  }
  return fallback;
}
