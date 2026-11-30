import type { IncomingMessage, ServerResponse } from 'http';

const ALLOWED_TRANSLATE_LANGS = new Set([
  // 29 Indian & Subcontinent Languages
  'hi',
  'hi-Latn',
  'ta',
  'te',
  'kn',
  'ml',
  'mr',
  'gu',
  'bn',
  'pa',
  'or',
  'as',
  'ur',
  'bho',
  'bgc',
  'ne',
  'mai',
  'doi',
  'mni',
  'sat',
  'kok',
  'sd',
  'ks',
  'brx',
  'raj',
  'hne',
  'mag',
  'awa',
  'tcy',
  // 48 Global Languages (+ 'en')
  'en',
  'en-US',
  'en-GB',
  'es',
  'pt',
  'fr',
  'de',
  'it',
  'ja',
  'ko',
  'ar',
  'th',
  'tl',
  'ru',
  'zh-CN',
  'id',
  'tr',
  'vi',
  'nl',
  'pl',
  'fa',
  'si',
  'my',
  'km',
  'lo',
  'mn',
  'uz',
  'kk',
  'ky',
  'tg',
  'tk',
  'az',
  'ka',
  'hy',
  'am',
  'so',
  'sw',
  'yo',
  'ig',
  'ha',
  'zu',
  'ps',
  'ku',
  'ms',
  'jv',
  'su',
  'ceb',
  'hmn',
  'sm'
]);

function normalizeUpstreamGtxLang(code: string): string {
  if (code === 'en-US' || code === 'en-GB') return 'en';
  if (code === 'bgc' || code === 'hi-Latn' || code === 'raj' || code === 'hne') return 'hi';
  if (code === 'kok') return 'gom';
  if (code === 'mni') return 'mni-Mtei';
  if (code === 'mag') return 'bho';
  if (code === 'ks') return 'ur';
  if (code === 'brx') return 'as';
  return code;
}

const translationCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 10000;

async function translateSingle(
  text: string,
  targetLang: string,
  sourceLang: string
): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return text;

  const upstreamTarget = normalizeUpstreamGtxLang(targetLang);
  const cacheKey = `${sourceLang}:${upstreamTarget}:${trimmed}`;
  const cached = translationCache.get(cacheKey);
  if (cached !== undefined) return cached;

  let translated = trimmed;
  let success = false;

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
      sourceLang
    )}&tl=${encodeURIComponent(upstreamTarget)}&dt=t&q=${encodeURIComponent(trimmed)}`;
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(6000)
    });
    if (response.ok) {
      const data = (await response.json()) as unknown;
      if (Array.isArray(data) && Array.isArray(data[0])) {
        translated = (data[0] as unknown[])
          .map((segment) =>
            Array.isArray(segment) && typeof segment[0] === 'string' ? segment[0] : ''
          )
          .join('');
        success = true;
      }
    }
  } catch {
    // fallback to clients5 below
  }

  if (!success) {
    const params = new URLSearchParams({
      sl: sourceLang,
      tl: upstreamTarget,
      q: trimmed
    });
    const fallbackRes = await fetch(
      'https://clients5.google.com/translate_a/t?client=dict-chrome-ex',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'User-Agent': 'Mozilla/5.0'
        },
        body: params.toString(),
        signal: AbortSignal.timeout(6000)
      }
    );
    if (!fallbackRes.ok) {
      throw new Error(`Upstream translation HTTP ${fallbackRes.status}`);
    }
    const fbData = (await fallbackRes.json()) as unknown;
    if (Array.isArray(fbData) && typeof fbData[0] === 'string') {
      translated = fbData[0];
    } else if (Array.isArray(fbData) && Array.isArray(fbData[0])) {
      translated = String((fbData[0] as unknown[])[0] ?? trimmed);
    }
  }

  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = translationCache.keys().next().value;
    if (oldestKey !== undefined) {
      translationCache.delete(oldestKey);
    }
  }
  translationCache.set(cacheKey, translated);
  return translated;
}

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (payload: unknown) => void;
}

async function readJsonBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const targetLang = typeof body?.targetLang === 'string' ? body.targetLang.trim() : '';
    const sourceLang =
      typeof body?.sourceLang === 'string' && body.sourceLang.trim()
        ? body.sourceLang.trim()
        : 'auto';

    if (!ALLOWED_TRANSLATE_LANGS.has(targetLang)) {
      res.status(400).json({ error: 'Unsupported target language' });
      return;
    }

    if (!Array.isArray(body?.texts)) {
      res.status(400).json({ error: 'texts must be an array of strings' });
      return;
    }

    const rawTexts = body.texts
      .slice(0, 80)
      .map((item) => (typeof item === 'string' ? item.slice(0, 1500) : ''));

    const results = new Array<string>(rawTexts.length);
    const CONCURRENCY = 8;

    for (let i = 0; i < rawTexts.length; i += CONCURRENCY) {
      const slice = rawTexts.slice(i, i + CONCURRENCY);
      const batchTranslated = await Promise.all(
        slice.map(async (txt) => {
          try {
            return await translateSingle(txt, targetLang, sourceLang);
          } catch {
            return txt;
          }
        })
      );
      for (let j = 0; j < batchTranslated.length; j++) {
        results[i + j] = batchTranslated[j];
      }
    }

    res.status(200).json({ translations: results });
  } catch {
    res.status(500).json({ error: 'Translation failed' });
  }
}
