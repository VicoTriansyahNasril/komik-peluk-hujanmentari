import { chapterLanjutan } from '@/lib/beranda';
import { useStoreKlien } from '@/lib/use-store-klien';
import { progres, terakhir } from '@/stores/pengaturan';
import { Ikon } from './Ikon';

interface Props {
  jumlahChapter: number;
}

export function TombolMulai({ jumlahChapter }: Props) {
  const p = useStoreKlien(progres, {});
  const t = useStoreKlien(terakhir, '');
  const lanjut = chapterLanjutan(p, t, jumlahChapter);

  return (
    <div class="flex flex-col items-center gap-3">
      <a
        href={`/baca/${lanjut ?? 1}`}
        class="inline-flex h-[54px] items-center gap-2.5 rounded-full bg-btn px-8 text-[16px] font-semibold text-btn-fg transition-transform active:scale-[0.98] motion-reduce:transition-none"
      >
        <Ikon nama="play" ukuran={16} class="fill-current" />
        {lanjut ? `Lanjutkan Chapter ${lanjut}` : 'Mulai Baca'}
      </a>
      {lanjut && lanjut > 1 && (
        <a href="/baca/1" class="py-2 text-[13px] text-fg-muted underline underline-offset-4">
          atau mulai dari Chapter 1
        </a>
      )}
    </div>
  );
}
