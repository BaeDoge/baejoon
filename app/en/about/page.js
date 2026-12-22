export const metadata = {
  title: 'About Seungho Bae and baejoon',
  description: 'Meet Seungho Bae and learn about the purpose and editorial approach behind baejoon.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'baejoon',
    title: 'About baejoon | Learn, understand, and share',
    description: 'The story behind baejoon and how its technical learning notes are researched and reviewed.',
    url: '/en/about',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About baejoon' }],
  },
  twitter: { card: 'summary_large_image', title: 'About baejoon', description: 'The story and editorial approach behind baejoon.', images: ['/opengraph-image'] },
  alternates: { canonical: '/en/about', languages: { ko: '/about', en: '/en/about' } },
};

export default function EnglishAboutPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">ABOUT BAEJOON</span>
      <h1>Learn, understand, and share.</h1>
      <p className="legal-lead">
        Hello, I am Seungho Bae, the person behind baejoon. I work on building and operating AI
        features for financial services, and use this space to document what I learn about algorithms
        and software engineering. I created it to organize useful lessons and share them with others.
      </p>

      <h2>Why the name baejoon?</h2>
      <p>
        Baekjoon Online Judge was an important part of my learning journey. Solving its algorithm
        problems helped me build programming fundamentals, while reading other solutions showed me
        that the same problem can be approached in different ways. Working through a difficult
        problem and discovering a new idea gave me a lot to learn from.
      </p>
      <p>
        I wanted the name of this site to carry my appreciation for that experience. I combined
        <strong> Bae</strong>, my family name, with <strong>Joon</strong>, taken from Baekjoon,
        to create <strong> baejoon</strong>. The name reflects a simple idea: keep a record of what
        I learn and share it with others.
      </p>

      <h2>What you will find here</h2>
      <ul>
        <li><strong>Algorithms:</strong> problem solving, data structures, approaches, and complexity analysis</li>
        <li><strong>Troubleshooting:</strong> reproduction steps, root causes, and practical fixes for development issues</li>
        <li><strong>Research papers:</strong> research questions, key ideas, results, and limitations</li>
        <li><strong>Open-source analysis:</strong> architecture and implementation explained through real repositories and source code</li>
      </ul>

      <h2>How these notes are checked</h2>
      <p>
        Algorithm articles that include an <code>ALGORITHM_TESTS</code> manifest are run by GitHub
        Actions through the shared algorithm runtime validator. This applies only to supported code
        blocks referenced by those manifests; it does not mean every algorithm article or every
        example in other categories is automatically executed in CI.
      </p>
      <p>
        Troubleshooting and open-source articles are researched against documentation, repositories,
        and relevant discussions. Code snippets may be excerpts or simplified examples, and are not
        all covered by automated tests. Version-specific behaviour and reproduction conditions should
        be stated in the article where relevant.
      </p>
      <p>
        AI tools are used as assistants for research, outlining, and drafting. Sources and technical
        details are reviewed against the cited material, and the author remains responsible for the
        final explanation and corrections.
      </p>
      <p>
        No article is perfect, but I will correct mistakes and improve explanations as I find better
        information. I hope this becomes a place where we can keep learning together.
      </p>
    </section>
  );
}
