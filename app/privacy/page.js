export const metadata = {
  title: '개인정보 처리방침',
  description: 'baejoon 웹사이트 운영과 서비스 접속 정보 처리 안내',
  alternates: { canonical: '/privacy', languages: { ko: '/privacy', en: '/en/privacy' } },
};

export default function PrivacyPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">PRIVACY</span>
      <h1>개인정보 처리방침</h1>
      <p className="legal-lead">
        baejoon은 개발 기술 학습 콘텐츠를 제공하는 정적 웹사이트입니다. 이 페이지에서는 사이트 운영 과정에서
        처리될 수 있는 정보와 이용 목적을 안내합니다.
      </p>
      <p className="muted">시행일: 2026년 12월 29일</p>

      <h2>운영자 및 문의</h2>
      <p>운영자: 배승호</p>
      <p>개인정보 관련 문의: <a className="inline-link" href="mailto:qold0blop@gmail.com">qold0blop@gmail.com</a></p>

      <h2>처리하는 정보와 이용 목적</h2>
      <ul>
        <li><strong>서비스 접속 정보:</strong> 웹사이트를 제공하고 보안 및 장애를 대응하는 과정에서 호스팅·네트워크 서비스 제공자가 IP 주소, 요청 URL, 접속 시각, 브라우저 및 기기 정보, 오류 기록 등 기술 정보를 처리할 수 있습니다.</li>
        <li><strong>문의 이메일:</strong> 이메일로 직접 문의하는 경우 문의 내용과 회신에 필요한 주소를 확인하고 답변하는 데 사용합니다.</li>
      </ul>

      <h2>콘텐츠 실행 및 저장</h2>
      <p>게시글 검색, 학습 기록, Python 코드 실행 등 브라우저에서 동작하는 기능은 방문자의 브라우저에서 처리됩니다. Python 실행을 위해 브라우저가 외부 런타임 파일을 내려받을 수 있습니다. 별도의 계정이나 서버 측 사용자 프로필은 운영하지 않습니다.</p>

      <h2>서비스 제공 업체</h2>
      <p>사이트의 정적 콘텐츠 호스팅과 DNS는 Cloudflare를 통해 제공할 예정이며, 소스 코드와 배포 자동화는 GitHub에서 관리합니다. 도메인 등록과 갱신은 Vercel에서 유지합니다. 각 서비스 제공자는 서비스 제공, 보안 및 장애 대응을 위해 필요한 기술 정보를 자체 정책과 설정에 따라 처리할 수 있습니다.</p>

      <h2>광고 및 분석 도구</h2>
      <p>현재 사이트는 제3자 광고를 게재하지 않으며, 별도의 방문자 행동 분석 도구를 설치하지 않았습니다.</p>

      <h2>정보 관련 요청</h2>
      <p>개인정보 및 사이트 운영 관련 요청은 운영 이메일로 보내주세요. 요청 내용을 확인한 뒤 처리 가능 여부와 결과를 회신하겠습니다.</p>
    </section>
  );
}
