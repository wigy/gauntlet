import { describe, expect, it } from 'vitest';
import { MAX_TILE_TYPES, decodeTiles, encodeTiles } from '../src/net/protocol';

describe('tile encoding', () => {
  it('round-trips every value up to MAX_TILE_TYPES', () => {
    const tiles = Uint8Array.from({ length: MAX_TILE_TYPES }, (_, i) => i);
    expect(decodeTiles(encodeTiles(tiles))).toEqual(tiles);
  });

  it('matches the old one-digit encoding for 0-9', () => {
    expect(encodeTiles([0, 1, 2, 9])).toBe('0129');
  });
});
