import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same monogram as icon.svg (a playhead bar and "JP"), drawn on a 32-unit grid and
// scaled to the 180 px canvas. iOS rounds the corners itself, so the tile is square.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg width="180" height="180" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" fill="#14151a" />
        <rect x="4" y="5" width="3" height="22" rx="1" fill="#ff86b8" />
        <g fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round">
          <path d="M16 8v11.5a3.5 3.5 0 0 1-6.5 1.8" />
          <path d="M21 25V8h3.2a4.3 4.3 0 0 1 0 8.6H21" />
        </g>
      </svg>
    ),
    size,
  );
}
