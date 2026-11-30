/**
 * Comprehensive Multi-Language Pre-Translation Sync & Quality Audit Script
 * Usage:
 *   npx tsx scripts/sync-translations.ts --phase=ui
 *   npx tsx scripts/sync-translations.ts --phase=source
 *   npx tsx scripts/sync-translations.ts --phase=valentine
 *   npx tsx scripts/sync-translations.ts --phase=diwali-christmas
 *   npx tsx scripts/sync-translations.ts --phase=headings
 *   npx tsx scripts/sync-translations.ts --phase=static35 [--group=indic1|indic2|global1|global2|global3|dialect] [--langs=ne,bn]
 *   npx tsx scripts/sync-translations.ts --phase=audit
 */
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { SHAYARI_LIST } from '../src/data/shayariData';
import { VALENTINE_BASE_SHAYARIS } from '../src/data/valentineWeekBase';
import { VALENTINE_LANGUAGES, ValentineLangCode } from '../src/data/valentineWeekMeta';
import {
  GLOBAL_LANGUAGES,
  GlobalLanguageId,
  UI_TRANSLATIONS,
  UiStrings,
  convertHindiLineToHinglish,
  convertHindiTitleToHinglish,
  convertHindiToHaryanvi,
  convertHindiToRajasthani,
  resolveUpstreamGtxCode
} from '../src/utils/globalTranslations';

const ROOT_DIR = process.cwd();
const CACHE_DIR = path.join(ROOT_DIR, '.cache');
const CACHE_FILE = path.join(CACHE_DIR, 'translation-cache.json');

let translationCache: Record<string, string> = {};
let cacheDirtyCount = 0;

function loadCache() {
  try {
    if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true });
    if (fs.existsSync(CACHE_FILE)) {
      translationCache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    }
  } catch {
    translationCache = {};
  }
}

function saveCache(force = false) {
  if (!force && cacheDirtyCount < 80) return;
  try {
    if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(translationCache));
    cacheDirtyCount = 0;
  } catch {
    // ignore
  }
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function toBritishEnglish(text: string): string {
  const pairs: Array<[RegExp, string]> = [
    [/\bcolors\b/g, 'colours'],
    [/\bColors\b/g, 'Colours'],
    [/\bcolor\b/gi, 'colour'],
    [/\bfavors\b/gi, 'favours'],
    [/\bfavor\b/gi, 'favor'],
    [/\bfavorites\b/gi, 'favourites'],
    [/\bfavorite\b/gi, 'favourite'],
    [/\bhonor\b/gi, 'honour'],
    [/\bhonors\b/gi, 'honours'],
    [/\bhumor\b/gi, 'humour'],
    [/\bneighbor\b/gi, 'neighbour'],
    [/\bneighbors\b/gi, 'neighbours'],
    [/\bbehavior\b/gi, 'behaviour'],
    [/\bsavior\b/gi, 'saviour'],
    [/\brealize\b/gi, 'realise'],
    [/\brealized\b/gi, 'realised'],
    [/\brealizes\b/gi, 'realises'],
    [/\bmemorize\b/gi, 'memorise'],
    [/\borganize\b/gi, 'organise'],
    [/\bcenter\b/gi, 'centre'],
    [/\bcenters\b/gi, 'centres'],
    [/\bgray\b/gi, 'grey'],
    [/\btraveling\b/gi, 'travelling'],
    [/\bcanceled\b/gi, 'cancelled'],
    [/\bprogram\b/gi, 'programme'],
    [/\bmarvellous\b/gi, 'marvellous'],
    [/\bmarvelous\b/gi, 'marvellous']
  ];
  let out = text
    .replace(/\bColors\b/g, 'Colours')
    .replace(/\bcolors\b/g, 'colours')
    .replace(/\bColor\b/g, 'Colour')
    .replace(/\bcolor\b/g, 'colour')
    .replace(/\bFavorites\b/g, 'Favourites')
    .replace(/\bfavorites\b/g, 'favourites')
    .replace(/\bFavorite\b/g, 'Favourite')
    .replace(/\bfavorite\b/g, 'favourite')
    .replace(/\bFavors\b/g, 'Favours')
    .replace(/\bfavors\b/g, 'favours')
    .replace(/\bFavor\b/g, 'Favour')
    .replace(/\bfavor\b/g, 'favour')
    .replace(/\bHonor\b/g, 'Honour')
    .replace(/\bhonor\b/g, 'honour')
    .replace(/\bHumor\b/g, 'Humour')
    .replace(/\bhumor\b/g, 'humour')
    .replace(/\bNeighbor\b/g, 'Neighbour')
    .replace(/\bneighbor\b/g, 'neighbour')
    .replace(/\bBehavior\b/g, 'Behaviour')
    .replace(/\bbehavior\b/g, 'behaviour')
    .replace(/\bSavior\b/g, 'Saviour')
    .replace(/\bsavior\b/g, 'saviour')
    .replace(/\bRealize\b/g, 'Realise')
    .replace(/\brealize\b/g, 'realise')
    .replace(/\bRealized\b/g, 'Realised')
    .replace(/\brealized\b/g, 'realised')
    .replace(/\bOrganize\b/g, 'Organise')
    .replace(/\borganize\b/g, 'organise')
    .replace(/\bCenter\b/g, 'Centre')
    .replace(/\bcenter\b/g, 'centre')
    .replace(/\bGray\b/g, 'Grey')
    .replace(/\bgray\b/g, 'grey')
    .replace(/\bMarvelous\b/g, 'Marvellous')
    .replace(/\bmarvelous\b/g, 'marvellous')
    .replace(/\bTraveling\b/g, 'Travelling')
    .replace(/\btraveling\b/g, 'travelling')
    .replace(/\bProgram\b/g, 'Programme')
    .replace(/\bprogram\b/g, 'programme');
  void pairs;
  return out;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchGtxSingle(text: string, sl: string, upstreamTl: string): Promise<string> {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(upstreamTl)}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
      });
      if (res.status === 429 || res.status >= 500) {
        await sleep(1200 * (attempt + 1));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const joined = data[0].map((seg: unknown[]) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : '')).join('');
        if (joined.trim()) return decodeHtmlEntities(joined);
      }
      throw new Error('Unexpected gtx response');
    } catch (err) {
      if (attempt === 4) throw err;
      await sleep(900 * (attempt + 1));
    }
  }
  return text;
}

async function fetchClients5PostBatch(
  texts: string[],
  sl: string,
  tl: string
): Promise<string[]> {
  if (texts.length === 0) return [];
  const upstreamTl = resolveUpstreamGtxCode(tl);
  const body = new URLSearchParams([
    ['sl', sl],
    ['tl', upstreamTl],
    ...texts.map((q) => ['q', q] as [string, string])
  ]).toString();

  for (let attempt = 0; attempt < 7; attempt++) {
    try {
      const res = await fetch('https://clients5.google.com/translate_a/t?client=dict-chrome-ex', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        body
      });
      if (res.status === 429 || res.status >= 500) {
        const waitMs = 1500 * Math.pow(2, attempt) + Math.floor(Math.random() * 500);
        console.warn(`  [rate-limit ${res.status}] tl=${upstreamTl}, retry in ${waitMs}ms...`);
        await sleep(waitMs);
        continue;
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      if (Array.isArray(data) && data.length === texts.length) {
        return data.map((v, i) => {
          const s = typeof v === 'string' ? v : Array.isArray(v) && typeof v[0] === 'string' ? v[0] : texts[i];
          return decodeHtmlEntities(s);
        });
      }
      if (texts.length === 1 && typeof data === 'string') {
        return [decodeHtmlEntities(data)];
      }
      throw new Error(`Unexpected response shape for ${texts.length} texts`);
    } catch (err) {
      if (attempt === 6) {
        console.warn(`  [fallback gtx] tl=${upstreamTl} for ${texts.length} strings...`);
        const out: string[] = [];
        for (const t of texts) {
          out.push(await fetchGtxSingle(t, sl, upstreamTl));
        }
        return out;
      }
      await sleep(900 * (attempt + 1));
    }
  }
  return texts;
}

async function translateStrings(
  texts: string[],
  sl: string,
  tl: string,
  options?: { titleCase?: boolean; preserveBrand?: boolean }
): Promise<string[]> {
  if (texts.length === 0) return [];
  if (tl === sl) return texts.map((t) => t.trim());
  if (tl === 'hi-Latn' && sl === 'hi') {
    return texts.map((t) =>
      options?.titleCase ? convertHindiTitleToHinglish(t) : convertHindiLineToHinglish(t)
    );
  }
  if (tl === 'bgc' && sl === 'hi') {
    return texts.map((t) => convertHindiToHaryanvi(t));
  }
  if (tl === 'raj' && sl === 'hi') {
    return texts.map((t) => convertHindiToRajasthani(t));
  }
  if (tl === 'en-GB') {
    const usList = await translateStrings(texts, sl, 'en-US', options);
    return usList.map(toBritishEnglish);
  }

  const upstreamTl = resolveUpstreamGtxCode(tl);
  const results = new Array<string>(texts.length);
  const missingMap = new Map<string, number[]>();

  for (let i = 0; i < texts.length; i++) {
    const src = texts[i].trim();
    if (!src) {
      results[i] = '';
      continue;
    }
    const cacheKey = `${sl}->${upstreamTl}::${src}`;
    if (translationCache[cacheKey]) {
      results[i] = translationCache[cacheKey];
    } else {
      const list = missingMap.get(src) || [];
      list.push(i);
      missingMap.set(src, list);
    }
  }

  const uniqueMissing = Array.from(missingMap.keys());
  if (uniqueMissing.length > 0) {
    const BATCH_SIZE = 65;
    const CONCURRENCY = 4;
    const batches: string[][] = [];
    for (let i = 0; i < uniqueMissing.length; i += BATCH_SIZE) {
      batches.push(uniqueMissing.slice(i, i + BATCH_SIZE));
    }

    for (let i = 0; i < batches.length; i += CONCURRENCY) {
      const group = batches.slice(i, i + CONCURRENCY);
      const batchOutputs = await Promise.all(
        group.map((chunk) => fetchClients5PostBatch(chunk, sl, upstreamTl))
      );
      for (let bIdx = 0; bIdx < group.length; bIdx++) {
        const chunk = group[bIdx];
        const translated = batchOutputs[bIdx];
        for (let k = 0; k < chunk.length; k++) {
          const src = chunk[k];
          const val = translated[k] || src;
          translationCache[`${sl}->${upstreamTl}::${src}`] = val;
          cacheDirtyCount++;
          for (const origIdx of missingMap.get(src) || []) {
            results[origIdx] = val;
          }
        }
      }
      saveCache(false);
      await sleep(50);
    }
    saveCache(true);
  }

  return results;
}

// Match Devanagari letters/vowels/signs only (exclude shared Indic Danda U+0964 / U+0965 used in Bengali, Gurmukhi, Odia, etc.)
const DEVA_RE = /[\u0904-\u093D\u0950-\u0963]/;
const NON_DEVA_CODES = new Set([
  'ta', 'te', 'kn', 'ml', 'gu', 'bn', 'pa', 'or', 'as', 'ur',
  'en-US', 'en-GB', 'es', 'pt', 'fr', 'de', 'it', 'nl', 'pl',
  'ja', 'ko', 'zh-CN', 'th', 'vi', 'id', 'tl', 'ar', 'fa', 'tr', 'ru'
]);
const NON_LATIN_CODES = new Set([
  'hi', 'ta', 'te', 'kn', 'ml', 'mr', 'gu', 'bn', 'pa', 'or', 'as', 'ur', 'ne', 'bho', 'bgc',
  'ja', 'ko', 'zh-CN', 'th', 'ar', 'fa', 'ru'
]);
const PLACEHOLDER_RE =
  /Sweet whispers of eternal love|Silent tears of heartbreak|Fearless royal pride|Quiet nights of solitude|Unstoppable courage|Humble apology from the heart|Silent responsibilities|Graceful dignity, fierce|From the depths of the heart\s*—|With blessings of Lord Christ|[-–—]\s*[（(]/i;

function isStaticEntryCorrupted(
  entry: readonly string[] | undefined,
  expectedLen: number,
  langCode: string,
  hindiRef: readonly string[],
  isBadEnId: boolean
): boolean {
  if (!Array.isArray(entry) || entry.length !== expectedLen) return true;
  const joined = entry.join(' ').trim();
  if (!joined || entry.some((s) => !s || !s.trim())) return true;
  if (PLACEHOLDER_RE.test(joined)) return true;
  if (NON_DEVA_CODES.has(langCode) && DEVA_RE.test(joined)) return true;
  if (langCode !== 'hi' && langCode !== 'mr' && langCode !== 'ne' && langCode !== 'bho' && langCode !== 'bgc') {
    if (joined === hindiRef.join(' ').trim()) return true;
  }
  if (isBadEnId && langCode !== 'hi' && langCode !== 'hi-Latn') {
    // Check if the previous entry was translated from the fake English boilerplate
    // (only trust Indic/Romance/CJK if no Latin/placeholder leak; to be 100% certain, re-translate badEnId for non-hi/hi-Latn!)
    return true;
  }
  if (langCode === 'bho') {
    // Fix earlier English-to-Bhojpuri title errors on badEn/first-1681 entries
    if (/[a-zA-Z]{4,}/.test(entry[0]) || /के बा।?$|के बारे में बतावल गइल बा/.test(entry[0])) {
      return true;
    }
  }
  if (NON_LATIN_CODES.has(langCode)) {
    // Check if line 1 is almost entirely ASCII English words
    const line1 = entry[1] || entry[0];
    const asciiLetters = (line1.match(/[A-Za-z]/g) || []).length;
    if (asciiLetters > line1.length * 0.6 && line1.length > 12) return true;
  }
  return false;
}

// Track the 500 IDs whose linesEnglish was boilerplate
const BAD_EN_IDS = new Set<string>();
for (const s of SHAYARI_LIST) {
  const joinedEn = (s.linesEnglish || []).join(' ');
  if (PLACEHOLDER_RE.test(joinedEn)) {
    BAD_EN_IDS.add(s.id);
  }
}

async function phaseSource() {
  console.log(`\n=== PHASE: SOURCE (Fix ${BAD_EN_IDS.size} boilerplate linesEnglish) ===`);
  const targetShayaris = SHAYARI_LIST.filter((s) => BAD_EN_IDS.has(s.id));
  const hindiLines: string[] = [];
  for (const s of targetShayaris) {
    const hiLines = s.linesHindi && s.linesHindi.length > 0 ? s.linesHindi : s.lines;
    for (const l of hiLines) hindiLines.push(l);
  }
  console.log(`Translating ${hindiLines.length} Hindi lines -> en-US...`);
  const translated = await translateStrings(hindiLines, 'hi', 'en-US');
  const enByShayariId = new Map<string, string[]>();
  let cursor = 0;
  for (const s of targetShayaris) {
    const hiLines = s.linesHindi && s.linesHindi.length > 0 ? s.linesHindi : s.lines;
    enByShayariId.set(
      s.id,
      hiLines.map(() => translated[cursor++])
    );
  }

  // Rewrite feelingsAll.ts & festivalsPart2.ts cleanly via TS module replacement
  const { FEELINGS_ALL } = await import('../src/data/categories/feelingsAll');
  const updatedFeelings = FEELINGS_ALL.map((s) =>
    enByShayariId.has(s.id) ? { ...s, linesEnglish: enByShayariId.get(s.id)! } : s
  );
  fs.writeFileSync(
    path.join(ROOT_DIR, 'src/data/categories/feelingsAll.ts'),
    `import { Shayari } from '../../types/shayari';\n\nexport const FEELINGS_ALL: Shayari[] = ${JSON.stringify(
      updatedFeelings,
      null,
      2
    )};\n`
  );

  const { FESTIVALS_PART_2 } = await import('../src/data/categories/festivalsPart2');
  const updatedFest2 = FESTIVALS_PART_2.map((s) =>
    enByShayariId.has(s.id) ? { ...s, linesEnglish: enByShayariId.get(s.id)! } : s
  );
  fs.writeFileSync(
    path.join(ROOT_DIR, 'src/data/categories/festivalsPart2.ts'),
    `import { Shayari } from "../../types/shayari";\n\nexport const FESTIVALS_PART_2: Shayari[] = ${JSON.stringify(
      updatedFest2,
      null,
      2
    )};\n`
  );
  console.log('✓ Fixed boilerplate linesEnglish in feelingsAll.ts & festivalsPart2.ts');
}

async function phaseValentine() {
  console.log('\n=== PHASE: VALENTINE (All 36 Languages, 600 Items Each) ===');
  const { VALENTINE_PACK_INDIC_1 } = await import('../src/data/valentineWeekIndic1');
  const { VALENTINE_PACK_INDIC_2 } = await import('../src/data/valentineWeekIndic2');
  const { VALENTINE_PACK_GLOBAL_1 } = await import('../src/data/valentineWeekGlobal1');
  const { VALENTINE_PACK_GLOBAL_2 } = await import('../src/data/valentineWeekGlobal2');
  const { VALENTINE_PACK_GLOBAL_3 } = await import('../src/data/valentineWeekGlobal3');

  const packSpecs = [
    {
      file: 'src/data/valentineWeekIndic1.ts',
      varName: 'VALENTINE_PACK_INDIC_1',
      header: '// Pre-translated static Valentine Week poetry database (ta, te, kn, ml, mr)\n// Zero runtime translation API calls — 100% static Google-safe multilingual content.',
      langs: ['ta', 'te', 'kn', 'ml', 'mr'],
      data: { ...VALENTINE_PACK_INDIC_1 } as Record<string, Record<string, [string, string]>>
    },
    {
      file: 'src/data/valentineWeekIndic2.ts',
      varName: 'VALENTINE_PACK_INDIC_2',
      header: '// Pre-translated static Valentine Week poetry database (gu, bn, pa, or, as, ur, ne)\n// Zero runtime translation API calls — 100% static Google-safe multilingual content.',
      langs: ['gu', 'bn', 'pa', 'or', 'as', 'ur', 'ne'],
      data: { ...VALENTINE_PACK_INDIC_2 } as Record<string, Record<string, [string, string]>>
    },
    {
      file: 'src/data/valentineWeekGlobal1.ts',
      varName: 'VALENTINE_PACK_GLOBAL_1',
      header: '// Pre-translated static Valentine Week poetry database (es, pt, fr, de, it, nl, pl)\n// Zero runtime translation API calls — 100% static Google-safe multilingual content.',
      langs: ['es', 'pt', 'fr', 'de', 'it', 'nl', 'pl'],
      data: { ...VALENTINE_PACK_GLOBAL_1 } as Record<string, Record<string, [string, string]>>
    },
    {
      file: 'src/data/valentineWeekGlobal2.ts',
      varName: 'VALENTINE_PACK_GLOBAL_2',
      header: '// Pre-translated static Valentine Week poetry database (ja, ko, zh-CN, th, vi, id, tl)\n// Zero runtime translation API calls — 100% static Google-safe multilingual content.',
      langs: ['ja', 'ko', 'zh-CN', 'th', 'vi', 'id', 'tl'],
      data: { ...VALENTINE_PACK_GLOBAL_2 } as Record<string, Record<string, [string, string]>>
    },
    {
      file: 'src/data/valentineWeekGlobal3.ts',
      varName: 'VALENTINE_PACK_GLOBAL_3',
      header: '// Pre-translated static Valentine Week poetry database (ar, fa, tr, ru)\n// Zero runtime translation API calls — 100% static Google-safe multilingual content.',
      langs: ['ar', 'fa', 'tr', 'ru'],
      data: { ...VALENTINE_PACK_GLOBAL_3 } as Record<string, Record<string, [string, string]>>
    }
  ];

  for (const spec of packSpecs) {
    let changed = false;
    for (const lc of spec.langs) {
      const existing = spec.data[lc] ? { ...spec.data[lc] } : {};
      const needIds: number[] = [];
      const toTranslate: string[] = [];

      for (let i = 0; i < VALENTINE_BASE_SHAYARIS.length; i++) {
        const item = VALENTINE_BASE_SHAYARIS[i];
        const cur = existing[item.id];
        if (isStaticEntryCorrupted(cur, 2, lc, item.hi, false)) {
          needIds.push(i);
          toTranslate.push(item.hi[0], item.hi[1]);
        }
      }

      if (needIds.length > 0) {
        console.log(`  Valentine [${lc}]: translating ${needIds.length} corrupted/missing items...`);
        const out = await translateStrings(toTranslate, 'hi', lc);
        for (let k = 0; k < needIds.length; k++) {
          const item = VALENTINE_BASE_SHAYARIS[needIds[k]];
          existing[item.id] = [out[k * 2], out[k * 2 + 1]];
        }
        spec.data[lc] = existing;
        changed = true;
      } else {
        console.log(`  Valentine [${lc}]: OK (600/600 clean)`);
      }
    }

    if (changed) {
      const content = `${spec.header}\nexport const ${spec.varName}: Record<string, Record<string, readonly [string, string]>> = ${JSON.stringify(
        spec.data
      )};\n`;
      fs.writeFileSync(path.join(ROOT_DIR, spec.file), content);
      console.log(`✓ Updated ${spec.file}`);
    }
  }
}

async function phaseDiwaliChristmas() {
  console.log('\n=== PHASE: DIWALI & CHRISTMAS SEO + FAQS + NE DIWALI PACK ===');
  const diwaliFile = path.join(ROOT_DIR, 'src/data/static35/diwali35Data.ts');
  const { DIWALI_35_PACKS, DIWALI_35_FAQS, DIWALI_35_SEO } = await import(
    '../src/data/static35/diwali35Data'
  );
  const { CHRISTMAS_35_FAQS, CHRISTMAS_35_SEO } = await import(
    '../src/data/static35/christmas35Data'
  );

  // Build full rawDiwaliPacks across all 36 languages (adding 'ne')
  const hiDiwaliPack = DIWALI_35_PACKS['hi'];
  const fullDiwaliPacks: Record<string, Record<string, readonly [string, string, string]>> = {};
  for (const lang of VALENTINE_LANGUAGES) {
    if (DIWALI_35_PACKS[lang.code] && lang.code !== 'ne' && Object.keys(DIWALI_35_PACKS[lang.code]).length === 125) {
      fullDiwaliPacks[lang.code] = DIWALI_35_PACKS[lang.code];
    } else {
      const ids = Object.keys(hiDiwaliPack);
      const texts: string[] = [];
      for (const id of ids) {
        texts.push(hiDiwaliPack[id][0], hiDiwaliPack[id][1], hiDiwaliPack[id][2]);
      }
      console.log(`  Diwali pack [${lang.code}]: translating 125 items...`);
      const out = await translateStrings(texts, 'hi', lang.code);
      const built: Record<string, readonly [string, string, string]> = {};
      for (let i = 0; i < ids.length; i++) {
        built[ids[i]] = [out[i * 3], out[i * 3 + 1], out[i * 3 + 2]];
      }
      fullDiwaliPacks[lang.code] = built;
    }
  }

  // Base clean English templates for Diwali & Christmas FAQs + SEO
  const baseDiwaliFaqs = DIWALI_35_FAQS['en-US'];
  const baseDiwaliSeo = DIWALI_35_SEO['en-US'];
  const fullDiwaliFaqs: Record<string, Array<{ question: string; answer: string }>> = {};
  const fullDiwaliSeo: Record<string, Record<string, string>> = {};

  const baseXmasFaqs = CHRISTMAS_35_FAQS['en-US'];
  const baseXmasSeo = CHRISTMAS_35_SEO['en-US'];
  const fullXmasFaqs: Record<string, Array<{ question: string; answer: string }>> = {};
  const fullXmasSeo: Record<string, Record<string, string>> = {};

  for (const lang of VALENTINE_LANGUAGES) {
    const code = lang.code;
    if (code === 'hi' || code === 'hi-Latn' || code === 'en-US') {
      fullDiwaliFaqs[code] = [...DIWALI_35_FAQS[code]];
      fullDiwaliSeo[code] = { ...DIWALI_35_SEO[code] };
      fullXmasFaqs[code] = [...CHRISTMAS_35_FAQS[code]];
      fullXmasSeo[code] = { ...CHRISTMAS_35_SEO[code] };
      continue;
    }
    if (code === 'en-GB') {
      fullDiwaliFaqs[code] = baseDiwaliFaqs.map((f) => ({
        question: toBritishEnglish(f.question),
        answer: toBritishEnglish(f.answer)
      }));
      fullDiwaliSeo[code] = {
        title: `125 Best Diwali Wishes 2026 (UK) - Deepawali Quotes & Greetings | ZQ Feelings`,
        h1: toBritishEnglish(baseDiwaliSeo.h1),
        description: toBritishEnglish(baseDiwaliSeo.description),
        introText: toBritishEnglish(baseDiwaliSeo.introText),
        offerTitle: toBritishEnglish(baseDiwaliSeo.offerTitle),
        offerBtn: toBritishEnglish(baseDiwaliSeo.offerBtn),
        offerSubtitle: toBritishEnglish(baseDiwaliSeo.offerSubtitle)
      };
      fullXmasFaqs[code] = baseXmasFaqs.map((f) => ({
        question: toBritishEnglish(f.question),
        answer: toBritishEnglish(f.answer)
      }));
      fullXmasSeo[code] = {
        title: `200 Best Christmas Wishes & Poetry 2027 (UK) | ZQ Feelings`,
        h1: toBritishEnglish(baseXmasSeo.h1),
        description: toBritishEnglish(baseXmasSeo.description),
        introText: toBritishEnglish(baseXmasSeo.introText),
        offerTitle: toBritishEnglish(baseXmasSeo.offerTitle),
        offerBtn: toBritishEnglish(baseXmasSeo.offerBtn),
        offerSubtitle: toBritishEnglish(baseXmasSeo.offerSubtitle)
      };
      continue;
    }

    // Translate Diwali FAQ + SEO cleanly
    const dTexts = [
      ...baseDiwaliFaqs.flatMap((f) => [f.question, f.answer]),
      `125 Best Diwali Wishes & Poetry 2026 in ${lang.englishName}`,
      baseDiwaliSeo.h1,
      baseDiwaliSeo.description,
      baseDiwaliSeo.introText,
      baseDiwaliSeo.offerTitle,
      baseDiwaliSeo.offerBtn,
      baseDiwaliSeo.offerSubtitle
    ];
    const dSl = code === 'bgc' || code === 'bho' ? 'hi' : 'en';
    const dSrcTexts =
      dSl === 'hi'
        ? [
            ...DIWALI_35_FAQS['hi'].flatMap((f) => [f.question, f.answer]),
            `125 सर्वश्रेष्ठ दिवाली शुभकामनाएं और शायरी 2026`,
            DIWALI_35_SEO['hi'].h1,
            DIWALI_35_SEO['hi'].description,
            DIWALI_35_SEO['hi'].introText,
            DIWALI_35_SEO['hi'].offerTitle,
            DIWALI_35_SEO['hi'].offerBtn,
            DIWALI_35_SEO['hi'].offerSubtitle
          ]
        : dTexts;
    const dOut = await translateStrings(dSrcTexts, dSl, code);
    const faqEnd = baseDiwaliFaqs.length * 2;
    fullDiwaliFaqs[code] = baseDiwaliFaqs.map((_, idx) => ({
      question: dOut[idx * 2],
      answer: dOut[idx * 2 + 1]
    }));
    fullDiwaliSeo[code] = {
      title: `${dOut[faqEnd].replace(/\s*\|\s*ZQ Feelings.*$/, '')} | ZQ Feelings`,
      h1: dOut[faqEnd + 1],
      description: dOut[faqEnd + 2].slice(0, 200),
      introText: dOut[faqEnd + 3],
      offerTitle: dOut[faqEnd + 4],
      offerBtn: dOut[faqEnd + 5],
      offerSubtitle: dOut[faqEnd + 6]
    };

    // Translate Christmas FAQ + SEO cleanly
    const xSl = code === 'bgc' || code === 'bho' ? 'hi' : 'en';
    const xSrcTexts =
      xSl === 'hi'
        ? [
            ...CHRISTMAS_35_FAQS['hi'].flatMap((f) => [f.question, f.answer]),
            `200 सर्वश्रेष्ठ क्रिसमस शुभकामनाएं और शायरी 2027`,
            CHRISTMAS_35_SEO['hi'].h1,
            CHRISTMAS_35_SEO['hi'].description,
            CHRISTMAS_35_SEO['hi'].introText,
            CHRISTMAS_35_SEO['hi'].offerTitle,
            CHRISTMAS_35_SEO['hi'].offerBtn,
            CHRISTMAS_35_SEO['hi'].offerSubtitle
          ]
        : [
            ...baseXmasFaqs.flatMap((f) => [f.question, f.answer]),
            `200 Best Christmas Wishes & Poetry 2027 in ${lang.englishName}`,
            baseXmasSeo.h1,
            baseXmasSeo.description,
            baseXmasSeo.introText,
            baseXmasSeo.offerTitle,
            baseXmasSeo.offerBtn,
            baseXmasSeo.offerSubtitle
          ];
    const xOut = await translateStrings(xSrcTexts, xSl, code);
    const xFaqEnd = baseXmasFaqs.length * 2;
    fullXmasFaqs[code] = baseXmasFaqs.map((_, idx) => ({
      question: xOut[idx * 2],
      answer: xOut[idx * 2 + 1]
    }));
    fullXmasSeo[code] = {
      title: `${xOut[xFaqEnd].replace(/\s*\|\s*ZQ Feelings.*$/, '')} | ZQ Feelings`,
      h1: xOut[xFaqEnd + 1],
      description: xOut[xFaqEnd + 2].slice(0, 200),
      introText: xOut[xFaqEnd + 3],
      offerTitle: xOut[xFaqEnd + 4],
      offerBtn: xOut[xFaqEnd + 5],
      offerSubtitle: xOut[xFaqEnd + 6]
    };
  }

  const diwaliContent = `// Pre-translated 125 Diwali Shayaris x 36 Languages + Translated FAQs + SEO Metadata
import { ValentineLangCode } from '../valentineWeekMeta';

export interface DiwaliFaqItem {
  question: string;
  answer: string;
}

export interface DiwaliLangSeo {
  title: string;
  h1: string;
  description: string;
  introText: string;
  offerTitle: string;
  offerBtn: string;
  offerSubtitle: string;
}

const rawDiwaliPacks: Record<string, Record<string, readonly [string, string, string]>> = ${JSON.stringify(
    fullDiwaliPacks,
    null,
    2
  )};

const rawDiwaliFaqs: Record<string, readonly DiwaliFaqItem[]> = ${JSON.stringify(
    fullDiwaliFaqs,
    null,
    2
  )};

export const DIWALI_35_FAQS = new Proxy(rawDiwaliFaqs, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});

export const DIWALI_35_PACKS = new Proxy(rawDiwaliPacks, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});

const rawDiwaliSeo: Record<string, DiwaliLangSeo> = ${JSON.stringify(fullDiwaliSeo, null, 2)};

export const DIWALI_35_SEO = new Proxy(rawDiwaliSeo, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});
`;
  fs.writeFileSync(diwaliFile, diwaliContent);
  console.log('✓ Updated diwali35Data.ts (36 langs pack + FAQs + SEO)');

  const xmasContent = `// Pre-translated Christmas SEO Metadata + Translated FAQs across 36 languages
import { ValentineLangCode } from '../valentineWeekMeta';

export interface ChristmasFaqItem {
  question: string;
  answer: string;
}

export interface ChristmasLangSeo {
  title: string;
  h1: string;
  description: string;
  introText: string;
  offerTitle: string;
  offerBtn: string;
  offerSubtitle: string;
}

const rawChristmasFaqs: Record<string, readonly ChristmasFaqItem[]> = ${JSON.stringify(
    fullXmasFaqs,
    null,
    2
  )};

export const CHRISTMAS_35_FAQS = new Proxy(rawChristmasFaqs, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});

export const CHRISTMAS_35_PACKS: Record<string, Record<string, readonly [string, string, string]>> = {};

const rawChristmasSeo: Record<string, ChristmasLangSeo> = ${JSON.stringify(fullXmasSeo, null, 2)};

export const CHRISTMAS_35_SEO = new Proxy(rawChristmasSeo, {
  get(target, prop) {
    if (typeof prop === 'string' && !target[prop]) {
      return target['en-US'] || target['hi'];
    }
    return target[prop as string];
  }
});
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'src/data/static35/christmas35Data.ts'), xmasContent);
  console.log('✓ Updated christmas35Data.ts (36 langs FAQs + SEO)');
}

async function phaseHeadings() {
  console.log('\n=== PHASE: CATEGORY HEADINGS & 7,835 INLINE TITLES ===');
  const { STATIC35_INLINE_TITLES, STATIC35_CATEGORY_HEADINGS } = await import(
    '../src/data/static35/static35TitlesBase'
  );

  // 1. Rebuild INLINE_TITLES for all 7,835 non-diwali IDs
  const nonDiwali = SHAYARI_LIST.filter((s) => s.category !== 'diwali');
  const needTitleIds: number[] = [];
  const needHindiTitles: string[] = [];

  for (let i = 0; i < nonDiwali.length; i++) {
    const s = nonDiwali[i];
    const existing = STATIC35_INLINE_TITLES[s.id];
    if (!existing || !existing[0] || !existing[1] || BAD_EN_IDS.has(s.id) || DEVA_RE.test(existing[0]) || DEVA_RE.test(existing[1])) {
      needTitleIds.push(i);
      needHindiTitles.push(s.title);
    }
  }

  const inlineTitles: Record<string, readonly [string, string]> = { ...STATIC35_INLINE_TITLES };
  if (needTitleIds.length > 0) {
    console.log(`  Translating ${needTitleIds.length} missing/stale inline English titles...`);
    const enTitles = await translateStrings(needHindiTitles, 'hi', 'en-US');
    for (let k = 0; k < needTitleIds.length; k++) {
      const s = nonDiwali[needTitleIds[k]];
      const enTitle = enTitles[k].replace(/\b\w/g, (c) => c.toUpperCase());
      const hinglishTitle = convertHindiTitleToHinglish(s.title);
      inlineTitles[s.id] = [enTitle, hinglishTitle];
    }
  }

  // 2. Clean semantic headings for all 38 categories across all 36 languages
  const semanticCategorySourceEn: Record<string, string> = {
    all: 'Feelings Shayari Collection',
    love: 'Romantic Love Poetry',
    sad: 'Heartbreak & Sad Poetry',
    yaad: 'Memories & Missing Someone Poetry',
    kismat: 'Destiny & Fate Poetry',
    khushi: 'Happiness & Joy Quotes',
    alone: 'Loneliness & Solitude Poetry',
    motivational: 'Motivational & Courage Quotes',
    sorry: 'Apology & Forgiveness Poetry',
    attitude: 'Royal Attitude & Confidence Quotes',
    boys: 'Boys Attitude & Life Poetry',
    girls: 'Girls Grace & Pride Poetry',
    dosti: 'True Friendship Poetry',
    bewafa: 'Broken Trust & Betrayal Poetry',
    breakup: 'Breakup & Moving On Poetry',
    'good-morning': 'Good Morning Wishes Poetry',
    'good-night': 'Good Night Wishes Poetry',
    '2-line': 'Two-Line Short Poetry',
    family: 'Family Love & Values Poetry',
    'bhai-behen': 'Brother & Sister Love Poetry',
    'birthday-feelings': 'Heartfelt Birthday Wishes Poetry',
    'miss-you': 'Missing You Poetry',
    'heart-touching': 'Heart-Touching Deep Poetry',
    emotional: 'Emotional Deep Feelings Poetry',
    'sad-love': 'Unfinished & Sad Love Poetry',
    khwab: 'Dreams & Wishes Poetry',
    'matlabi-duniya': 'Selfish World & Reality Quotes',
    funny: 'Funny Jokes & Humour Poetry',
    sharabi: 'Melancholy & Tavern Poetry',
    'self-love': 'Self-Love & Self-Respect Poetry',
    sukoon: 'Inner Peace & Calm Poetry',
    'maa-se-maafi': 'Apology to Mother Poetry',
    'papa-se-maafi': 'Apology to Father Poetry',
    'biwi-se-maafi': 'Romantic Apology to Wife Poetry',
    'husband-se-maafi': 'Sweet Apology to Husband Poetry',
    'new-year': 'Happy New Year Wishes Poetry (1 January)',
    christmas: 'Merry Christmas Wishes Poetry (25 December)',
    diwali: 'Happy Diwali Wishes Poetry'
  };

  const curatedHi: Record<string, string> = {
    all: 'फीलिंग्स शायरी संग्रह',
    love: 'प्यार और मोहब्बत शायरी',
    sad: 'दर्द भरी सैड शायरी',
    yaad: 'याद और इंतज़ार शायरी',
    kismat: 'किस्मत और नसीब शायरी',
    khushi: 'खुशी और मुस्कान शायरी',
    alone: 'तन्हाई और अकेलापन शायरी',
    motivational: 'मोटिवेशनल और हौसला शायरी',
    sorry: 'माफी और मनाने की शायरी',
    attitude: 'एटीट्यूड और रॉयल तेवर शायरी',
    boys: 'लड़कों की शायरी',
    girls: 'लड़कियों की शायरी',
    dosti: 'सच्ची दोस्ती शायरी',
    bewafa: 'बेवफा और धोखा शायरी',
    breakup: 'ब्रेकअप और टूटे दिल की शायरी',
    'good-morning': 'गुड मॉर्निंग सुप्रभात शायरी',
    'good-night': 'गुड नाइट शुभ रात्रि शायरी',
    '2-line': 'दो लाइन शायरी स्टेटस',
    family: 'परिवार और माँ-पापा शायरी',
    'bhai-behen': 'भाई-बहन प्यार शायरी',
    'birthday-feelings': 'जन्मदिन शुभकामना शायरी',
    'miss-you': 'मिस यू और तेरी कमी शायरी',
    'heart-touching': 'दिल छू लेने वाली शायरी',
    emotional: 'इमोशनल जज़्बाती शायरी',
    'sad-love': 'सैड लव और अधूरा प्यार शायरी',
    khwab: 'ख़्वाब और सपनों की शायरी',
    'matlabi-duniya': 'मतलबी दुनिया शायरी',
    funny: 'मज़ेदार फनी शायरी',
    sharabi: 'शराबी और मयख़ाना शायरी',
    'self-love': 'सेल्फ लव और आत्मसम्मान शायरी',
    sukoon: 'सुकून और दिल को चैन देने वाली शायरी',
    'maa-se-maafi': 'माँ से माफ़ी शायरी',
    'papa-se-maafi': 'पापा से माफ़ी शायरी',
    'biwi-se-maafi': 'बीवी से माफ़ी शायरी',
    'husband-se-maafi': 'पति से माफ़ी शायरी',
    'new-year': 'नया साल शायरी (1 जनवरी)',
    christmas: 'क्रिसमस डे शायरी (25 दिसंबर)',
    diwali: 'दीपावली शुभकामना शायरी'
  };

  const curatedHinglish: Record<string, string> = {
    all: 'Feelings Shayari Collection',
    love: 'Love & Mohabbat Shayari',
    sad: 'Sad & Dard Bhari Shayari',
    yaad: 'Yaad & Intezaar Shayari',
    kismat: 'Kismat & Naseeb Shayari',
    khushi: 'Khushi & Muskaan Shayari',
    alone: 'Alone & Tanhai Shayari',
    motivational: 'Motivational & Hausla Shayari',
    sorry: 'Sorry & Maafi Shayari',
    attitude: 'Royal Attitude & Tevar Shayari',
    boys: 'Boys Attitude Shayari',
    girls: 'Girls Swag & Grace Shayari',
    dosti: 'True Dosti & Yaari Shayari',
    bewafa: 'Bewafa & Broken Trust Shayari',
    breakup: 'Breakup & Heartbreak Shayari',
    'good-morning': 'Good Morning Suprabhat Shayari',
    'good-night': 'Good Night Shubh Ratri Shayari',
    '2-line': '2 Line Short Shayari',
    family: 'Family & Maa-Papa Shayari',
    'bhai-behen': 'Bhai-Behen Love Shayari',
    'birthday-feelings': 'Birthday Wishes Feelings Shayari',
    'miss-you': 'Miss You & Teri Kami Shayari',
    'heart-touching': 'Heart Touching Shayari',
    emotional: 'Emotional Jazbaati Shayari',
    'sad-love': 'Sad Love & Adhura Pyar Shayari',
    khwab: 'Khwab & Sapno Ki Shayari',
    'matlabi-duniya': 'Matlabi Duniya Reality Shayari',
    funny: 'Funny Jokes & Comedy Shayari',
    sharabi: 'Sharabi & Maikhana Shayari',
    'self-love': 'Self Love & Swabhimaan Shayari',
    sukoon: 'Sukoon & Inner Peace Shayari',
    'maa-se-maafi': 'Maa Se Maafi Shayari',
    'papa-se-maafi': 'Papa Se Maafi Shayari',
    'biwi-se-maafi': 'Biwi Se Maafi Shayari',
    'husband-se-maafi': 'Husband Se Maafi Shayari',
    'new-year': 'New Year Shayari (1 January)',
    christmas: 'Christmas Day Shayari (25 December)',
    diwali: 'Happy Diwali Wishes Shayari'
  };

  const catKeys = Object.keys(semanticCategorySourceEn);
  const headings: Record<string, Record<string, string>> = {};

  for (const lang of VALENTINE_LANGUAGES) {
    const code = lang.code;
    if (code === 'hi') {
      headings[code] = curatedHi;
      continue;
    }
    if (code === 'hi-Latn') {
      headings[code] = curatedHinglish;
      continue;
    }
    if (code === 'en-US') {
      headings[code] = { ...semanticCategorySourceEn };
      continue;
    }
    if (code === 'en-GB') {
      const gbObj: Record<string, string> = {};
      for (const k of catKeys) gbObj[k] = toBritishEnglish(semanticCategorySourceEn[k]);
      headings[code] = gbObj;
      continue;
    }
    if (code === 'bgc') {
      const bgcObj: Record<string, string> = {};
      for (const k of catKeys) bgcObj[k] = convertHindiToHaryanvi(curatedHi[k]);
      headings[code] = bgcObj;
      continue;
    }
    // Translate clean English noun phrases (or Hindi for bho/ne/Indian langs) to target language
    const useHiSrc = ['bho', 'ne', 'mr', 'gu', 'bn', 'pa', 'or', 'as', 'ur', 'ta', 'te', 'kn', 'ml'].includes(code);
    const srcList = catKeys.map((k) => (useHiSrc ? curatedHi[k] : semanticCategorySourceEn[k]));
    const sl = useHiSrc ? 'hi' : 'en';
    const translated = await translateStrings(srcList, sl, code);
    const mapObj: Record<string, string> = {};
    for (let i = 0; i < catKeys.length; i++) {
      mapObj[catKeys[i]] = translated[i];
    }
    headings[code] = mapObj;
  }

  void STATIC35_CATEGORY_HEADINGS;
  const outContent = `// Pre-translated English & Hinglish titles for inline languages + 36-language category headings\nexport const STATIC35_INLINE_TITLES: Record<string, readonly [string, string]> = ${JSON.stringify(
    inlineTitles
  )};\n\nexport const STATIC35_CATEGORY_HEADINGS: Record<string, Record<string, string>> = ${JSON.stringify(
    headings
  )};\n`;
  fs.writeFileSync(path.join(ROOT_DIR, 'src/data/static35/static35TitlesBase.ts'), outContent);
  console.log(`✓ Updated static35TitlesBase.ts (${Object.keys(inlineTitles).length} inline titles, ${Object.keys(headings).length} langs x ${catKeys.length} headings)`);
}

const STATIC35_BIN_DIR = path.join(ROOT_DIR, 'public', 'static35');

function readStatic35LangBin(lc: string): Record<string, [string, ...string[]]> {
  const filePath = path.join(STATIC35_BIN_DIR, `${lc}.bin`);
  if (!fs.existsSync(filePath)) return {};
  try {
    const gz = fs.readFileSync(filePath);
    return JSON.parse(zlib.gunzipSync(gz).toString('utf8'));
  } catch {
    return {};
  }
}

function writeStatic35LangBin(lc: string, data: Record<string, [string, ...string[]]>): void {
  fs.mkdirSync(STATIC35_BIN_DIR, { recursive: true });
  const gz = zlib.gzipSync(Buffer.from(JSON.stringify(data), 'utf8'), { level: 9 });
  fs.writeFileSync(path.join(STATIC35_BIN_DIR, `${lc}.bin`), gz);
}

async function phaseStatic35(groupArg?: string, langsArg?: string) {
  console.log(`\n=== PHASE: STATIC35 (group=${groupArg || 'all'}, langs=${langsArg || 'all'}) ===`);
  const { STATIC35_INLINE_TITLES } = await import('../src/data/static35/static35TitlesBase');
  const nonDiwali = SHAYARI_LIST.filter((s) => s.category !== 'diwali');

  const specs = [
    { id: 'indic1', langs: ['ta', 'te', 'kn', 'ml', 'mr'] },
    { id: 'indic2', langs: ['gu', 'bn', 'pa', 'or', 'as', 'ur', 'ne'] },
    { id: 'global1', langs: ['en-US', 'es', 'pt', 'fr', 'de', 'it', 'nl', 'pl'] },
    { id: 'global2', langs: ['ja', 'ko', 'zh-CN', 'th', 'vi', 'id', 'tl'] },
    { id: 'global3', langs: ['ar', 'fa', 'tr', 'ru'] },
    { id: 'dialect', langs: ['bho', 'bgc', 'en-GB'] }
  ];

  const filterLangs = langsArg ? new Set(langsArg.split(',').map((s) => s.trim())) : null;

  for (const spec of specs) {
    if (groupArg && spec.id !== groupArg) continue;

    for (const lc of spec.langs) {
      if (filterLangs && !filterLangs.has(lc)) continue;

      const existing = readStatic35LangBin(lc);
      const needIdx: number[] = [];
      const titleSrcs: string[] = [];
      const lineSrcs: string[] = [];
      const lineCounts: number[] = [];

      for (let i = 0; i < nonDiwali.length; i++) {
        const s = nonDiwali[i];
        const hiLines = s.linesHindi && s.linesHindi.length > 0 ? s.linesHindi : s.lines;
        const hiRef = [s.title, ...hiLines];
        const cur = existing[s.id];

        if (isStaticEntryCorrupted(cur, hiRef.length, lc, hiRef, BAD_EN_IDS.has(s.id))) {
          needIdx.push(i);
          titleSrcs.push(s.title);
          lineCounts.push(hiLines.length);
          for (const l of hiLines) lineSrcs.push(l);
        }
      }

      if (needIdx.length > 0) {
        console.log(`  [${spec.id}] [${lc}]: translating ${needIdx.length}/${nonDiwali.length} items (${titleSrcs.length + lineSrcs.length} strings)...`);
        if (lc === 'en-GB') {
          const usPack = readStatic35LangBin('en-US');
          const missingUsIdx: number[] = [];
          const missingUsTexts: string[] = [];
          const missingUsCounts: number[] = [];
          const directUsMap = new Map<number, string[]>();
          for (const idx of needIdx) {
            const s = nonDiwali[idx];
            const hiLines = s.linesHindi && s.linesHindi.length > 0 ? s.linesHindi : s.lines;
            const inlineTitle = STATIC35_INLINE_TITLES[s.id]?.[0];
            const usEntry = usPack[s.id];
            if (usEntry && usEntry.length === 1 + hiLines.length && !PLACEHOLDER_RE.test(usEntry.join(' ')) && !DEVA_RE.test(usEntry.join(' '))) {
              directUsMap.set(idx, [...usEntry]);
            } else if (
              inlineTitle &&
              !DEVA_RE.test(inlineTitle) &&
              s.linesEnglish &&
              s.linesEnglish.length === hiLines.length &&
              !PLACEHOLDER_RE.test(s.linesEnglish.join(' ')) &&
              !DEVA_RE.test(s.linesEnglish.join(' '))
            ) {
              directUsMap.set(idx, [inlineTitle, ...s.linesEnglish]);
            } else {
              missingUsIdx.push(idx);
              missingUsTexts.push(s.title, ...hiLines);
              missingUsCounts.push(1 + hiLines.length);
            }
          }
          const translatedUs = missingUsTexts.length > 0 ? await translateStrings(missingUsTexts, 'hi', 'en-US') : [];
          const translatedMap = new Map<number, string[]>();
          let curPos = 0;
          for (let k = 0; k < missingUsIdx.length; k++) {
            const cnt = missingUsCounts[k];
            translatedMap.set(missingUsIdx[k], translatedUs.slice(curPos, curPos + cnt));
            curPos += cnt;
          }
          for (const idx of needIdx) {
            const s = nonDiwali[idx];
            const srcTuple = directUsMap.get(idx) || translatedMap.get(idx) || usPack[s.id];
            const gbTuple = srcTuple.map((str) => toBritishEnglish(str));
            existing[s.id] = [gbTuple[0], ...gbTuple.slice(1)];
          }
        } else {
          const allCombined = [...titleSrcs, ...lineSrcs];
          const translatedCombined = await translateStrings(allCombined, 'hi', lc);
          const titlesOut = translatedCombined.slice(0, titleSrcs.length);
          const linesOut = translatedCombined.slice(titleSrcs.length);
          let cursor = 0;
          for (let k = 0; k < needIdx.length; k++) {
            const s = nonDiwali[needIdx[k]];
            const lCnt = lineCounts[k];
            const itemLines = linesOut.slice(cursor, cursor + lCnt);
            cursor += lCnt;
            existing[s.id] = [titlesOut[k], ...itemLines];
          }
        }

        // Pivot any line/title that still contains Devanagari (e.g. Sanskrit shlokas) through English
        if (NON_DEVA_CODES.has(lc)) {
          const pivotRefs: Array<{ id: string; pos: number; enText: string }> = [];
          for (const idx of needIdx) {
            const s = nonDiwali[idx];
            const tuple = existing[s.id];
            if (!tuple) continue;
            for (let p = 0; p < tuple.length; p++) {
              if (DEVA_RE.test(tuple[p])) {
                const enFallback =
                  p === 0
                    ? STATIC35_INLINE_TITLES[s.id]?.[0] || s.titleEnglish || s.title
                    : s.linesEnglish?.[p - 1] || tuple[p];
                if (enFallback && !DEVA_RE.test(enFallback)) {
                  pivotRefs.push({ id: s.id, pos: p, enText: enFallback });
                }
              }
            }
          }
          if (pivotRefs.length > 0) {
            console.log(`  [${spec.id}] [${lc}]: pivoting ${pivotRefs.length} Devanagari-stuck strings via English...`);
            const pivoted = await translateStrings(
              pivotRefs.map((r) => r.enText),
              'en',
              lc
            );
            for (let k = 0; k < pivotRefs.length; k++) {
              const r = pivotRefs[k];
              const copy = [...existing[r.id]];
              copy[r.pos] = pivoted[k];
              existing[r.id] = [copy[0], ...copy.slice(1)];
            }
          }
        }

        writeStatic35LangBin(lc, existing);
        console.log(`✓ Saved public/static35/${lc}.bin`);
      } else {
        console.log(`  [${spec.id}] [${lc}]: OK (${nonDiwali.length}/${nonDiwali.length} clean)`);
      }
    }
  }
}

async function phaseUi() {
  console.log('\n=== PHASE: UI_TRANSLATIONS (All 77 Global Languages) ===');
  const filePath = path.join(ROOT_DIR, 'src/utils/globalTranslations.ts');
  const baseEn = UI_TRANSLATIONS['english'] as UiStrings;
  const baseHi = UI_TRANSLATIONS['hindi'] as UiStrings;
  const keys = Object.keys(baseEn) as Array<keyof UiStrings>;

  // Build complete map for all 77 languages + default
  const completeUi: Record<string, UiStrings> = {
    default: UI_TRANSLATIONS.default,
    hindi: UI_TRANSLATIONS.hindi as UiStrings,
    hinglish: UI_TRANSLATIONS.hinglish as UiStrings,
    english: baseEn,
    'english-uk': UI_TRANSLATIONS['english-uk'] as UiStrings
  };

  for (const langOpt of GLOBAL_LANGUAGES) {
    if (['hindi', 'hinglish', 'english', 'english-uk'].includes(langOpt.id)) {
      continue;
    }
    const existing = UI_TRANSLATIONS[langOpt.id] as Partial<UiStrings> | undefined;
    const isIndicDialect = [
      'bhojpuri', 'haryanvi', 'nepali', 'maithili', 'dogri', 'manipuri',
      'santali', 'konkani', 'sindhi', 'kashmiri', 'bodo', 'rajasthani',
      'chhattisgarhi', 'magahi', 'awadhi', 'tulu', 'marathi', 'gujarati',
      'bengali', 'punjabi', 'odia', 'assamese', 'urdu', 'tamil', 'telugu',
      'kannada', 'malayalam'
    ].includes(langOpt.id);

    const outObj: Record<string, string> = {};
    const needKeys: Array<keyof UiStrings> = [];
    const needSrcTexts: string[] = [];

    for (const k of keys) {
      const curVal = existing?.[k];
      const enVal = baseEn[k];
      const hiVal = baseHi[k];
      const looksUntranslated =
        !curVal ||
        !curVal.trim() ||
        // Detect if spread ...DEFAULT_UI leaked Hindi or English into another language
        curVal === enVal && !/^(WhatsApp|Facebook)$/i.test(enVal) ||
        (curVal === hiVal && !['rajasthani', 'chhattisgarhi', 'dogri', 'kashmiri', 'bhojpuri', 'haryanvi', 'maithili', 'awadhi', 'magahi', 'konkani', 'nepali'].includes(langOpt.id));

      // Specifically catch the DEFAULT_UI keys that had mixed Hindi/English or spread
      const fromDefaultSpread =
        existing &&
        curVal === (UI_TRANSLATIONS.default as UiStrings)[k];

      if (looksUntranslated || fromDefaultSpread) {
        needKeys.push(k);
        needSrcTexts.push(isIndicDialect ? hiVal : enVal);
      } else {
        outObj[k] = curVal!;
      }
    }

    if (needKeys.length > 0) {
      console.log(`  UI [${langOpt.id}] (${langOpt.apiCode}): translating ${needKeys.length}/${keys.length} keys...`);
      const sl = isIndicDialect ? 'hi' : 'en';
      const translated = await translateStrings(needSrcTexts, sl, langOpt.apiCode);
      for (let i = 0; i < needKeys.length; i++) {
        outObj[needKeys[i]] = translated[i];
      }
    }
    completeUi[langOpt.id] = outObj as unknown as UiStrings;
  }

  // Replace UI_TRANSLATIONS block in src/utils/globalTranslations.ts safely
  const rawFile = fs.readFileSync(filePath, 'utf8');
  const startMarker = 'export const UI_TRANSLATIONS: Partial<Record<GlobalLanguageId, UiStrings>> & { default: UiStrings } = {';
  const endMarker = '\n// ============================================================================\n// AUTHENTIC RAJASTHANI';
  const startIdx = rawFile.indexOf(startMarker);
  const endIdx = rawFile.indexOf(endMarker, startIdx);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error('Could not locate UI_TRANSLATIONS block markers in globalTranslations.ts');
  }

  const newBlock = `export const UI_TRANSLATIONS: Partial<Record<GlobalLanguageId, UiStrings>> & { default: UiStrings } = ${JSON.stringify(
    completeUi,
    null,
    2
  )};\n`;
  const updatedFile = rawFile.slice(0, startIdx) + newBlock + rawFile.slice(endIdx);
  fs.writeFileSync(filePath, updatedFile);
  console.log(`✓ Updated UI_TRANSLATIONS in globalTranslations.ts across ${Object.keys(completeUi).length - 1} languages!`);
}

async function phaseAudit() {
  console.log('\n=== PHASE: COMPREHENSIVE DATASET AUDIT ===');
  const { VALENTINE_PACK_INDIC_1 } = await import('../src/data/valentineWeekIndic1');
  const { VALENTINE_PACK_INDIC_2 } = await import('../src/data/valentineWeekIndic2');
  const { VALENTINE_PACK_GLOBAL_1 } = await import('../src/data/valentineWeekGlobal1');
  const { VALENTINE_PACK_GLOBAL_2 } = await import('../src/data/valentineWeekGlobal2');
  const { VALENTINE_PACK_GLOBAL_3 } = await import('../src/data/valentineWeekGlobal3');
  const { STATIC35_CATEGORY_HEADINGS, STATIC35_INLINE_TITLES } = await import(
    '../src/data/static35/static35TitlesBase'
  );
  const { DIWALI_35_PACKS, DIWALI_35_SEO, DIWALI_35_FAQS } = await import(
    '../src/data/static35/diwali35Data'
  );
  const { CHRISTMAS_35_SEO, CHRISTMAS_35_FAQS } = await import(
    '../src/data/static35/christmas35Data'
  );

  const nonDiwali = SHAYARI_LIST.filter((s) => s.category !== 'diwali');
  const allStatic: Record<string, Record<string, readonly string[]>> = {};
  for (const lang of VALENTINE_LANGUAGES) {
    if (lang.code !== 'hi' && lang.code !== 'hi-Latn' && lang.code !== 'en-US') {
      allStatic[lang.code] = readStatic35LangBin(lang.code);
    }
  }
  const allVal: Record<string, Record<string, readonly string[]>> = {
    ...VALENTINE_PACK_INDIC_1,
    ...VALENTINE_PACK_INDIC_2,
    ...VALENTINE_PACK_GLOBAL_1,
    ...VALENTINE_PACK_GLOBAL_2,
    ...VALENTINE_PACK_GLOBAL_3
  };

  let errors = 0;
  for (const lang of VALENTINE_LANGUAGES) {
    const c = lang.code;
    if (!STATIC35_CATEGORY_HEADINGS[c]) {
      console.error(`Missing category headings for ${c}`);
      errors++;
    }
    if (!DIWALI_35_PACKS[c] || Object.keys(DIWALI_35_PACKS[c]).length < 125) {
      console.error(`Incomplete DIWALI_35_PACKS for ${c}`);
      errors++;
    }
    if (!DIWALI_35_SEO[c] || !DIWALI_35_FAQS[c] || !CHRISTMAS_35_SEO[c] || !CHRISTMAS_35_FAQS[c]) {
      console.error(`Missing Diwali/Christmas SEO or FAQs for ${c}`);
      errors++;
    }
    if (c === 'hi' || c === 'hi-Latn') continue;

    if (!['en-US', 'en-GB', 'bho', 'bgc'].includes(c)) {
      const vPack = allVal[c] || {};
      let vBad = 0;
      for (const item of VALENTINE_BASE_SHAYARIS) {
        if (isStaticEntryCorrupted(vPack[item.id], 2, c, item.hi, false)) vBad++;
      }
      if (vBad > 0) {
        console.error(`Valentine [${c}]: ${vBad} missing/corrupted out of 600`);
        errors++;
      }
    }

    if (c === 'en-US') continue;
    const sPack = allStatic[c] || {};
    let sBad = 0;
    for (const s of nonDiwali) {
      const hiLines = s.linesHindi && s.linesHindi.length > 0 ? s.linesHindi : s.lines;
      if (isStaticEntryCorrupted(sPack[s.id], 1 + hiLines.length, c, [s.title, ...hiLines], false)) {
        sBad++;
      }
    }
    if (sBad > 0) {
      console.error(`Static35 [${c}]: ${sBad} missing/corrupted out of ${nonDiwali.length}`);
      errors++;
    }
  }

  console.log(`Inline titles: ${Object.keys(STATIC35_INLINE_TITLES).length}/${nonDiwali.length}`);
  console.log(`UI_TRANSLATIONS languages: ${Object.keys(UI_TRANSLATIONS).length - 1}/77`);
  if (errors === 0) {
    console.log('✓ ALL TRANSLATION DATASETS PASSED 100% CLEAN!');
  } else {
    console.error(`✗ Audit finished with ${errors} issue(s).`);
    process.exitCode = 1;
  }
}

async function main() {
  loadCache();
  const args = process.argv.slice(2);
  const phaseArg = args.find((a) => a.startsWith('--phase='))?.split('=')[1] || 'audit';
  const groupArg = args.find((a) => a.startsWith('--group='))?.split('=')[1];
  const langsArg = args.find((a) => a.startsWith('--langs='))?.split('=')[1];

  try {
    if (phaseArg === 'source') await phaseSource();
    else if (phaseArg === 'valentine') await phaseValentine();
    else if (phaseArg === 'diwali-christmas') await phaseDiwaliChristmas();
    else if (phaseArg === 'headings') await phaseHeadings();
    else if (phaseArg === 'static35') await phaseStatic35(groupArg, langsArg);
    else if (phaseArg === 'ui') await phaseUi();
    else if (phaseArg === 'all') {
      await phaseSource();
      await phaseValentine();
      await phaseDiwaliChristmas();
      await phaseHeadings();
      await phaseUi();
      await phaseStatic35();
      await phaseAudit();
    } else {
      await phaseAudit();
    }
  } finally {
    saveCache(true);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
