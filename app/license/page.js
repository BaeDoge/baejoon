export const metadata = {
  title: '콘텐츠 및 코드 이용 안내',
  description: 'baejoon의 원본 콘텐츠, 소스 코드 및 제3자 자료의 이용 조건',
  alternates: { canonical: '/license', languages: { ko: '/license', en: '/en/license' } },
};

export default function LicensePage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">CONTENT LICENSING</span>
      <h1>콘텐츠 및 코드 이용 안내</h1>
      <p className="legal-lead">
        별도 표시가 없는 baejoon의 원본 게시물과 서비스 소스 코드는 저작권의 보호를 받으며,
        기본 이용 조건은 All Rights Reserved입니다.
      </p>
      <h2>원본 게시물과 서비스 코드</h2>
      <p>
        원본 게시물과 애플리케이션 소스 코드는 별도 허가 없이 복제, 수정, 재배포하거나
        다른 프로젝트에 포함할 수 없습니다. 게시물에 출처가 표시되어 있어도 제3자 자료의
        복제 권한까지 부여되는 것은 아닙니다.
      </p>
      <h2>Stack Overflow 자료를 바탕으로 한 게시물</h2>
      <p>
        Stack Overflow의 사용자 기여 내용은 Creative Commons Attribution-ShareAlike
        라이선스에 따라 공개됩니다. 적용 버전은 개별 질문과 답변의 게시 시점에 따라 다릅니다.
      </p>
      <ul>
        <li>2011년 4월 8일 이전: CC BY-SA 2.5</li>
        <li>2011년 4월 8일부터 2018년 5월 1일까지: CC BY-SA 3.0</li>
        <li>2018년 5월 2일 이후: CC BY-SA 4.0</li>
      </ul>
      <p>
        해당 자료를 바탕으로 한 게시물에는 적용 라이선스 버전, 원문 URL 및 작성자 정보가
        표시됩니다. CC BY-SA 조건은 표시된 파생 부분에 적용되며, 게시물의 다른 원본 문장,
        서비스 코드 및 별도 제3자 이미지에는 자동으로 적용되지 않습니다.
      </p>
      <p>
        자세한 조건은 <a className="inline-link" href="https://stackoverflow.com/help/licensing" target="_blank" rel="noreferrer">Stack Overflow 라이선스 안내</a>와
        {' '}<a className="inline-link" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">Creative Commons BY-SA 4.0</a>에서 확인할 수 있습니다.
      </p>
      <h2>외부 라이브러리와 의존성</h2>
      <p>
        사이트에서 사용하는 외부 패키지와 도구는 각각 배포된 라이선스를 따릅니다.
        baejoon의 원본 콘텐츠 및 서비스 코드에 대한 이용 조건은 외부 의존성의 라이선스와 별개입니다.
      </p>
    </section>
  );
}
