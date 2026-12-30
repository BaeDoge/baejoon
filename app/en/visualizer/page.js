import { permanentRedirect } from 'next/navigation';

export default function LegacyEnglishVisualizerPage() {
  permanentRedirect('/en/category/algorithm/visualizer');
}
