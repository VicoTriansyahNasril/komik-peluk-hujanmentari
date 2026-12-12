import { useStore } from '@nanostores/preact';
import type { Ref } from 'preact';
import { useState } from 'preact/hooks';
import { useStoreKlien } from '@/lib/use-store-klien';
import { barTerlihat, statusSuara } from '@/stores/pengaturan';
import { Ikon } from '../Ikon';
import { BarSuara } from './BarSuara';
import { PanelPengaturan } from './PanelPengaturan';

interface Props {
  nomor: number;
  judul: string;
  jumlahChapter: number;
  adaSuara: boolean;
  cue: string;
  baruMulai: boolean;
  garisProgres: Ref<HTMLDivElement>;
}

const TOMBOL = 'grid size-11 shrink-0 place-items-center rounded-full text-fg';

export function BarAtas(p: Props) {
  const terlihat = useStore(barTerlihat);
  const status = useStoreKlien(statusSuara, 'tanya');
  const [buka, setBuka] = useState(false);
  const nyala = status === 'nyala';

  return (
    <header
      class={`fixed inset-x-0 top-0 z-30 transition-transform duration-300 ease-lembut motion-reduce:transition-none ${
        terlihat ? '' : '-translate-y-full'
      }`}
    >
      <div class="relative border-b border-line bg-bar backdrop-blur-[16px] backdrop-saturate-[1.3]">
        <div class="mx-auto flex h-14 max-w-[720px] items-center gap-1 px-1.5">
          <a href="/" aria-label="Kembali ke beranda" class={TOMBOL}>
            <Ikon nama="kembali" />
          </a>
          <div class="flex min-w-0 grow flex-col px-1">
            <span class="font-mono text-[10.5px] font-medium tracking-[0.12em] text-fg-muted">
              CHAPTER {p.nomor} / {p.jumlahChapter}
            </span>
            <span class="truncate text-[14.5px] leading-tight font-semibold">{p.judul}</span>
          </div>
          <button
            type="button"
            aria-label={nyala ? 'Matikan suara' : 'Nyalakan suara'}
            aria-pressed={nyala}
            onClick={() => statusSuara.set(nyala ? 'mati' : 'nyala')}
            class={TOMBOL}
          >
            <Ikon nama={nyala ? 'suaraNyala' : 'suaraMati'} />
          </button>
          <button
            type="button"
            aria-label="Pengaturan"
            aria-expanded={buka}
            aria-controls="pengaturan"
            onClick={() => setBuka(!buka)}
            class={`${TOMBOL} ${buka ? 'bg-sunken' : ''}`}
          >
            <Ikon nama="pengaturan" />
          </button>
        </div>
        <div
          ref={p.garisProgres}
          role="progressbar"
          aria-label="Posisi baca"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          class="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent"
        />
      </div>
      {buka && <PanelPengaturan id="pengaturan" />}
      {nyala && <BarSuara adaSuara={p.adaSuara} cue={p.cue} baruMulai={p.baruMulai} />}
    </header>
  );
}
