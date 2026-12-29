import ArticlePre from '@/components/ArticlePre';
import {
  Callout, Badge, StatGrid, Stat, Steps, Step, Compare, ComparePanel,
  Terminal, FileTree, Figure, Timeline, TimelineItem, Checklist, Kbd, Spoiler,
} from '@/components/ArticleBlocks';
import { getAlgorithmRunnableBlocks } from '@/lib/algorithm-runners';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

export const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'append' }]],
  },
};

const mdxComponents = {
  Callout, Badge, StatGrid, Stat, Steps, Step, Compare, ComparePanel,
  Terminal, FileTree, Figure, Timeline, TimelineItem, Checklist, Kbd, Spoiler,
};

/**
 * Return the same MDX component map for both locales.
 * Locale-specific article copy and SEO remain in the route modules.
 */
export function createArticleMdxComponents(post, locale = 'ko') {
  const runners = new Map(
    (post.category === 'algorithm' ? getAlgorithmRunnableBlocks(post.content) : [])
      .map((runner) => [runner.pythonBlockIndex, runner])
  );
  let pythonBlockIndex = 0;

  return {
    ...mdxComponents,
    pre: (props) => {
      const code = Array.isArray(props.children) ? props.children[0] : props.children;
      const className = code?.props?.className || '';
      const isPython = className.split(/\s+/).some((name) =>
        ['language-python', 'language-python3', 'language-py'].includes(name)
      );
      const currentIndex = isPython ? pythonBlockIndex++ : undefined;
      const runner = currentIndex === undefined ? null : runners.get(currentIndex);

      return (
        <ArticlePre
          {...props}
          pythonRunnerCode={runner?.initialCode}
          pythonBlockIndex={runner ? currentIndex : undefined}
          articleSlug={post.slug}
          articleTitle={post.title}
          locale={locale}
        />
      );
    },
  };
}
