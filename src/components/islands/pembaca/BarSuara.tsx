import { useStore } from '@nanostores/preact';
import { volume } from '@/stores/pengaturan';

interface Props {
  adaSuara: boolean;
  cue: string;
  baruMulai: boolean;
}

export function BarSuara({ adaSuara, cue, baruMulai }: Props) {
  const vol = useStore(volume);
  return (
    <div class="border-b border-line bg-bar">
      <div class="mx-auto flex h-[42px] max-w-[720px] items-center gap-3 px-4">
        <span
          aria-hidden="true"
          class={`size-2 shrink-0 rounded-full transition-colors ${baruMulai ? 'bg-accent' : 'bg-line'}`}
        />
        <span aria-live="polite" class="min-w-0 grow truncate text-[13px] text-fg-muted">
          {adaSuara ? cue : 'Chapter ini tanpa suara'}
        </span>
        {adaSuara && (
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={vol}
            aria-label="Volume"
            onInput={(e) => volume.set(Number(e.currentTarget.value))}
            class="w-24 accent-[var(--accent)]"
          />
        )}
      </div>
    </div>
  );
}
