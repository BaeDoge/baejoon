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
- **Deployment:** Vercel

## Features

- Responsive home, category, and article pages
- Markdown and MDX content organised by topic
- Article search, related posts, and estimated reading time
- Code examples and visual components for technical explanations
- SEO metadata, canonical URLs, sitemap, robots.txt, structured article data, and generated Open Graph images
- Error-message hub with normalized traceback matching and up to three article recommendations
- Daily algorithm challenge with difficulty/topic filters, solved tracking, and local study streaks
- Inline Pyodide execution for algorithm solutions, reusing the same browser runtime as the Python lab
- Collapsible hints and solution steps in supported algorithm articles
- Related-article ranking using multilingual E5 embeddings and explicit topic/tag overlap
- Automatic article freshness notices for overdue reviews and explicitly marked end-of-life environments
- Anonymous guestbook with basic moderation checks and a per-IP-hash posting cooldown
- Korean and English routes with language-aware metadata and article links
- RSS feed at [`/rss.xml`](https://www.baejoon.com/rss.xml)
- GitHub Actions checks for category consistency, supported algorithm test manifests, embeddings, lint, and production builds

## Architecture

![Content and deployment architecture](docs/diagrams/content-platform-architecture.svg)

The site reads MDX articles from category-specific content directories and renders home, category, article, error-guide, lab, and English routes. GitHub Actions validates article categories and runs supported algorithm test manifests using the shared runtime checker from [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler). The same manifests provide example inputs for inline Pyodide execution. A separate workflow builds multilingual article embeddings with `Xenova/multilingual-e5-small` and updates the checked-in search index; the Next.js runtime reads precomputed vectors and does not load the model for visitor requests. The guestbook API reads and writes the `guestbook_messages` table in Supabase through a server-side secret.

## Technology

- Next.js App Router
- React
- MDX and Markdown
- CSS
- Supabase (guestbook storage)
- Vercel
- GitHub Actions

## Run locally

Requirements: Node.js 20 or later and npm.

~~~bash
git clone https://github.com/BaeDoge/baejoon.git
cd baejoon
npm install
cp .env.example .env.local
npm run dev
~~~

Open http://localhost:3000.

For a production build:

~~~bash
npm run build
~~~

### Supabase guestbook setup

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL editor.
3. Copy the project URL and a server-side secret key into `.env.local`. The API also accepts the legacy `SUPABASE_SERVICE_ROLE_KEY` variable.
4. Set `GUESTBOOK_HASH_SALT` to a long random value and configure `NEXT_PUBLIC_SITE_URL`.

Do not expose the Supabase secret through a `NEXT_PUBLIC_*` variable or commit `.env.local`. The API stores an IP hash, not the raw IP address. Its current cooldown checks for an earlier message from the same hash in the preceding minute; this is an application-level best-effort limit, not an atomic distributed rate limiter.

See [.env.example](.env.example) for the variables used by the application.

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
