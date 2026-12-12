import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudRain,
  type IconNode,
  Play,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide';

/** Ikon lucide yang dipakai (DESIGN.md §3.5). Di-inline sebagai SVG, tanpa runtime lucide. */
export const IKON = {
  kembali: ChevronLeft,
  maju: ChevronRight,
  awan: Cloud,
  hujan: CloudRain,
  play: Play,
  pengaturan: SlidersHorizontal,
  hp: Smartphone,
  matahari: Sun,
  suaraNyala: Volume2,
  suaraMati: VolumeX,
  wifiPutus: WifiOff,
} satisfies Record<string, IconNode>;

export type NamaIkon = keyof typeof IKON;
