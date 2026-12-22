const URL_PATTERN = /https?:\/\/[^\s"'<>]+/gi;
const WINDOWS_PATH_PATTERN = /[a-z]:\\(?:[^\\\s:*?"<>|]+\\)*[^\\\s:*?"<>|]*/gi;
const UNIX_PATH_PATTERN = /(?:\/[^\s/:]+){2,}(?:\/[^\s:]*)?/g;
const UUID_PATTERN = /\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi;
const IPV4_PATTERN = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const HEX_ADDRESS_PATTERN = /\b0x[0-9a-f]{6,}\b/gi;
const LINE_NUMBER_PATTERN = /\b(?:line|라인|column|col|errno|pid|port)\s*[:=#]?\s*\d+\b/gi;
const STACK_COORDINATE_PATTERN = /:\d{1,6}(?::\d{1,6})?/g;
const LONG_NUMBER_PATTERN = /\b\d{2,}\b/g;
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'this', 'that', 'have', 'when',
  'error', '오류', '발생', '다음', '파일', 'line', 'column', 'traceback', 'path', 'id', 'address', 'ip', 'n',
]);

export function normalizeErrorMessage(value) {
  return String(value || '')
    .normalize('NFKC')
    .replace(URL_PATTERN, ' ')
    .replace(WINDOWS_PATH_PATTERN, ' <path> ')
    .replace(UNIX_PATH_PATTERN, ' <path> ')
    .replace(UUID_PATTERN, ' <id> ')
    .replace(IPV4_PATTERN, ' <ip> ')
    .replace(HEX_ADDRESS_PATTERN, ' <address> ')
    .replace(LINE_NUMBER_PATTERN, ' ')
    .replace(STACK_COORDINATE_PATTERN, ' ')
    .replace(LONG_NUMBER_PATTERN, ' <n> ')
    .replace(/[’‘]/g, "'")
    .replace(/[^\p{L}\p{N}_+#.-]+/gu, ' ')
    .toLocaleLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function tokensOf(value) {
  return new Set(
    normalizeErrorMessage(value)
      .split(' ')
      .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
  );
}

function trigrams(value) {
  const text = `  ${normalizeErrorMessage(value)}  `;
  const grams = new Set();
  for (let index = 0; index <= text.length - 3; index += 1) {
    grams.add(text.slice(index, index + 3));
  }
  return grams;
}

export function buildErrorSearchIndex(posts) {
  return posts
    .filter((post) => post.category === 'troubleshooting')
    .map((post) => {
      const titleText = normalizeErrorMessage(post.title);
      const summaryText = normalizeErrorMessage(post.summary);
      const diagnosticText = normalizeErrorMessage(post.errorSearchText);
      const fullText = [post.title, post.summary, post.tag, post.slug, post.errorSearchText].join(' ');
      return {
        slug: post.slug,
        category: post.category,
        title: post.title,
        summary: post.summary,
        publishedAt: post.publishedAt,
        titleText,
        summaryText,
        diagnosticText,
        tokens: [...tokensOf(fullText)],
        trigrams: [...trigrams(fullText)],
      };
    });
}

export function findSimilarErrorArticles(query, index, limit = 3) {
  const normalized = normalizeErrorMessage(query);
  const queryTokens = tokensOf(normalized);
  if (!normalized || queryTokens.size === 0) return [];

  const queryTrigrams = trigrams(normalized);
  const matches = index.map((article) => {
    const articleTokens = new Set(article.tokens);
    const intersection = [...queryTokens].filter((token) => articleTokens.has(token)).length;
    if (!intersection) return null;

    const tokenCoverage = intersection / queryTokens.size;
    const union = new Set([...queryTokens, ...articleTokens]).size || 1;
    const tokenJaccard = intersection / union;
    const articleTrigrams = new Set(article.trigrams);
    const triIntersection = [...queryTrigrams].filter((gram) => articleTrigrams.has(gram)).length;
    const triUnion = new Set([...queryTrigrams, ...articleTrigrams]).size || 1;
    const trigramJaccard = triIntersection / triUnion;
    const titleMatch = article.titleText.includes(normalized) ? 0.35 : 0;
    const diagnosticMatch = article.diagnosticText.includes(normalized) ? 0.55 : 0;
    const score = tokenCoverage * 0.42 + tokenJaccard * 0.22 + trigramJaccard * 0.18 + titleMatch + diagnosticMatch;

    return { article, score, matchedTerms: intersection };
  }).filter(Boolean);

  return matches
    .filter((item) => item.matchedTerms >= Math.min(2, queryTokens.size) && item.score >= 0.12)
    .sort((a, b) => b.score - a.score || b.article.publishedAt.localeCompare(a.article.publishedAt))
    .slice(0, limit)
    .map(({ article, score }) => ({
      ...article,
      matchScore: Math.min(100, Math.round(score * 100)),
    }));
}
