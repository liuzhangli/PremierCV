/* ─── cvColors.js ──────────────────────────────────────────────────────────────
   Colour derivation utilities for CV templates.
   Given any hex accent colour, computes a palette of 7 shades used by all
   templates to replace their hardcoded colour constants.
──────────────────────────────────────────────────────────────────────────── */

function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ]
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const lf = (max + min) / 2
  if (max === min) return [0, 0, Math.round(lf * 100)]
  const d  = max - min
  const sf = lf > 0.5 ? d / (2 - max - min) : d / (max + min)
  let hf
  switch (max) {
    case r: hf = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
    case g: hf = ((b - r) / d + 2) / 6; break
    default: hf = ((r - g) / d + 4) / 6
  }
  return [Math.round(hf * 360), Math.round(sf * 100), Math.round(lf * 100)]
}

function hslToHex(h, s, l) {
  s /= 100; l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = n => {
    const k = (n + h / 30) % 12
    return Math.round(255 * (l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)))
      .toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Math.round(v)))

/**
 * Derives a 7-shade palette from a single hex accent colour.
 *
 * Mapping to original template constants:
 *   base   — the chosen accent (replaces GREEN, BLUE, VIOLET, TEAL, CORP, NAVY…)
 *   dark   — slightly darker (avatar bg, gradient mid point)
 *   xdark  — very dark (sidebar backgrounds, gradient deep end)
 *   mid    — slightly lighter (secondary accent in content area)
 *   bright — bright light variant (text/accent on a dark sidebar)
 *   light  — very light tint (tag backgrounds, callout fills)
 *   pale   — near-white tint (column backgrounds, subtle washes)
 *
 * @param {string} hex – 6-digit hex, e.g. '#3B4AC8'
 * @returns {{ base, dark, xdark, mid, bright, light, pale }}
 */
export function derivePalette(hex) {
  if (!hex || !/^#[0-9A-Fa-f]{6}$/.test(hex)) return derivePalette('#4338ca')

  const [r, g, b] = hexToRgb(hex)
  const [h, s, l] = rgbToHsl(r, g, b)

  return {
    base:   hex,
    dark:   hslToHex(h, clamp(s + 10, 15, 100), clamp(Math.round(l * 0.52), 6, 42)),
    xdark:  hslToHex(h, clamp(s +  7, 12, 100), clamp(Math.round(l * 0.38), 4, 28)),
    mid:    hslToHex(h, clamp(s -  5, 10, 100), clamp(Math.round(l * 1.38), 38, 72)),
    bright: hslToHex(h, clamp(s + 15, 30, 100), clamp(l + 22, 62, 86)),
    light:  hslToHex(h, clamp(s - 28,  5,  65), clamp(l + 40, 82, 95)),
    pale:   hslToHex(h, clamp(s - 40,  3,  50), clamp(l + 46, 90, 97)),
  }
}

/**
 * Appends a 2-digit hex alpha to a 6-digit hex colour.
 * e.g. hexAlpha('#FF5500', 0.33)  →  '#FF550054'
 * Can be used for CSS properties that accept 8-digit hex.
 */
export function hexAlpha(hex, opacity) {
  const alpha = Math.round(Math.min(1, Math.max(0, opacity)) * 255)
    .toString(16).padStart(2, '0')
  return hex + alpha
}
