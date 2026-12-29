# Site architecture and refactoring notes

## Runtime model

Baejoon is a Next.js App Router project exported as static assets. Content lookup, related-post ranking, page metadata, Open Graph images, RSS, and sitemap are evaluated during the build. Cloudflare serves the generated files; do not add request-time Next.js server features or secrets to this repository without deliberately changing the hosting architecture.

## Shared code boundaries

| Module | Responsibility |
| --- | --- |
| \`lib/posts.js\` | Read and normalize MDX frontmatter, list posts, calculate freshness, rank related posts, and build troubleshooting groups |
| \`lib/content-category.js\` | Single source of truth for title/tag-to-category classification |
| \`scripts/validate-content-categories.mjs\` | Scan Korean and English content using the same classification rules as the runtime |
| \`lib/article-mdx.js\` | Register supported MDX blocks and attach Python runner defaults consistently across locales |
| \`lib/algorithm-runners.js\` | Parse article test manifests and map verified cases to runnable code blocks |
| \`components/\` | Reusable visual and interactive UI |

## Consolidated duplication

- Category title and tag rules previously existed independently in \`lib/posts.js\` and \`scripts/validate-content-categories.mjs\`. They now live in \`lib/content-category.js\`; the validator still checks title/tag disagreement, while runtime category fallback retains title-first precedence.
- Korean and English article routes previously repeated the MDX plugin list, supported component map, Python code-block indexing, and \`ArticlePre\` construction. Those shared mechanics now live in \`lib/article-mdx.js\`.
- Locale-specific route copy, canonical URLs, Open Graph locale, JSON-LD language, untranslated-English fallback pages, and article navigation remain in their route files intentionally. Combining those differences into one highly-parameterized page would make the routes harder to audit.

## Behaviour-preservation rules

1. A Python playground is attached only to Python fenced blocks referenced by a valid \`ALGORITHM_TESTS\` manifest.
2. Python block indices must follow document order exactly, matching the validator and the article runtime.
3. Category validation must continue to detect title/tag disagreement and posts stored under the wrong category.
4. Korean/English canonical URLs, alternate-language metadata, untranslated-English fallback pages, and localized JSON-LD must remain unchanged.
5. Keep the production output static. Do not introduce runtime data access, API routes, server actions, or secrets into the site build.

## Validation

The pull-request workflow runs the category-rule regression test, ESLint, and the static production build. The build must continue to generate \`out/index.html\`, \`out/404.html\`, \`out/rss.xml\`, \`out/sitemap.xml\`, \`out/robots.txt\`, \`out/_redirects\`, and \`out/_headers\`.

## Follow-up candidates (not changed here)

- \`lib/posts.js\` still owns several distinct read-side responsibilities. It may later be split into content loading, related-post ranking, and troubleshooting classification modules. First add focused tests for locale filtering, draft exclusion, freshness boundaries, ranking fallbacks, and error grouping.
- The Korean and English Open Graph templates intentionally have different font and visual treatments. Keep them localized unless a shared design can preserve both outputs without adding conditional complexity.
- Do not move article content files as part of application-code refactoring. The open article-readability PR should remain an independent content change.
