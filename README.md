# Baejoon — 함께 공부합시다

[한국어 문서](README.ko.md)

A technical learning blog for recording development problems, practical solutions, algorithm exercises, paper reviews, and open-source projects.

![Baejoon technical learning blog](public/readme/main.png)

<details>
<summary>화면 예시 모아보기</summary>

### 트러블슈팅 오류 가이드
오류 유형별로 관련 해결 글을 찾아볼 수 있는 화면입니다.

![Troubleshooting error guide](public/readme/error-guide.png)

### Python 실습 화면
브라우저에서 Python 코드를 작성하고 실행해 볼 수 있는 실습 화면입니다.

![Python practice playground](public/readme/python-playground.png)

### 트러블슈팅 글 화면
문제 상황과 해결 과정을 코드 예시와 함께 읽는 게시글 화면입니다.

![Troubleshooting article](public/readme/troubleshooting-article.png)

</details>

- **Live site:** https://www.baejoon.com
- **Content:** Algorithms, troubleshooting, paper reviews, and open-source analysis
- **Deployment:** Vercel

## Features

- Responsive home page, category pages, and article pages
- Markdown and MDX content organised by topic
- Search, related articles, and estimated reading time
- Code examples and visual components for practical explanations
- SEO metadata, canonical URLs, sitemap, robots.txt, and structured article data
- Dedicated error-message hub that groups troubleshooting articles by exception and searches article content, not only titles
- Daily algorithm challenge and browser-based Python playground for interactive practice
- Community guestbook and article reactions, with a small moderation and rate-limit surface
- Korean and English routes with language-aware metadata and article links
- GitHub Actions checks for article-category consistency and executable algorithm test manifests

## Architecture

![Content and deployment architecture](docs/diagrams/content-platform-architecture.svg)

The site reads MDX articles from category-specific content directories and renders home, category, article, error-guide, lab, and English routes. GitHub Actions validates article categories and runs supported algorithm test manifests using the shared runtime checker from [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler). Vercel builds preview deployments for proposed changes and deploys the production site from the configured production branch. The guestbook API and article reaction components provide lightweight community interaction.

## Technology

- Next.js App Router
- React
- MDX and Markdown
- CSS
- Vercel
- GitHub Actions

## Run locally

Requirements: Node.js 20 or later and npm.

    git clone https://github.com/BaeDoge/nextjs-tech-blog.git
    cd nextjs-tech-blog
    npm ci
    npm run dev

Open http://localhost:3000.

Create a production build with:

    npm run build

## Add an article

Add an MDX file to the matching content directory:

    content/
      algorithm/
      troubleshooting/
      paper/
      opensource/

The English version uses the matching category under `content/en/`. Use the frontmatter fields supported by the application:

```yaml
---
title: "[코딩테스트] 예시 알고리즘"
publishedAt: "2026-12-20"
summary: "문제와 핵심 풀이를 간략히 설명합니다."
tag: "Algorithm"
---
```

The category is determined by the content directory and checked against the title/tag conventions. The application also supports optional fields such as `updatedAt`, `coverImage`, and `draft`.

For algorithm articles, add an `ALGORITHM_TESTS` manifest before the first article section. The GitHub Actions workflow runs supported code blocks against the shared algorithm runtime checker. Include representative examples and edge cases, and keep each manifest entry aligned with the corresponding code block and function name.

Keep code examples reproducible and include links to original documentation, papers, or repositories where appropriate.

## Content and editorial approach

The site focuses on practical engineering knowledge. Articles explain the observed problem, the underlying cause, and reproducible solutions, with links to official documentation, research papers, and source repositories where relevant.

## Contributing

Issues and pull requests are welcome. For substantial changes, please open an issue first to discuss the proposed behaviour or content structure.

## Licence

See LICENSE for the licence applicable to this repository.
