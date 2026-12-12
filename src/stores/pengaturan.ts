import { persistentAtom } from '@nanostores/persistent';
import { atom } from 'nanostores';
import type { Tema } from '@/lib/tema';

export type StatusSuara = 'tanya' | 'nyala' | 'mati';

export interface ProgresChapter {
  /** Panel terjauh yang sudah terlihat (urutan tampil, mulai 1). */
  dibaca: number;
  total: number;
  selesai: boolean;
}

export type Progres = Record<string, ProgresChapter>;

function bacaJson<T>(cadangan: T): (teks: string) => T {
  return (teks) => {
    try {
      return JSON.parse(teks) as T; // batas sistem: isi localStorage
    } catch {
      return cadangan;
    }
  };
}

function pilihan<T extends string>(boleh: readonly T[], bawaan: T): (teks: string) => T {
  return (teks) => (boleh.includes(teks as T) ? (teks as T) : bawaan);
}

export const tema = persistentAtom<Tema>('phpm-tema', 'sistem', {
  encode: (v) => v,
  decode: pilihan(['sistem', 'terang', 'gelap'], 'sistem'),
});

export const statusSuara = persistentAtom<StatusSuara>('phpm-suara', 'tanya', {
  encode: (v) => v,
  decode: pilihan(['tanya', 'nyala', 'mati'], 'tanya'),
});

export const volume = persistentAtom<number>('phpm-volume', 0.8, {
  encode: String,
  decode: (teks) => {
    const v = Number(teks);
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.8;
  },
});

export const teksSuara = persistentAtom<boolean>('phpm-teks-suara', false, {
  encode: (v) => (v ? '1' : '0'),
  decode: (teks) => teks === '1',
});

export const progres = persistentAtom<Progres>(
  'phpm-progres',
  {},
  {
    encode: JSON.stringify,
    decode: bacaJson<Progres>({}),
  },
);

/** Nomor chapter yang terakhir dibuka. */
export const terakhir = persistentAtom<string>('phpm-terakhir', '');

/** Bar atas & bawah pembaca (disembunyikan saat panel diketuk). */
export const barTerlihat = atom(true);

export function catatProgres(nomor: number, data: ProgresChapter): void {
  const lama = progres.get()[nomor];
  const baru: ProgresChapter = {
    total: data.total,
    dibaca: Math.max(lama?.dibaca ?? 0, data.dibaca),
    selesai: (lama?.selesai ?? false) || data.selesai,
  };
  if (lama && lama.dibaca === baru.dibaca && lama.selesai === baru.selesai) return;
  progres.set({ ...progres.get(), [nomor]: baru });
}
