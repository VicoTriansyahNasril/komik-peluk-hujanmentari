import { useEffect, useRef, useState } from 'preact/hooks';

interface Props {
  logoPutih: string;
  logoMerah: string;
}

const KUNCI = 'phpm-pembuka';
const DURASI_KELUAR_MS = 600;

function tandaiSelesai(): void {
  try {
    sessionStorage.setItem(KUNCI, '1');
  } catch {
    // Mode privat: pembuka akan tampil lagi di kunjungan berikutnya, tidak masalah.
  }
}

/** Layar pembuka kreator. Timeline berjalan lewat CSS; island ini menangani "Lewati" dan sesi. */
export function Pembuka({ logoPutih, logoMerah }: Props) {
  const [tampil, setTampil] = useState(true);
  const akar = useRef<HTMLDivElement>(null);
  const tombol = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset['pembuka'] === 'selesai') {
      setTampil(false);
      return;
    }
    tombol.current?.focus({ preventScroll: true });
    const el = akar.current;
    const habis = (e: AnimationEvent): void => {
      if (e.target !== el || e.animationName !== 'pembuka-keluar') return;
      tandaiSelesai();
      setTampil(false);
    };
    el?.addEventListener('animationend', habis);
    return () => el?.removeEventListener('animationend', habis);
  }, []);

  function keluar(): void {
    const el = akar.current;
    if (!el || el.dataset['keluar'] !== undefined) return;
    el.dataset['keluar'] = '';
    tandaiSelesai();
    setTimeout(() => setTampil(false), DURASI_KELUAR_MS);
  }

  if (!tampil) return null;

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: ketuk di mana saja = lewati; keyboard memakai tombol "Lewati".
    <div
      ref={akar}
      role="dialog"
      aria-label="Pembuka"
      class="pembuka fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg px-6 text-center"
      onClick={keluar}
    >
      <div class="pembuka-isi flex flex-col items-center gap-3">
        <img
          src={logoMerah}
          alt="Universitas Pendidikan Indonesia"
          width={198}
          height={44}
          class="h-11 w-auto dark:hidden"
        />
        <img
          src={logoPutih}
          alt="Universitas Pendidikan Indonesia"
          width={198}
          height={44}
          class="hidden h-11 w-auto dark:block"
        />
        <p class="mt-3 font-mono text-[11px] font-medium tracking-[0.24em] text-fg-muted">KARYA</p>
        <p class="text-2xl font-semibold tracking-tight text-fg">Salmalika Savita</p>
        <p class="text-[13px] text-fg-muted">Pendidikan Multimedia · UPI Kampus Cibiru</p>
      </div>
      <button
        ref={tombol}
        type="button"
        onClick={keluar}
        class="absolute bottom-7 h-11 rounded-full border border-line px-6 text-[14px] font-medium text-fg"
      >
        Lewati
      </button>
    </div>
  );
}
