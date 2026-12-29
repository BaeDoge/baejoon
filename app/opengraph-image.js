import { ImageResponse } from 'next/og';

export const alt = 'baejoon technical learning blog';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: '#172f2a',
          color: '#f7faf7',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: 18, background: '#b8f36b', color: '#172f2a', fontSize: 25, fontWeight: 800 }}>
            bj
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>baejoon</span>
            <span style={{ fontSize: 16, color: '#b8c9bd', marginTop: 4 }}>LEARN · UNDERSTAND · SHARE</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ color: '#b8f36b', fontSize: 25, fontWeight: 700 }}>TECHNICAL LEARNING NOTES</span>
          <span style={{ fontSize: 61, fontWeight: 800, lineHeight: 1.2, letterSpacing: -2 }}>Algorithms, debugging<br />and open-source insights.</span>
          <span style={{ fontSize: 24, color: '#c3d0c8' }}>A practical record of learning software engineering.</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#93a99a', fontSize: 18 }}>
          <span>ALGORITHM · TROUBLESHOOTING · RESEARCH</span>
          <span>www.baejoon.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
