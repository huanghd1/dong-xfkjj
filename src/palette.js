import * as THREE from 'three';

/**
 * DY-480 · Desert Off-Road Racing
 * Strict Design DNA Color Palette
 */
export const PALETTE = Object.freeze({
  SAND_BASE: '#C9A381',     // 主底 · Sun-baked desert sand & horizon haze
  HIGHLIGHT: '#D3C4B6',     // 高光/文字 · Pale limestone light & HUD text
  ACCENT: '#A6795C',        // 核心强调 · Baja terracotta clay & race accents
  OCHRE: '#B28B6E',         // 辅色 1 · Warm desert clay / packed dirt
  OBSIDIAN: '#13171E'       // 辅色 2 · Chassis steel, tires, deep shadow & HUD ink
});

export const HEX = Object.freeze({
  SAND_BASE: 0xc9a381,
  HIGHLIGHT: 0xd3c4b6,
  ACCENT: 0xa6795c,
  OCHRE: 0xb28b6e,
  OBSIDIAN: 0x13171e
});

export function colorFromHex(hex) {
  return new THREE.Color(hex);
}
