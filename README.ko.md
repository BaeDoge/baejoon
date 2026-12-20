# Baejoon — 함께 공부합시다

[English README](README.md)

개발 과정에서 마주친 문제와 해결 방법, 알고리즘 풀이, 연구 논문, 오픈소스 프로젝트 분석을 기록하는 기술 학습 블로그입니다.

![Baejoon 기술 학습 블로그](public/readme/main.png)

<details>
<summary>화면 예시 모아보기</summary>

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
- SEO 메타데이터, canonical URL, sitemap, robots.txt 및 구조화된 게시글 데이터
- 예외 유형별로 트러블슈팅 글을 모으고 제목뿐 아니라 본문까지 검색하는 오류 가이드
- 오늘의 알고리즘 문제와 브라우저 기반 Python 실습실
- 간단한 관리·요청 제한 기능을 포함한 익명 방명록 및 게시글 반응
- 언어별 메타데이터와 게시글 링크를 지원하는 한국어·영어 페이지
- 게시글 카테고리 일관성과 알고리즘 실행 테스트를 확인하는 GitHub Actions

## 구조

![콘텐츠 및 배포 아키텍처](docs/diagrams/content-platform-architecture.svg)

게시글은 카테고리별 MDX 디렉터리에서 읽어 메인 페이지, 카테고리, 게시글, 오류 가이드, 실습실 및 영어 페이지로 렌더링합니다. GitHub Actions는 게시글의 카테고리 일관성을 검사하고, [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler)의 공통 알고리즘 실행 검증기를 사용해 지원되는 테스트 명세를 실행합니다. Vercel은 변경 사항에 대한 Preview 배포를 생성하고, 설정된 운영 브랜치의 변경 사항을 운영 환경에 배포합니다. 방명록 API와 게시글 반응 기능은 가벼운 커뮤니티 상호작용을 제공합니다.

## 기술 스택

- Next.js App Router
- React
- MDX 및 Markdown
- CSS
- Vercel
- GitHub Actions

## 로컬 실행

요구 사항: Node.js 20 이상, npm.

```bash
git clone https://github.com/BaeDoge/nextjs-tech-blog.git
cd nextjs-tech-blog
npm ci
npm run dev
```

브라우저에서 http://localhost:3000 에 접속합니다.

운영용 빌드는 다음 명령으로 생성합니다.

```bash
npm run build
```

## 게시글 추가

해당 카테고리 디렉터리에 MDX 파일을 추가합니다.

```text
content/
  algorithm/
  troubleshooting/
  paper/
  opensource/
```

영어 게시글은 `content/en/` 아래에 동일한 카테고리와 slug로 추가합니다. 애플리케이션에서 사용하는 주요 frontmatter 필드는 다음과 같습니다.

```yaml
---
title: "[코딩테스트] 예시 알고리즘"
publishedAt: "2026-12-20"
summary: "문제와 핵심 풀이를 간략히 설명합니다."
tag: "Algorithm"
---
```

카테고리는 파일이 위치한 디렉터리로 결정하며, 제목과 tag 규칙이 디렉터리와 일치하는지도 검사합니다. `updatedAt`, `coverImage`, `draft` 등의 선택 필드도 지원합니다.

알고리즘 게시글은 첫 번째 본문 섹션 앞에 `ALGORITHM_TESTS` 명세를 추가할 수 있습니다. GitHub Actions가 공통 실행 검증기를 통해 지원되는 코드 블록을 실제로 실행합니다. 공식 예제와 경계 조건을 포함하고, 각 테스트 명세가 올바른 코드 블록 및 함수명에 연결되도록 작성해야 합니다.

코드 예제는 재현할 수 있게 유지하고, 가능한 경우 공식 문서, 논문, 원본 저장소 링크를 함께 제공합니다.

## 콘텐츠 작성 원칙

실제 개발 과정에서 관찰한 문제, 원인, 재현 가능한 해결 방법을 중심으로 작성합니다. 관련 내용은 공식 문서, 연구 논문, 원본 저장소 등 근거 자료와 함께 제공합니다.

## 기여하기

Issue와 Pull Request를 환영합니다. 큰 기능 변경이나 콘텐츠 구조 변경은 먼저 Issue를 열어 논의해 주세요.

## 라이선스

저장소의 LICENSE 파일에서 적용되는 라이선스를 확인할 수 있습니다.
