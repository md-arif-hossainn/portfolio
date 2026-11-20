import { ImageResponse } from 'next/og';

export const alt = 'Md Arif Hossain — Mobile Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Generated at build time so social previews never go stale. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'radial-gradient(120% 90% at 85% 0%, #123B30 0%, #0A0C10 60%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#7CF5C3',
          }}
        >
          <div
            style={{
              width: 48,
              height: 2,
              background: '#7CF5C3',
            }}
          />
          Open to roles across Europe
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 92,
            fontWeight: 500,
            letterSpacing: -4,
            color: '#ECEFF4',
          }}
        >
          Md Arif Hossain
        </div>

        <div
          style={{
            marginTop: 16,
            fontSize: 34,
            fontWeight: 400,
            color: '#C9CED8',
          }}
        >
          Mobile Software Engineer — Flutter &amp; Android
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            lineHeight: 1.4,
            color: '#A9B0BE',
            maxWidth: 900,
          }}
        >
          4+ years building high-performance mobile apps · 10+ apps shipped ·
          700K+ combined downloads
        </div>
      </div>
    ),
    size
  );
}
