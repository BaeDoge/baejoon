export const metadata = {
  title: 'Content and Code Licensing',
  description: 'Licensing terms for original baejoon content, application code, and third-party material.',
  alternates: { canonical: '/en/license', languages: { ko: '/license', en: '/en/license' } },
};

export default function EnglishLicensePage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">CONTENT LICENSING</span>
      <h1>Content and Code Licensing</h1>
      <p className="legal-lead">
        Unless an individual article states otherwise, original baejoon articles and application
        source code are protected by copyright and marked All Rights Reserved.
      </p>
      <h2>Original articles and application code</h2>
      <p>
        Original articles and application source code may not be copied, modified, redistributed,
        or incorporated into another project without separate permission. A source citation does
        not grant permission to reproduce third-party material.
      </p>
      <h2>Articles adapted from Stack Overflow</h2>
      <p>
        User contributions on Stack Overflow are made available under Creative Commons
        Attribution-ShareAlike. The applicable version depends on when the individual question
        or answer was posted.
      </p>
      <ul>
        <li>Before April 8, 2011: CC BY-SA 2.5</li>
        <li>April 8, 2011 through May 1, 2018: CC BY-SA 3.0</li>
        <li>From May 2, 2018 onward: CC BY-SA 4.0</li>
      </ul>
      <p>
        Articles adapted from those contributions identify the applicable licence version,
        original URL, and author. CC BY-SA applies to the identified adapted material, not
        automatically to unrelated original prose, application code, or separately sourced images.
      </p>
      <p>
        See the <a className="inline-link" href="https://stackoverflow.com/help/licensing" target="_blank" rel="noreferrer">Stack Overflow licensing guide</a> and
        {' '}<a className="inline-link" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">Creative Commons BY-SA 4.0</a> for details.
      </p>
      <h2>Third-party dependencies</h2>
      <p>
        External packages and tools used by the site remain subject to their own distributed
        licences. Those terms are separate from the licensing status of original baejoon content
        and application code.
      </p>
    </section>
  );
}
