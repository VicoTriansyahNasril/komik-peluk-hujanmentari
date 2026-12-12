import { h } from 'preact';
import { IKON, type NamaIkon } from '@/lib/ikon';

interface Props {
  nama: NamaIkon;
  ukuran?: number;
  class?: string;
}

export function Ikon({ nama, ukuran = 20, class: kelas }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      class={kelas}
    >
      {IKON[nama].map(([tag, attrs]) => h(tag, attrs))}
    </svg>
  );
}
