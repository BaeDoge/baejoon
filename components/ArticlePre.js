import FlowDiagram from './FlowDiagram';
import PythonPlayground from './PythonPlayground';

export default function ArticlePre({
  children,
  pythonRunnerCode,
  articleSlug,
  articleTitle,
  locale = 'ko',
  pythonBlockIndex,
  ...props
}) {
  const code = Array.isArray(children) ? children[0] : children;
  const className = code?.props?.className || '';

  if (className.split(/\s+/).includes('language-flow')) {
    const raw = code?.props?.children ?? '';
    const nodes = String(raw)
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*(?:→|->|⟶)\s*/, '').trim())
      .filter(Boolean);

    if (nodes.length >= 2) return <FlowDiagram nodes={nodes} />;
  }

  if (pythonRunnerCode && pythonBlockIndex !== undefined) {
    const key = `algorithm:${articleSlug}:python:${pythonBlockIndex}`;
    return (
      <div className="article-python-block">
        <pre {...props}>{children}</pre>
        <PythonPlayground
          title={articleTitle}
          locale={locale}
          initialCode={pythonRunnerCode}
          storageKey={key}
          triggerLabel={locale === 'en' ? 'Run this solution' : '이 풀이 실행하기'}
          compact
        />
      </div>
    );
  }

  return <pre {...props}>{children}</pre>;
}
