import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#7CF5C3',
          color: '#0A0C10',
          fontSize: 80,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        MA
      </div>
    ),
    size
  );
}
