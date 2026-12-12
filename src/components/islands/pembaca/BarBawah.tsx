import { useStore } from '@nanostores/preact';
import { useState } from 'preact/hooks';
import { barTerlihat } from '@/stores/pengaturan';
import { Ikon } from '../Ikon';
import type { ItemMenu } from './tipe';

interface Props {
  nomor: number;
  jumlahChapter: number;
  menu: ItemMenu[];
}

const TOMBOL = 'grid size-11 place-items-center rounded-full text-fg';

function Navigasi({
  ke,
  label,
  ikon,
}: {
  ke: number | undefined;
  label: string;
  ikon: 'kembali' | 'maju';
}) {
  if (ke === undefined) {
    return (
      <button type="button" disabled aria-label={label} class={`${TOMBOL} opacity-30`}>
        <Ikon nama={ikon} />
      </button>
    );
  }
  return (
    <a href={`/baca/${ke}`} aria-label={`${label}: Chapter ${ke}`} class={TOMBOL}>
      <Ikon nama={ikon} />
    </a>
  );
}

export function BarBawah({ nomor, jumlahChapter, menu }: Props) {
  const terlihat = useStore(barTerlihat);
  const [buka, setBuka] = useState(false);

  return (
    <nav
      aria-label="Navigasi chapter"
      class={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bar backdrop-blur-[16px] backdrop-saturate-[1.3] transition-transform duration-300 ease-lembut motion-reduce:transition-none ${
        terlihat ? '' : 'translate-y-full'
      }`}
    >
      {buka && (
        <ul
          id="menu-chapter"
          class="scrollbar-tipis flex snap-x gap-3 overflow-x-auto border-b border-line px-4 py-3"
        >
          {menu.map((m) => (
            <li key={m.nomor} class="shrink-0 snap-start">
              <a
                href={`/baca/${m.nomor}`}
                aria-current={m.nomor === nomor ? 'page' : undefined}
                class="flex w-[116px] flex-col gap-1 text-[12px]"
              >
                <img
                  src={m.thumb.src}
                  srcset={m.thumb.srcset}
                  sizes="116px"
                  width={m.thumb.width}
                  height={m.thumb.height}
                  alt=""
                  class={`h-20 w-[116px] rounded-[10px] object-cover ${m.nomor === nomor ? 'ring-2 ring-accent' : ''}`}
                />
                <span class="font-mono text-[10.5px] text-fg-muted">CHAPTER {m.nomor}</span>
                <span class="truncate font-medium">{m.judul}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <div class="mx-auto flex h-[60px] max-w-[720px] items-center justify-between px-2 pb-[env(safe-area-inset-bottom)]">
        <Navigasi
          ke={nomor > 1 ? nomor - 1 : undefined}
          label="Chapter sebelumnya"
          ikon="kembali"
        />
        <button
          type="button"
          aria-expanded={buka}
          aria-controls="menu-chapter"
          aria-label={`Chapter ${nomor} / ${jumlahChapter}, buka daftar chapter`}
          onClick={() => setBuka(!buka)}
          class="h-11 rounded-full border border-line px-5 font-mono text-[13px] font-medium"
        >
          CHAPTER {nomor} / {jumlahChapter}
        </button>
        <Navigasi
          ke={nomor < jumlahChapter ? nomor + 1 : undefined}
          label="Chapter berikutnya"
          ikon="maju"
        />
      </div>
    </nav>
  );
}
