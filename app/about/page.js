export const metadata = {
  title: '배승호와 baejoon 소개',
  description: '배승호가 운영하는 기술 학습 공간 baejoon의 이름과 운영 방향을 소개합니다.',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: 'baejoon',
    title: 'About baejoon | 배우고 이해하고 나누는 기록',
    description: '배승호가 운영하는 기술 학습 공간 baejoon의 이름과 운영 방향을 소개합니다.',
    url: '/about',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About baejoon | 배우고 이해하고 나누는 기록' }],
  },
  twitter: { card: 'summary_large_image', title: 'About baejoon | 배우고 이해하고 나누는 기록', description: '배승호가 운영하는 기술 학습 공간 baejoon의 이름과 운영 방향을 소개합니다.', images: ['/opengraph-image'] },
  alternates: { canonical: '/about', languages: { ko: '/about', en: '/en/about' } },
};

export default function AboutPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">ABOUT BAEJOON</span>
      <h1>배우고, 이해하고, 기록합니다.</h1>
      <p className="legal-lead">
        안녕하세요. baejoon을 운영하는 배승호입니다. 실무에서는 금융 서비스 분야의 AI 기능을 개발하고
        운영하고 있으며, 개인적으로 공부한 알고리즘과 소프트웨어 기술도 이곳에 기록합니다.
        배운 내용을 정리해 다른 사람에게도 도움이 될 수 있는 형태로 나누고 싶어 이 공간을 만들었습니다.
      </p>

      <h2>왜 baejoon인가요?</h2>
      <p>
        Baekjoon Online Judge에서 알고리즘 문제를 풀며 프로그래밍의 기본기를 익혔고,
        다른 사람들의 풀이를 살펴보며 한 가지 문제에도 여러 접근 방식이 있다는 것을 배웠습니다.
        막혔던 문제를 해결하고 새로운 개념을 알아가는 과정은 개발을 계속 공부하는 데 큰 도움이 됐습니다.
      </p>
      <p>
        그때 얻은 배움과 도움에 대한 고마움을 이름에도 남기고 싶었습니다. 제 성씨인
        <strong> Bae</strong>에 Baekjoon에서 가져온 <strong>Joon</strong>을 더해
        <strong> baejoon</strong>이라는 이름을 만들었습니다. 제가 배운 것을 기록하고 다시 나누자는
        마음을 담은 이름입니다.
      </p>

      <h2>이곳에서 다루는 내용</h2>
      <ul>
        <li><strong>알고리즘:</strong> 문제 풀이, 자료구조, 접근 방식과 시간·공간 복잡도</li>
        <li><strong>트러블슈팅:</strong> 개발 중 만나는 오류의 재현 조건, 근본 원인과 해결 방법</li>
        <li><strong>논문:</strong> 연구의 문제 설정, 핵심 아이디어, 실험 결과와 한계</li>
        <li><strong>오픈소스 분석:</strong> 실제 코드와 저장소 구조를 바탕으로 살펴보는 설계와 구현</li>
      </ul>

      <h2>게시물 작성과 검수</h2>
      <p>
        주제 후보 탐색과 원문 자료 수집, 초안 구성에는 자동화 도구와 AI를 활용합니다.
        공개 전에는 작성자가 원문 출처와 핵심 주장, 수치, 코드, 적용 버전을 대조하고
        설명의 정확성과 읽기 흐름을 확인해 수정합니다.
      </p>
      <p>
        알고리즘 글은 풀이별 테스트 명세를 만들고 공식 예시와 경계 조건을 포함해 실행 검증합니다.
        테스트 명세에 연결된 Python 풀이 코드는 GitHub Actions에서도 실제 실행됩니다.
        트러블슈팅 글은 오류 유형과 재현 조건, 적용 환경, 해결 코드가 서로 맞는지 확인합니다.
        논문과 오픈소스 글은 논문 원문과 공식 문서, 저장소 구조 및 구현 코드를 근거로 검수합니다.
      </p>
      <p>
        글의 초안 생성과 게시물 검수는 별도 단계로 관리합니다.
        출처, 기술 내용, 실행 결과와 문서 구성을 확인한 뒤 게시물을 공개하고,
        이후 변경 사항도 같은 기준으로 다시 살펴봅니다.
      </p>
      <p>기술을 이해하고 검증한 내용을 읽기 쉬운 형태로 나누는 공간을 만들어가고 있습니다.</p>
    </section>
  );
}
