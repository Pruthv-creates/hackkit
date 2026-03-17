'use client';

import { useState, useEffect } from 'react';

// ─── Color Parsing ────────────────────────────────────────────────────────────

/** Parse any CSS color string into [r, g, b] (0–255). Returns null if unrecognised. */
function parseColor(raw: string): [number, number, number] | null {
  const s = raw.trim();

  // Hex: #rrggbb or #rgb
  const hex6 = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(s);
  if (hex6) {
    return [parseInt(hex6[1], 16), parseInt(hex6[2], 16), parseInt(hex6[3], 16)];
  }
  const hex3 = /^#([a-f\d])([a-f\d])([a-f\d])$/i.exec(s);
  if (hex3) {
    return [
      parseInt(hex3[1] + hex3[1], 16),
      parseInt(hex3[2] + hex3[2], 16),
      parseInt(hex3[3] + hex3[3], 16),
    ];
  }

  // rgb(...) / rgba(...)
  const rgbMatch = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i.exec(s);
  if (rgbMatch) {
    return [Math.round(+rgbMatch[1]), Math.round(+rgbMatch[2]), Math.round(+rgbMatch[3])];
  }

  // hsl(...) / hsla(...)  — handles both comma and space syntax
  const hslMatch = /^hsla?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)%?\s*[,\s]\s*([\d.]+)%?/i.exec(s);
  if (hslMatch) {
    return hslToRgb(+hslMatch[1], +hslMatch[2], +hslMatch[3]);
  }

  return null;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

// ─── CSS Filter Matrix Math ───────────────────────────────────────────────────

type Vec3 = [number, number, number];

function multiplyMatrix(m: number[], c: Vec3): Vec3 {
  return [
    Math.min(255, Math.max(0, c[0] * m[0] + c[1] * m[1] + c[2] * m[2] + m[3] * 255)),
    Math.min(255, Math.max(0, c[0] * m[5] + c[1] * m[6] + c[2] * m[7] + m[8] * 255)),
    Math.min(255, Math.max(0, c[0] * m[10] + c[1] * m[11] + c[2] * m[12] + m[13] * 255)),
  ];
}

function sepia(v: number, c: Vec3): Vec3 {
  return multiplyMatrix([
    0.393 + 0.607 * (1 - v), 0.769 - 0.769 * (1 - v), 0.189 - 0.189 * (1 - v), 0,
    0, 0.349 - 0.349 * (1 - v), 0.686 + 0.314 * (1 - v), 0.168 - 0.168 * (1 - v), 0,
    0, 0.272 - 0.272 * (1 - v), 0.534 - 0.534 * (1 - v), 0.131 + 0.869 * (1 - v), 0,
    0,
  ], c);
}

function saturate(v: number, c: Vec3): Vec3 {
  return multiplyMatrix([
    0.213 + 0.787 * v, 0.715 - 0.715 * v, 0.072 - 0.072 * v, 0,
    0, 0.213 - 0.213 * v, 0.715 + 0.285 * v, 0.072 - 0.072 * v, 0,
    0, 0.213 - 0.213 * v, 0.715 - 0.715 * v, 0.072 + 0.928 * v, 0,
    0,
  ], c);
}

function hueRotate(angle: number, c: Vec3): Vec3 {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return multiplyMatrix([
    0.213 + cos * 0.787 - sin * 0.213, 0.715 - cos * 0.715 - sin * 0.715, 0.072 - cos * 0.072 + sin * 0.928, 0,
    0, 0.213 - cos * 0.213 + sin * 0.143, 0.715 + cos * 0.285 + sin * 0.140, 0.072 - cos * 0.072 - sin * 0.283, 0,
    0, 0.213 - cos * 0.213 - sin * 0.787, 0.715 - cos * 0.715 + sin * 0.715, 0.072 + cos * 0.928 + sin * 0.072, 0,
    0,
  ], c);
}

function brightness(v: number, c: Vec3): Vec3 {
  return [Math.min(255, c[0] * v), Math.min(255, c[1] * v), Math.min(255, c[2] * v)];
}

function contrast(v: number, c: Vec3): Vec3 {
  const off = 128 * (1 - v);
  return [
    Math.min(255, Math.max(0, c[0] * v + off)),
    Math.min(255, Math.max(0, c[1] * v + off)),
    Math.min(255, Math.max(0, c[2] * v + off)),
  ];
}

function applyFilters(f: number[]): Vec3 {
  let c: Vec3 = [0, 0, 0];
  if (f[0] > 0.5) c = [255, 255, 255]; // invert(1)
  c = sepia(f[1], c);
  c = saturate(f[2], c);
  c = hueRotate(f[3], c);
  c = brightness(f[4], c);
  c = contrast(f[5], c);
  return c;
}

function loss(f: number[], target: Vec3): number {
  const c = applyFilters(f);
  return Math.sqrt(
    Math.pow(c[0] - target[0], 2) +
    Math.pow(c[1] - target[1], 2) +
    Math.pow(c[2] - target[2], 2),
  ) + 0.1 * Math.abs(f[5] - 1);
}

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

const BOUNDS = [[0, 1], [0, 1], [0, 20], [0, 360], [0, 5], [0, 5]];
const STEPS  = [0, 0.01, 0.1, 2, 0.02, 0.02];

function solveCssFilter(r: number, g: number, b: number): string {
  const target: Vec3 = [r, g, b];
  let bestFilters = [1, 0, 0, 0, 1, 1];
  let bestLoss = Infinity;

  for (let attempt = 0; attempt < 50; attempt++) {
    const f = [1, Math.random(), Math.random() * 8, Math.random() * 360, Math.random() * 2, Math.random() * 2];
    let cur = loss(f, target);

    for (let iter = 0; iter < 400; iter++) {
      const i = Math.floor(Math.random() * 6);
      if (i === 0) continue;
      const delta = (Math.random() > 0.5 ? 1 : -1) * STEPS[i];
      const prev = f[i];
      f[i] = clamp(f[i] + delta, BOUNDS[i][0], BOUNDS[i][1]);
      const next = loss(f, target);
      if (next < cur) { cur = next; } else { f[i] = prev; }
    }

    if (cur < bestLoss) {
      bestLoss = cur;
      bestFilters = [...f];
    }
    if (bestLoss < 2) break;
  }

  const [, sep, sat, hue, bri, con] = bestFilters;
  return [
    `invert(1)`,
    `sepia(${sep.toFixed(3)})`,
    `saturate(${sat.toFixed(2)})`,
    `hue-rotate(${hue.toFixed(1)}deg)`,
    `brightness(${bri.toFixed(3)})`,
    `contrast(${con.toFixed(3)})`,
  ].join(' ');
}

// ─── Cache ────────────────────────────────────────────────────────────────────

const filterCache: Record<string, string> = {};

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Reads the current `--primary` CSS variable (handles hex, rgb, hsl formats)
 * and returns a CSS `filter` string that colorizes a **black** image to that
 * primary color. Automatically reacts to theme switches via MutationObserver.
 *
 * Internal to the Logo component — do not import from outside this folder.
 */
export function usePrimaryColorFilter(): string {
  const [filter, setFilter] = useState<string>('');

  useEffect(() => {
    function compute() {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary')
        .trim();
      if (!raw) return;

      if (filterCache[raw]) {
        setFilter(filterCache[raw]);
        return;
      }

      const rgb = parseColor(raw);
      if (!rgb) return;

      const run = () => {
        const result = solveCssFilter(rgb[0], rgb[1], rgb[2]);
        filterCache[raw] = result;
        setFilter(result);
      };

      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(run, { timeout: 500 });
      } else {
        setTimeout(run, 0);
      }
    }

    compute();

    const observer = new MutationObserver(compute);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
    });

    return () => observer.disconnect();
  }, []);

  return filter;
}
