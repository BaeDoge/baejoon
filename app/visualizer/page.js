import { permanentRedirect } from 'next/navigation';

export default function LegacyVisualizerPage() {
  permanentRedirect('/category/algorithm/visualizer');
}
