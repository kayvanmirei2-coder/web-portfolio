import { ImageResponse } from 'next/og';

export const alt = 'NEXORA — Premium Digital Agency';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#101827',
          border: '2px solid rgba(198, 164, 106, 0.35)',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 132,
            fontWeight: 700,
            letterSpacing: 28,
            color: '#C6A46A',
          }}
        >
          NEXORA
        </div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 38, color: '#9BA8BA' }}>
          Premium Digital Agency
        </div>
      </div>
    ),
    size,
  );
}
