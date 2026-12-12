import { statusBaca } from '@/lib/beranda';
import { useStoreKlien } from '@/lib/use-store-klien';
import { progres } from '@/stores/pengaturan';

export interface Gambar {
  src: string;
  srcset: string;
  width: number;
  height: number;
}

export interface RingkasChapter {
  nomor: number;
  judul: string;
  jumlahPanel: number;
  thumb: Gambar;
}

interface Props {
  chapters: RingkasChapter[];
}

const LABEL = { belum: 'Baca', sedang: 'Lanjut', selesai: 'Ulang' } as const;

export function DaftarChapter({ chapters }: Props) {
  const p = useStoreKlien(progres, {});

  return (
    <ol class="flex flex-col">
      {chapters.map((c, i) => {
        const status = statusBaca(p, c.nomor);
        const prog = p[c.nomor];
        const href =
          status === 'sedang' && prog
            ? `/baca/${c.nomor}#panel-${prog.dibaca}`
            : `/baca/${c.nomor}`;
        return (
          <li key={c.nomor} class={i > 0 ? 'border-t border-line' : ''}>
            <a href={href} class="group flex items-center gap-3.5 py-3">
              <img
                src={c.thumb.src}
                srcset={c.thumb.srcset}
                sizes="120px"
                width={c.thumb.width}
                height={c.thumb.height}
                alt=""
                loading="lazy"
                decoding="async"
                class={`aspect-[120/82] w-[min(120px,27%)] shrink-0 rounded-[10px] object-cover ${
                  status === 'selesai' ? 'opacity-60' : ''
                }`}
              />
              <span class="flex min-w-0 grow flex-col gap-0.5">
                <span class="font-mono text-[11px] font-medium tracking-[0.1em] text-fg-muted">
                  CHAPTER {c.nomor}
                </span>
                <span class="text-[15px] leading-[1.3] font-semibold text-fg">{c.judul}</span>
                <Status status={status} jumlah={c.jumlahPanel} dibaca={prog?.dibaca ?? 0} />
              </span>
              <span
                class={`inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-[13px] font-medium text-fg transition-colors group-hover:bg-sunken motion-reduce:transition-none ${
                  status === 'sedang' ? 'border-accent' : 'border-line'
                }`}
              >
                {LABEL[status]}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

function Status({
  status,
  jumlah,
  dibaca,
}: {
  status: keyof typeof LABEL;
  jumlah: number;
  dibaca: number;
}) {
  if (status === 'selesai') return <span class="text-[12.5px] text-fg-muted">Sudah dibaca</span>;
  if (status === 'belum') return <span class="text-[12.5px] text-fg-muted">{jumlah} panel</span>;
  const persen = Math.round((Math.min(dibaca, jumlah) / jumlah) * 100);
  return (
    <span class="flex flex-col gap-1.5">
      <span class="text-[12.5px] text-accent">Sedang dibaca · {jumlah} panel</span>
      <progress
        value={persen}
        max={100}
        aria-label={`${persen}% dibaca`}
        class="h-[3px] w-full max-w-[160px] appearance-none overflow-hidden rounded-full bg-sunken [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-sunken [&::-webkit-progress-value]:bg-accent"
      />
    </span>
  );
}
