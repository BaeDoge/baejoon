import LegacyVisualizerRedirect from '@/components/LegacyVisualizerRedirect';

export const metadata = {
  title: 'Algorithm visualizer moved',
  robots: { index: false, follow: true },
};

export default function LegacyEnglishVisualizerPage() {
  return <LegacyVisualizerRedirect href="/en/category/algorithm/visualizer" locale="en" />;
}
