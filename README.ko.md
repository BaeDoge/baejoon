# Baejoon — 함께 공부합시다

[English README](README.md)

개발 과정에서 마주친 문제와 해결 방법, 알고리즘 풀이, 연구 논문, 오픈소스 프로젝트 분석을 기록하는 기술 학습 블로그입니다.

![Baejoon 기술 학습 블로그](docs/readme/main.png)

<details>
<summary>화면 예시</summary>

### 트러블슈팅 오류 가이드
오류 유형별로 관련 해결 글을 찾아볼 수 있는 화면입니다.

![트러블슈팅 오류 가이드](docs/readme/error-guide.png)

### Python 실습 화면
브라우저에서 Python 코드를 작성하고 실행해 볼 수 있는 실습 화면입니다.

![Python 실습 화면](docs/readme/python-playground.png)

### 트러블슈팅 글 화면
문제 상황과 해결 과정을 코드 예시와 함께 읽는 게시글 화면입니다.

![트러블슈팅 글 화면](docs/readme/troubleshooting-article.png)

</details>

- **서비스:** https://www.baejoon.com
- **콘텐츠:** 알고리즘, 트러블슈팅, 논문 리뷰, 오픈소스 분석
- **배포:** Cloudflare Workers Static Assets (Next.js 정적 HTML Export)

## 주요 기능

- 반응형 메인 페이지, 카테고리 페이지, 게시글 화면
- 주제별 Markdown 및 MDX 콘텐츠 관리
- 게시글 검색, 관련 글 추천, 예상 읽기 시간 표시
- 코드 예제와 설명용 시각 컴포넌트
- SEO 메타데이터, canonical URL, sitemap, robots.txt, 구조화된 게시글 데이터, Open Graph 이미지
- 오류 메시지 붙여넣기 정규화와 유사한 해결 글 최대 3개 추천
- 난이도·유형 필터, 풀이 완료 표시, 연속 학습일을 제공하는 오늘의 알고리즘
- 알고리즘 풀이 코드의 글 내부 Pyodide 실행과 편집 가능한 예시 입력
- 접이식 힌트 1, 힌트 2, 풀이 순서
- 다국어 E5 임베딩과 명시적 태그·유형을 활용한 관련 글 추천
- 검토일 12개월 초과 또는 지원 종료 환경을 표시하는 문서 상태 안내
- 브라우저 기반 Python 실습실
- RSS 피드: https://www.baejoon.com/rss.xml
- 언어별 메타데이터와 게시글 링크를 지원하는 한국어·영어 페이지
- 게시글 카테고리, 알고리즘 테스트, 임베딩 생성, lint 및 운영 빌드를 확인하는 GitHub Actions

게시글 반응 기능은 현재 비활성화되어 있습니다.

## 구조

![콘텐츠 및 배포 아키텍처](docs/diagrams/content-platform-architecture.svg)

게시글은 카테고리별 MDX 디렉터리에서 읽어 메인 페이지, 카테고리, 게시글, 오류 가이드, 실습실 및 영어 페이지로 렌더링합니다. GitHub Actions는 게시글 카테고리 일관성을 검사하고, [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler)의 공통 알고리즘 실행 검증기로 테스트 명세에 연결된 풀이를 실행합니다. 같은 테스트 명세의 입력값은 글 내부 Pyodide 실행기에서 예시로 제공됩니다. 별도 워크플로는 `Xenova/multilingual-e5-small` 임베딩 인덱스를 생성하고 저장소에 갱신합니다. 방문자 요청에서는 미리 계산된 벡터만 사용하므로 모델 추론을 실행하지 않습니다. 운영 빌드는 HTML, CSS, JavaScript, 메타데이터 이미지, RSS, sitemap 및 리디렉션 규칙을 정적 파일로 생성하며 Cloudflare Workers Builds가 GitHub 저장소의 `main` 변경을 자동 빌드 및 배포합니다.

## 코드 구조와 검증

| 경로 | 책임 |
| --- | --- |
| \`app/\` | 한국어·영어 App Router 페이지와 빌드 시점 메타데이터 |
| \`components/\` | 게시글 블록, 검색, Python 실습기 등 재사용 UI |
| \`lib/posts.js\` | MDX 로딩, 게시글 메타데이터, 관련 글 추천, 문서 상태 계산 |
| \`lib/content-category.js\` | 사이트 런타임과 CI 검증기가 함께 사용하는 제목·tag 분류 규칙 |
| \`lib/article-mdx.js\` | 두 언어에서 공통 사용하는 MDX 컴포넌트와 알고리즘 실행기 연결 |
| \`lib/algorithm-runners.js\` | \`ALGORITHM_TESTS\` 명세를 읽고 코드 실행 예시 입력 구성 |
| \`scripts/\` | 콘텐츠 카테고리 검사, 알고리즘 검사, 임베딩 생성 |
| \`content/\`, \`content-index/\` | 게시된 MDX 글과 미리 계산한 다국어 검색 벡터 |

코드나 콘텐츠를 수정한 뒤에는 CI와 동일한 주요 검사를 실행합니다.

~~~bash
npm ci
node scripts/test-content-category.mjs
npm run lint
npm run build
~~~

빌드 결과는 \`out/\`에 생성됩니다. 게시글, 메타데이터 이미지, RSS, sitemap은 빌드 시점에 생성되며 방문자 요청을 처리하는 Next.js 서버는 운영 환경에 두지 않습니다.

## 기술 스택

- Next.js App Router
- React
- MDX 및 Markdown
- CSS
- Cloudflare Workers Static Assets
- GitHub Actions
- Vercel (도메인 등록 및 갱신)

## 로컬 실행

요구 사항: Node.js 24, npm.

~~~bash
git clone https://github.com/BaeDoge/baejoon.git
cd baejoon
npm install
npm run dev
~~~

브라우저에서 http://localhost:3000 에 접속합니다.

운영용 빌드는 다음 명령으로 생성합니다.

~~~bash
npm run build
~~~

정적 운영 빌드는 다음 명령으로 생성합니다.

~~~bash
NEXT_PUBLIC_SITE_URL=https://www.baejoon.com npm run build
~~~

완성된 정적 사이트는 `out/`에 생성됩니다. 운영 시 서버 런타임이나 데이터베이스 비밀 키가 필요하지 않습니다. Git 자동 배포 설정과 Vercel에서 등록한 도메인 연결은 [Cloudflare Workers Static Assets 배포 안내](docs/deployment/cloudflare-workers.md)를 참고하세요.

`NEXT_PUBLIC_SITE_URL`은 canonical URL, Open Graph, sitemap 및 RSS를 생성할 때 사용합니다. 예시 값은 [.env.example](.env.example)을 참고하세요.

## 게시글 추가

해당 카테고리 디렉터리에 MDX 파일을 추가합니다.

~~~text
content/
  algorithm/
  troubleshooting/
  paper/
  opensource/
~~~

영어 게시글은 `content/en/` 아래에 동일한 카테고리와 slug로 추가합니다. 주요 frontmatter 예시는 다음과 같습니다.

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

카테고리는 파일이 위치한 디렉터리로 결정하며 제목과 tag 규칙이 디렉터리와 일치하는지도 검사합니다. `updatedAt`, `reviewedAt`, `appliesTo`, `coverImage`, `draft` 등을 선택적으로 지정할 수 있습니다. 트러블슈팅 글은 `errorTypes`를 지정해 자동 분류보다 명시적 오류 유형을 우선하도록 할 수 있습니다.

알고리즘 게시글은 첫 번째 본문 섹션 앞에 `ALGORITHM_TESTS` 명세를 추가할 수 있습니다. GitHub Actions는 매니페스트에 연결된 지원 코드 블록을 공통 실행 검증기로 실행합니다. 사이트의 모든 코드 예제가 자동으로 검증되는 것은 아닙니다.

## 콘텐츠 작성과 검수

자동화와 AI 도구는 주제 후보 탐색, 원문 자료 수집, 초안 작성과 번역을 지원합니다. 게시 전에는 작성자가 원문 출처와 핵심 주장, 수치, 적용 버전, 코드, 알고리즘 테스트 케이스, 글의 구성을 확인하고 최종 내용을 편집합니다.

알고리즘 글은 원문 예시와 경계 조건을 포함한 테스트 명세를 사용합니다. 명세에 연결된 Python 풀이 코드는 GitHub Actions에서 실행되며, 글 안의 Pyodide 실행기에서도 예시 입력을 바꿔 실행할 수 있습니다. 트러블슈팅 글은 예외 유형, 재현 조건, 환경 정보, 원인과 해결 코드의 일치 여부를 확인합니다. 논문과 오픈소스 글은 논문 원문, 공식 문서, 저장소 구조 및 구현 코드를 근거로 검수합니다.

## 라이선스

저장소 애플리케이션 코드와 원본 게시글은 **All Rights Reserved**입니다. 저장소 코드에 오픈소스 라이선스를 부여하지 않습니다. Stack Overflow 기여 내용을 바탕으로 한 부분만 게시물별 CC BY-SA 버전, 원문 링크, 작성자 표시를 기록합니다.

자세한 내용은 [LICENSE](LICENSE)와 [CONTENT-LICENSING.md](CONTENT-LICENSING.md)를 확인하세요. 제3자 의존성과 자료는 각 자료에 명시된 이용 조건을 따릅니다.

## 기여하기

Issue와 Pull Request를 환영합니다. 큰 기능 변경이나 콘텐츠 구조 변경은 먼저 Issue를 열어 논의해 주세요.
