const TAG_CATEGORY = new Map([
  ['algorithm', 'algorithm'],
  ['troubleshooting', 'troubleshooting'],
  ['paper review', 'paper'],
  ['paperreview', 'paper'],
  ['opensource', 'opensource'],
  ['open source', 'opensource'],
]);

const TITLE_RULES = [
  { category: 'algorithm', pattern: /^\[(?:코딩테스트|알고리즘|coding test|algorithm)\]/i },
  { category: 'troubleshooting', pattern: /^\[(?:트러블슈팅|troubleshooting)\]/i },
  { category: 'paper', pattern: /^\[(?:논문리뷰|논문 리뷰|paper review)\]/i },
  { category: 'opensource', pattern: /^\[(?:오픈소스 분석|open source analysis)\]/i },
];

/**
 * Use the same title/tag classification in the runtime reader and CI validator.
 * Keep title precedence for runtime fallback and expose both signals so CI can
 * continue detecting inconsistent title/tag pairs.
 */
export function getPostCategorySignals({ title = '', tag = '' } = {}) {
  const titleCategory = TITLE_RULES.find((rule) => rule.pattern.test(String(title)))?.category || null;
  const tagCategory = TAG_CATEGORY.get(String(tag || '').trim().toLocaleLowerCase()) || null;

  return {
    titleCategory,
    tagCategory,
    inferredCategory: titleCategory || tagCategory,
  };
}
