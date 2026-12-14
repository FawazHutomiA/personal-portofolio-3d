import { ImageResponse } from 'next/og';

// iOS home-screen icon: same hot-air balloon logo as icon.svg, rendered as a 180×180 PNG.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF4F8B"/><stop offset="1" stop-color="#7B5CFF"/></linearGradient></defs>
<rect width="64" height="64" fill="url(#bg)"/>
<path d="M32 8 C19 8 13.5 19 15.5 28 C17.5 36 25 40 27.5 46 L36.5 46 C39 40 46.5 36 48.5 28 C50.5 19 45 8 32 8 Z" fill="#FFFFFF"/>
<path d="M32 8 C26.5 12.5 25.5 32 28.5 46 L35.5 46 C38.5 32 37.5 12.5 32 8 Z" fill="#FFC93C"/>
<path d="M28.5 46 L27.5 51 M35.5 46 L36.5 51" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
<rect x="26" y="50.5" width="12" height="7.5" rx="2.5" fill="#FFFFFF"/>
</svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} width={180} height={180} alt="" />,
    size,
  );
}
