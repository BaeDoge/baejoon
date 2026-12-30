# Baejoon — Learn together

[한국어 문서](README.ko.md)

A technical learning blog for recording development problems, practical solutions, algorithm exercises, paper reviews, and open-source analysis.

![Baejoon technical learning blog](docs/readme/main.png)

<details>
<summary>Browse screenshots</summary>

### Error-message guide
Browse troubleshooting posts by exception type and search exact error messages.

![Troubleshooting error guide](docs/readme/error-guide.png)

### Browser Python playground
Write and execute Python snippets in the browser.

![Python practice playground](docs/readme/python-playground.png)

### Troubleshooting article
Read problem descriptions, causes, and practical fixes.

![Troubleshooting article](docs/readme/troubleshooting-article.png)

</details>

- **Live site:** https://www.baejoon.com
- **Content:** Algorithms, troubleshooting, research papers, and open-source analysis
- **Deployment:** Cloudflare Workers Static Assets (Next.js static HTML export)

## Features

- Responsive home, category, and article pages
- Markdown and MDX content organised by topic
- Article search, related posts, and estimated reading time
- Code examples and visual components for technical explanations
- SEO metadata, canonical URLs, sitemap, robots.txt, structured article data, and generated Open Graph images
- Error-message hub with normalized traceback matching and up to three article recommendations
- Daily algorithm challenge with difficulty/topic filters, solved tracking, and local study streaks
- Inline Pyodide execution for algorithm solutions, reusing the same browser runtime as the Python lab
- A Python code runner in algorithm article sidebars and validated inline solution blocks
- Collapsible hints and solution steps in supported algorithm articles
- Related-article ranking using multilingual E5 embeddings and explicit topic/tag overlap
- Automatic article freshness notices for overdue reviews and explicitly marked end-of-life environments
- Korean and English routes with language-aware metadata and article links
- RSS feed at [`/rss.xml`](https://www.baejoon.com/rss.xml)
- GitHub Actions checks for category consistency, supported algorithm test manifests, embeddings, lint, and production builds

## Architecture

![Content and deployment architecture](docs/diagrams/content-platform-architecture.svg)

The site reads MDX articles from category-specific content directories and renders home, category, article, error-guide, lab, and English routes. GitHub Actions validates article categories and runs supported algorithm test manifests using the shared runtime checker from [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler). The same manifests provide example inputs for inline Pyodide execution. A separate workflow builds multilingual article embeddings with `Xenova/multilingual-e5-small` and updates the checked-in search index; the Next.js runtime reads precomputed vectors and does not load the model for visitor requests. The production build exports HTML, CSS, JavaScript, metadata images, RSS, sitemap, and redirect rules as static files. Cloudflare Workers Static Assets deploys the `out/` directory from the connected GitHub repository whenever a change is pushed to `main`.

## Code map and validation

| Path | Responsibility |
| --- | --- |
| `app/` | Korean and English App Router pages and build-time metadata |
| `components/` | Reusable article blocks, search, Python playground, and page UI |
| `lib/posts.js` | MDX loading, post metadata, related-article ranking, and freshness status |
| `lib/content-category.mjs` | One title/tag classification rule shared by the site and CI validator |
| `lib/article-mdx.js` | Shared MDX components and algorithm code-runner binding for both locales |
| `lib/algorithm-runners.js` | Reads `ALGORITHM_TESTS` manifests and prepares example inputs |
| `scripts/` | Content-category checks, algorithm checks, and embedding generation |
| `content/`, `content-index/` | Published MDX articles and precomputed multilingual search vectors |

Before changing content or application code, run the same checks used by CI:

~~~bash
npm ci
node scripts/test-content-category.mjs
npm run lint
npm run build
~~~

The build creates the static export in `out/`. Article pages, metadata images, RSS, and the sitemap are generated at build time; the deployed site does not run a Next.js server for visitor requests.

## Technology

- Next.js App Router
- React
- MDX and Markdown
- CSS
- Cloudflare Workers Static Assets (static hosting and CDN)
- GitHub Actions
- Vercel (domain registration and renewal)

## Run locally

Requirements: Node.js 24 and npm.

~~~bash
git clone https://github.com/BaeDoge/baejoon.git
cd baejoon
npm install
npm run dev
~~~

Open http://localhost:3000.

For a production build:

~~~bash
npm run build
~~~

For a production static export:

~~~bash
NEXT_PUBLIC_SITE_URL=https://www.baejoon.com npm run build
~~~

The build writes the complete static site to `out/`. No server-side runtime or database credentials are required for production. See [Cloudflare Workers Static Assets deployment](docs/deployment/cloudflare-workers.md) for Git integration, build settings, and the Vercel-registered domain setup.

## Add an article

Add an MDX file to the matching content directory:

~~~text
content/
  algorithm/
  troubleshooting/
  paper/
  opensource/
~~~

The English version uses the matching category under `content/en/`. Example frontmatter:

~~~yaml
---
title: "[코딩테스트] 예시 알고리즘"
publishedAt: "2026-12-20"
updatedAt: "2026-12-22"
reviewedAt: "2026-12-22"
appliesTo: "Python 3.12"
summary: "문제와 핵심 풀이를 간략히 설명합니다."
tag: "Algorithm"
---
~~~

The category is determined by the content directory and checked against title/tag conventions. Optional fields include `updatedAt`, `reviewedAt`, `appliesTo`, `coverImage`, and `draft`. Troubleshooting posts can specify `errorTypes` to override heuristic error grouping.

For algorithm articles, add an `ALGORITHM_TESTS` manifest before the first article section. The workflow runs supported code blocks referenced by the manifest using the shared algorithm runtime checker. This does not automatically execute every code example across the site.

Keep code examples reproducible, state the applicable version and verification date where relevant, and link to original documentation, papers, or repositories.

## Editorial approach and AI assistance

Automation and AI tools support topic discovery, source collection, first-draft preparation, and translation. Before publication, the author reviews source material and checks key claims, figures, version details, code, algorithm test cases, and article structure, then edits the final text.

Algorithm articles use test manifests with official examples and edge cases. Supported Python solution blocks referenced by those manifests are executed in GitHub Actions and can be opened in the inline Pyodide runner. Troubleshooting articles are checked for exception type, reproduction conditions, environment details, and consistency between the diagnosis and proposed fix. Paper and open-source articles are reviewed against the paper, official documentation, repository structure, and implementation.

## Licensing

The application source code and original articles are **All Rights Reserved**. No open-source licence is granted for repository code. Articles that adapt Stack Overflow contributions identify the applicable CC BY-SA version, source URL, and attribution for that adapted material only.

See [LICENSE](LICENSE) and [CONTENT-LICENSING.md](CONTENT-LICENSING.md) for details. Third-party dependencies, screenshots, and other cited materials remain subject to their own terms.

## Contributing

Issues and pull requests are welcome. For substantial changes, open an issue first to discuss the proposed behaviour or content structure.
