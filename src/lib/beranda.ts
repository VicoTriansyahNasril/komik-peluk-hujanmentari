import type { Progres } from '@/stores/pengaturan';

export type StatusBaca = 'belum' | 'sedang' | 'selesai';

export function statusBaca(progres: Progres, nomor: number): StatusBaca {
  const p = progres[nomor];
  if (!p) return 'belum';
  return p.selesai ? 'selesai' : 'sedang';
}

/**
 * Chapter yang ditawarkan tombol utama untuk pembaca kembali.
 * @returns nomor chapter, atau `undefined` untuk pembaca baru / yang sudah tamat
 */
export function chapterLanjutan(
  progres: Progres,
  terakhir: string,
  jumlah: number,
): number | undefined {
  const n = Number(terakhir);
  if (!Number.isInteger(n) || n < 1 || n > jumlah) return undefined;
  if (!progres[n]?.selesai) return n;
  return n < jumlah ? n + 1 : undefined;
}
