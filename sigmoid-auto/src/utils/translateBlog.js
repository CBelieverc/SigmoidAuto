const GT_LANG_MAP = {
  zh: 'zh-CN',
};

const memoryCache = new Map();

function getSessionCache(key) {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setSessionCache(key, value) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

async function translateText(text, targetLang) {
  const clean = String(text || '').trim();
  if (!clean) return text;

  const tl = GT_LANG_MAP[targetLang] || targetLang;
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(clean)}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Translation unavailable');
  const data = await res.json();
  if (!Array.isArray(data?.[0])) return text;
  return data[0].map((seg) => seg?.[0] || '').join('');
}

/**
 * Translates structured blog content blocks for non-English visitors with caching.
 * Returns null if translation fails so caller can fall back to English cleanly.
 */
export async function translateBlogBlocks(slug, blocks, targetLang) {
  if (!slug || !Array.isArray(blocks) || !targetLang || targetLang === 'en') {
    return null;
  }

  const cacheKey = `sigmoid_blog_tx:${slug}:${targetLang}`;
  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey);
  }
  const cached = getSessionCache(cacheKey);
  if (cached) {
    memoryCache.set(cacheKey, cached);
    return cached;
  }

  const translated = await Promise.all(
    blocks.map(async (block) => {
      if (block.type === 'image') {
        const caption = block.caption ? await translateText(block.caption, targetLang) : block.caption;
        return { ...block, caption };
      }
      if (block.text) {
        const text = await translateText(block.text, targetLang);
        return { ...block, text };
      }
      return block;
    }),
  );

  memoryCache.set(cacheKey, translated);
  setSessionCache(cacheKey, translated);
  return translated;
}
