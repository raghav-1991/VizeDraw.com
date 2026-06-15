/**
 * 3D Icon Tiles — self-contained SVG components with gradient background,
 * drop-shadow, and a white icon rendered on top.
 *
 * Each component is a drop-in replacement for the old <div container> + <svg> combo.
 * Usage:  <Icon3DSheet className="w-12 h-12 mb-5" />
 */

import React from 'react';

// ── Color themes ──────────────────────────────────────────────────────────────

const THEMES = {
  teal:   { hi: '#2dd4bf', lo: '#0d6b64', shadow: '#065f5b' },
  red:    { hi: '#f87171', lo: '#be123c', shadow: '#881337' },
  orange: { hi: '#fbbf24', lo: '#b45309', shadow: '#92400e' },
  purple: { hi: '#c4b5fd', lo: '#7c3aed', shadow: '#4c1d95' },
  green:  { hi: '#34d399', lo: '#047857', shadow: '#064e3b' },
} as const;

type Theme = keyof typeof THEMES;
export interface IconProps { className?: string; theme?: Theme; }

// ── Shared tile base ──────────────────────────────────────────────────────────
// viewBox 0 0 36 36
//   tile:  rect(1,1,34,34) rx=9  — gradient + drop shadow + highlight strip
//   icon:  <g transform="translate(6,6)"> containing a 24×24 white path

function Tile({ theme = 'teal', children }: { theme?: Theme; children: React.ReactNode }) {
  const c  = THEMES[theme];
  const gId = `ico3d-g-${theme}`;
  const fId = `ico3d-f-${theme}`;
  return (
    <>
      <defs>
        {/* objectBoundingBox keeps gradient correct regardless of which SVG wins the global id race */}
        <linearGradient id={gId} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor={c.hi} />
          <stop offset="1" stopColor={c.lo} />
        </linearGradient>
        <filter id={fId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor={c.shadow} floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Background tile */}
      <rect x="1" y="1" width="34" height="34" rx="9" fill={`url(#${gId})`} filter={`url(#${fId})`} />

      {/* Top-edge highlight — simulates 3D top-lit surface */}
      <rect x="1" y="1" width="34" height="12" rx="9" fill="white" fillOpacity="0.10" />
      <rect x="1" y="1" width="34" height="2"  rx="2" fill="white" fillOpacity="0.22" />

      {/* White icon at scale 1 inside a 24×24 origin at (6,6) */}
      <g
        transform="translate(6,6)"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
        fill="none"
      >
        {children}
      </g>
    </>
  );
}

function Icon({ theme, className, children }: { theme?: Theme; className?: string; children: React.ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <Tile theme={theme}>{children}</Tile>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Category section
// ─────────────────────────────────────────────────────────────────────────────

export function Icon3DSheet({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </Icon>
  );
}

export function Icon3DRevision({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </Icon>
  );
}

export function Icon3DTeam({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </Icon>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Problems section
// ─────────────────────────────────────────────────────────────────────────────

export function Icon3DFolder({ className, theme = 'red' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </Icon>
  );
}

export function Icon3DClipboard({ className, theme = 'red' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </Icon>
  );
}

export function Icon3DSearch({ className, theme = 'red' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </Icon>
  );
}

export function Icon3DChat({ className, theme = 'red' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-3 3v-3z" />
    </Icon>
  );
}

export function Icon3DPerson({ className, theme = 'red' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </Icon>
  );
}

export function Icon3DDocument({ className, theme = 'red' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </Icon>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Features section
// ─────────────────────────────────────────────────────────────────────────────

export function Icon3DPencil({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </Icon>
  );
}

export function Icon3DRuler({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </Icon>
  );
}

export function Icon3DCalculator({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </Icon>
  );
}

export function Icon3DShare({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </Icon>
  );
}

export function Icon3DSliders({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </Icon>
  );
}

export function Icon3DShield({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </Icon>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Use Cases section
// ─────────────────────────────────────────────────────────────────────────────

export function Icon3DBuilding({ className, theme = 'orange' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </Icon>
  );
}

export function Icon3DGear({ className, theme = 'green' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </Icon>
  );
}

export function Icon3DCompass({ className, theme = 'purple' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      {/* 3D cube / engineering drawing box icon */}
      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </Icon>
  );
}

export function Icon3DWrench({ className, theme = 'green' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </Icon>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Enterprise section
// ─────────────────────────────────────────────────────────────────────────────

export function Icon3DStack({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </Icon>
  );
}

export function Icon3DTrend({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </Icon>
  );
}

export function Icon3DBadge({ className, theme = 'teal' }: IconProps) {
  return (
    <Icon theme={theme} className={className}>
      <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </Icon>
  );
}
