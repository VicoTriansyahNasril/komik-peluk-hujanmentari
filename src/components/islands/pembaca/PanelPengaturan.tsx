import { useStore } from '@nanostores/preact';
import type { Tema } from '@/lib/tema';
import { teksSuara, tema } from '@/stores/pengaturan';

const SEGMEN: readonly { nilai: Tema; label: string }[] = [
  { nilai: 'sistem', label: 'Ikuti HP' },
  { nilai: 'terang', label: 'Mentari' },
  { nilai: 'gelap', label: 'Hujan' },
];

export function PanelPengaturan({ id }: { id: string }) {
  const aktif = useStore(tema);
  const teks = useStore(teksSuara);

  return (
    <div id={id} class="border-b border-line bg-surface px-4 py-4">
      <div class="mx-auto flex max-w-[720px] flex-col gap-4">
        <fieldset>
          <legend class="mb-2 font-mono text-[10.5px] font-medium tracking-[0.14em] text-fg-muted">
            TEMA
          </legend>
          <div class="grid grid-cols-3 gap-0.5 rounded-full bg-sunken p-[3px]">
            {SEGMEN.map((s) => (
              <button
                key={s.nilai}
                type="button"
                aria-pressed={aktif === s.nilai}
                onClick={() => tema.set(s.nilai)}
                class={`h-11 rounded-full text-[13.5px] font-medium ${
                  aktif === s.nilai ? 'bg-surface text-fg shadow-segmen' : 'text-fg-muted'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div class="flex items-center gap-3">
          <span class="grow">
            <span id="label-teks-suara" class="block text-[14px] font-semibold">
              Teks suara
            </span>
            <span class="block text-[12.5px] text-fg-muted">
              Keterangan suara di panel, untuk yang membaca tanpa audio
            </span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={teks}
            aria-labelledby="label-teks-suara"
            onClick={() => teksSuara.set(!teks)}
            class="grid h-11 w-12 shrink-0 place-items-center"
          >
            <span
              class={`flex h-6 w-10 items-center rounded-full p-[3px] transition-colors motion-reduce:transition-none ${teks ? 'bg-btn' : 'bg-switch-off'}`}
            >
              <span
                class={`size-[18px] rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${teks ? 'translate-x-4' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
