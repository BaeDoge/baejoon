export const metadata = {
  title: 'Privacy Policy',
  description: 'How baejoon handles website operations and service access information.',
  alternates: { canonical: '/en/privacy', languages: { ko: '/privacy', en: '/en/privacy' } },
};

export default function EnglishPrivacyPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">PRIVACY</span>
      <h1>Privacy Policy</h1>
      <p className="legal-lead">
        baejoon is a static website that publishes technical learning content.
        This policy explains the information that may be processed while operating the website and why it is used.
      </p>
      <p className="muted">Effective date: December 29, 2026</p>

      <h2>Operator and contact</h2>
      <p>Operator: Seungho Bae (배승호)</p>
      <p>Privacy inquiries: <a className="inline-link" href="mailto:qold0blop@gmail.com">qold0blop@gmail.com</a></p>

      <h2>Information processed and purposes</h2>
      <ul>
        <li><strong>Service access information:</strong> Hosting and network providers may process technical information such as IP addresses, requested URLs, access times, browser and device details, and error records to deliver the website and respond to security or reliability issues.</li>
        <li><strong>Email inquiries:</strong> When you contact the operator, the message and reply address are used to review and respond to your request.</li>
      </ul>

      <h2>Browser-based features</h2>
      <p>Article search, study tracking, and Python code execution run in the visitor&apos;s browser. The browser may download external runtime files to execute Python examples. The website does not operate user accounts or server-side visitor profiles.</p>

      <h2>Service providers</h2>
      <p>Static website hosting and DNS are planned to be provided by Cloudflare. Source code and deployment automation are managed through GitHub. Domain registration and renewal remain with Vercel. These providers may process technical information required to deliver, secure, and maintain their services under their respective policies and configurations.</p>

      <h2>Advertising and analytics</h2>
      <p>The website does not currently display third-party advertisements or use a separate visitor-behavior analytics service.</p>

      <h2>Privacy requests</h2>
      <p>For privacy or website-operation inquiries, contact the operator by email. The operator will review the request and reply with the outcome.</p>
    </section>
  );
}
