import { describe, expect, it } from 'vitest';
import { chapterLanjutan, statusBaca } from '@/lib/beranda';

describe('beranda', () => {
  it('pembaca baru tidak punya chapter lanjutan', () => {
    expect(chapterLanjutan({}, '', 5)).toBeUndefined();
  });
  it('melanjutkan chapter yang belum selesai', () => {
    expect(chapterLanjutan({ 3: { dibaca: 4, total: 10, selesai: false } }, '3', 5)).toBe(3);
  });
  it('menawarkan chapter berikutnya setelah selesai, dan tidak ada setelah tamat', () => {
    expect(chapterLanjutan({ 2: { dibaca: 10, total: 10, selesai: true } }, '2', 5)).toBe(3);
    expect(
      chapterLanjutan({ 5: { dibaca: 15, total: 15, selesai: true } }, '5', 5),
    ).toBeUndefined();
  });
  it('status baca per chapter', () => {
    const p = {
      1: { dibaca: 15, total: 15, selesai: true },
      2: { dibaca: 3, total: 10, selesai: false },
    };
    expect(statusBaca(p, 1)).toBe('selesai');
    expect(statusBaca(p, 2)).toBe('sedang');
    expect(statusBaca(p, 3)).toBe('belum');
  });
});
