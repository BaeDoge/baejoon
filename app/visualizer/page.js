import LegacyVisualizerRedirect from '@/components/LegacyVisualizerRedirect';

export const metadata = {
  title: '알고리즘 시각화 위치 변경',
  robots: { index: false, follow: true },
};

export default function LegacyVisualizerPage() {
  return <LegacyVisualizerRedirect href="/category/algorithm/visualizer" />;
}
