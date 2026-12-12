import type { Gambar } from '@/components/islands/DaftarChapter';
import type { Suara } from '@/lib/audio';

export interface ItemMenu {
  nomor: number;
  judul: string;
  thumb: Gambar;
}

export interface DataPembaca {
  nomor: number;
  judul: string;
  jumlahChapter: number;
  /** Nomor panel asli, urut tampil. */
  nomorPanel: number[];
  suara: Suara[];
  menu: ItemMenu[];
}
