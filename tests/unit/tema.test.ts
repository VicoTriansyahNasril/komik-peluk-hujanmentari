import { describe, expect, it } from 'vitest';
import { temaEfektif } from '@/lib/tema';

describe('temaEfektif', () => {
  it('mengikuti sistem saat pilihan = sistem', () => {
    expect(temaEfektif('sistem', true)).toBe('gelap');
    expect(temaEfektif('sistem', false)).toBe('terang');
  });
  it('pilihan eksplisit mengalahkan sistem', () => {
    expect(temaEfektif('terang', true)).toBe('terang');
    expect(temaEfektif('gelap', false)).toBe('gelap');
  });
});
