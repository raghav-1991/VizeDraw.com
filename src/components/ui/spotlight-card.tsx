'use client';

import React, { useEffect, useRef, ReactNode } from 'react';

// Injected once per page load — avoids duplicate <style> tags with many card instances
let _stylesInjected = false;

const glowCSS = `
[data-glow]::before,
[data-glow]::after {
  pointer-events: none;
  content: "";
  position: absolute;
  inset: calc(var(--border-size) * -1);
  border: var(--border-size) solid transparent;
  border-radius: calc(var(--radius) * 1px);
  background-attachment: scroll;
  background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
  background-repeat: no-repeat;
  background-position: 50% 50%;
  mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
  mask-clip: padding-box, border-box;
  mask-composite: intersect;
  -webkit-mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
  -webkit-mask-clip: padding-box, border-box;
  -webkit-mask-composite: destination-in;
}
[data-glow]::before {
  background-image: radial-gradient(
    calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
    calc(var(--x, -9999) * 1px)
    calc(var(--y, -9999) * 1px),
    hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 50) * 1%) / var(--border-spot-opacity, 0.9)), transparent 100%
  );
  filter: brightness(2);
}
[data-glow]::after {
  background-image: radial-gradient(
    calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
    calc(var(--x, -9999) * 1px)
    calc(var(--y, -9999) * 1px),
    hsl(0 100% 100% / var(--border-light-opacity, 0.8)), transparent 100%
  );
}
[data-glow] [data-glow] {
  position: absolute;
  inset: 0;
  will-change: filter;
  opacity: var(--outer, 1);
  border-radius: calc(var(--radius) * 1px);
  border-width: calc(var(--border-size) * 20);
  filter: blur(calc(var(--border-size) * 10));
  background: none;
  pointer-events: none;
  border: none;
}
[data-glow] > [data-glow]::before {
  inset: -10px;
  border-width: 10px;
}
`;

const glowColorMap = {
  blue:   { base: 210, spread: 60 },
  purple: { base: 280, spread: 60 },
  green:  { base: 160, spread: 60 },
  red:    { base: 0,   spread: 30 },
  orange: { base: 35,  spread: 40 },
};

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  radius?: number; // px — defaults to 12 (≈ rounded-xl)
}

export function GlowCard({
  children,
  className = '',
  glowColor = 'blue',
  radius = 12,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inject CSS exactly once
    if (!_stylesInjected && typeof document !== 'undefined') {
      const style = document.createElement('style');
      style.textContent = glowCSS;
      document.head.appendChild(style);
      _stylesInjected = true;
    }

    const card = cardRef.current;
    if (!card) return;

    // Track cursor position relative to this card so the effect works inside
    // Framer Motion transforms (backgroundAttachment: 'fixed' breaks there)
    const syncPointer = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--x', (e.clientX - rect.left).toFixed(2));
      card.style.setProperty('--y', (e.clientY - rect.top).toFixed(2));
      // Viewport-normalised coords drive the hue shift across all cards globally
      card.style.setProperty('--xp', (e.clientX / window.innerWidth).toFixed(2));
      card.style.setProperty('--yp', (e.clientY / window.innerHeight).toFixed(2));
    };

    document.addEventListener('pointermove', syncPointer);
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const inlineStyle = {
    '--base': base,
    '--spread': spread,
    '--radius': radius,
    '--border': '2',
    '--backdrop': 'rgba(3,11,24,0.65)',
    '--backup-border': 'rgba(255,255,255,0.08)',
    '--size': '220',
    '--outer': '1',
    '--border-size': 'calc(var(--border, 2) * 1px)',
    '--spotlight-size': 'calc(var(--size, 150) * 1px)',
    // Hue shifts slightly as cursor moves horizontally across the viewport
    '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, -9999) * 1px)
      calc(var(--y, -9999) * 1px),
      hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.07)), transparent
    )`,
    backgroundColor: 'var(--backdrop, transparent)',
    backgroundSize: 'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
    backgroundPosition: '50% 50%',
    backgroundAttachment: 'scroll',
    border: 'var(--border-size) solid var(--backup-border)',
    borderRadius: `${radius}px`,
    position: 'relative' as const,
    touchAction: 'none' as const,
  } as React.CSSProperties;

  return (
    <div
      ref={cardRef}
      data-glow
      style={inlineStyle}
      className={className}
    >
      <div data-glow />
      {children}
    </div>
  );
}
