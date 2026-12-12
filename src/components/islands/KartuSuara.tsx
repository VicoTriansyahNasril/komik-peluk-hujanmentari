import { useStoreKlien } from '@/lib/use-store-klien';
import { statusSuara } from '@/stores/pengaturan';
import { Ikon } from './Ikon';

export function KartuSuara({ teks }: { teks: string }) {
  const status = useStoreKlien(statusSuara, 'tanya');
  if (status !== 'tanya') return null;

  return (
    <section
      aria-labelledby="kartu-suara-h"
      class="kartu-suara m-4 rounded-[18px] border border-line bg-surface p-5"
    >
      <div class="flex items-start gap-3">
        <Ikon nama="hujan" ukuran={22} class="mt-0.5 shrink-0 text-accent" />
        <div>
          <h2 id="kartu-suara-h" class="text-[16px] font-semibold">
            Dengar hujannya juga?
          </h2>
          <p class="mt-1 text-[14px] text-fg-muted">{teks}</p>
        </div>
      </div>
      <div class="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => statusSuara.set('nyala')}
          class="h-[46px] rounded-full bg-btn font-semibold text-btn-fg"
        >
          Nyalakan suara
        </button>
        <button
          type="button"
          onClick={() => statusSuara.set('mati')}
          class="h-[46px] rounded-full border border-line font-medium"
        >
          Tanpa suara
        </button>
      </div>
    </section>
  );
}
