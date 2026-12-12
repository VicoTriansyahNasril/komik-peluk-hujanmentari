import { useEffect } from 'preact/hooks';
import { pasangSinkronTema } from '@/lib/sinkron-tema';
import type { Tema } from '@/lib/tema';
import { useStoreKlien } from '@/lib/use-store-klien';
import { tema } from '@/stores/pengaturan';
import { Ikon } from './Ikon';

const PILIHAN = [
  { nilai: 'sistem', ikon: 'hp', label: 'Ikuti tema HP' },
  { nilai: 'terang', ikon: 'matahari', label: 'Mode terang (mentari)' },
  { nilai: 'gelap', ikon: 'hujan', label: 'Mode gelap (hujan)' },
] as const satisfies readonly { nilai: Tema; ikon: string; label: string }[];

export function TemaToggle() {
  const aktif = useStoreKlien(tema, 'sistem');
  useEffect(pasangSinkronTema, []);

  return (
    <fieldset class="flex shrink-0 gap-0.5 rounded-full bg-sunken p-[3px]">
      <legend class="sr-only">Tema</legend>
      {PILIHAN.map((p) => (
        <button
          key={p.nilai}
          type="button"
          aria-label={p.label}
          title={p.label}
          aria-pressed={aktif === p.nilai}
          onClick={() => tema.set(p.nilai)}
          class={`grid size-[38px] place-items-center rounded-full transition-colors motion-reduce:transition-none ${
            aktif === p.nilai ? 'bg-surface text-fg shadow-segmen' : 'text-fg-muted'
          }`}
        >
          <Ikon nama={p.ikon} ukuran={18} />
        </button>
      ))}
    </fieldset>
  );
}
