# Baejoon — 함께 공부합시다

[English README](README.md)

개발 과정에서 마주친 문제와 해결 방법, 알고리즘 풀이, 연구 논문, 오픈소스 프로젝트 분석을 기록하는 기술 학습 블로그입니다.

![Baejoon 기술 학습 블로그](public/readme/main.png)

<details>
<summary>화면 예시</summary>

### 트러블슈팅 오류 가이드
오류 유형별로 관련 해결 글을 찾아볼 수 있는 화면입니다.

![트러블슈팅 오류 가이드](public/readme/error-guide.png)

### Python 실습 화면
브라우저에서 Python 코드를 작성하고 실행해 볼 수 있는 실습 화면입니다.

![Python 실습 화면](public/readme/python-playground.png)

### 트러블슈팅 글 화면
문제 상황과 해결 과정을 코드 예시와 함께 읽는 게시글 화면입니다.

![트러블슈팅 글 화면](public/readme/troubleshooting-article.png)

</details>

- **서비스:** https://www.baejoon.com
- **콘텐츠:** 알고리즘, 트러블슈팅, 논문 리뷰, 오픈소스 분석
- **배포:** Vercel

## 주요 기능

- 반응형 메인 페이지, 카테고리 페이지, 게시글 화면
- 주제별 Markdown 및 MDX 콘텐츠 관리
- 게시글 검색, 관련 글 추천, 예상 읽기 시간 표시
- 코드 예제와 설명용 시각 컴포넌트
- SEO 메타데이터, canonical URL, sitemap, robots.txt, 구조화된 게시글 데이터, Open Graph 이미지
- 예외 유형별 트러블슈팅 글 분류와 본문 오류 메시지 검색
- 날짜에 따라 순환하는 오늘의 알고리즘 및 브라우저 기반 Python 실습실
- 기본적인 내용 검증과 IP 해시 기준 작성 간격 제한을 적용한 익명 방명록
- RSS 피드: https://www.baejoon.com/rss.xml
- 언어별 메타데이터와 게시글 링크를 지원하는 한국어·영어 페이지
- 게시글 카테고리 일관성과 지원 대상 알고리즘 테스트 명세를 확인하는 GitHub Actions

게시글 반응 기능은 현재 비활성화되어 있으며 실제 서비스 기능으로 제공하지 않습니다.

## 구조

![콘텐츠 및 배포 아키텍처](docs/diagrams/content-platform-architecture.svg)

게시글은 카테고리별 MDX 디렉터리에서 읽어 메인 페이지, 카테고리, 게시글, 오류 가이드, 실습실 및 영어 페이지로 렌더링합니다. GitHub Actions는 게시글 카테고리 일관성을 검사하고, [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler)의 공통 알고리즘 실행 검증기를 통해 매니페스트에 연결된 지원 코드 블록을 실행합니다. Vercel은 설정된 운영 브랜치를 배포하며, 방명록 API는 Supabase의 `guestbook_messages` 테이블을 서버 측 비밀 키로 읽고 씁니다.

## 기술 스택

- Next.js App Router
- React
- MDX 및 Markdown
- CSS
- Supabase (방명록 저장소)
- Vercel
- GitHub Actions

## 로컬 실행

요구 사항: Node.js 20 이상, npm.

~~~bash
git clone https://github.com/BaeDoge/baejoon.git
cd baejoon
npm install
cp .env.example .env.local
npm run dev
~~~

브라우저에서 http://localhost:3000 에 접속합니다.

운영용 빌드는 다음 명령으로 생성합니다.

~~~bash
npm run build
~~~

### Supabase 방명록 설정

1. Supabase 프로젝트를 생성합니다.
2. Supabase SQL 편집기에서 [`supabase/schema.sql`](supabase/schema.sql)을 실행합니다.
3. 프로젝트 URL과 서버 측 Secret Key를 `.env.local`에 설정합니다. 기존 프로젝트에서는 `SUPABASE_SERVICE_ROLE_KEY`도 사용할 수 있습니다.
4. `GUESTBOOK_HASH_SALT`에 충분히 긴 난수를 설정하고 `NEXT_PUBLIC_SITE_URL`을 지정합니다.

Supabase Secret Key를 `NEXT_PUBLIC_*` 변수로 노출하거나 `.env.local`을 저장소에 커밋하지 마세요. 방명록은 원본 IP가 아닌 해시를 저장합니다. 동일한 IP 해시에서 1분 내 작성 이력이 있는지 확인하는 애플리케이션 수준 제한이며, 원자성을 보장하는 분산 Rate Limiter는 아닙니다.

사용 환경 변수는 [.env.example](.env.example)을 참고하세요.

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

## 콘텐츠 작성 원칙과 AI 활용

실제 개발 과정에서 관찰한 문제, 원인, 해결 방법을 중심으로 작성하고 공식 문서, 연구 논문, 원본 저장소 등 근거 자료를 함께 제공합니다. AI 도구는 자료 조사, 글의 구조화, 초안 작성에 보조적으로 활용할 수 있습니다. 출처와 기술 내용은 원문 자료와 다시 대조하며, 최종 설명과 수정 책임은 작성자에게 있습니다.

CI에서 실행하는 코드는 테스트 매니페스트에 연결된 지원 대상 알고리즘 코드 블록으로 한정됩니다. 트러블슈팅과 오픈소스 분석 글에는 발췌·단순화한 코드가 포함될 수 있으며 모든 예제가 자동 실행 검증되는 것은 아닙니다.

## 라이선스

저장소 애플리케이션 코드와 게시글 콘텐츠의 이용 조건은 별개입니다. 현재 저장소 루트에는 코드 라이선스 파일이 없으며, 별도의 오픈소스 코드 라이선스를 부여하지 않았습니다. 원본 글은 별도 표기가 없는 한 작성자의 권리가 적용됩니다. Stack Overflow 기여 내용을 바탕으로 한 글은 게시물별로 적용되는 CC BY-SA 버전, 원문 링크, 작성자 표시를 기록합니다.

자세한 내용은 [CONTENT-LICENSING.md](CONTENT-LICENSING.md)를 확인하세요. 출처 표기가 제3자 스크린샷이나 이미지의 재사용 허락을 의미하지는 않습니다.

## 기여하기

Issue와 Pull Request를 환영합니다. 큰 기능 변경이나 콘텐츠 구조 변경은 먼저 Issue를 열어 논의해 주세요.
