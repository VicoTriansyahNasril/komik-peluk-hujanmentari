import { useEffect, useRef, useState } from 'preact/hooks';
import { buatMesinSuara, buatSumberTrek, type Suara } from '@/lib/audio';
import { amatiPanel } from '@/lib/panel-observer';
import { barTerlihat, catatProgres, statusSuara, volume } from '@/stores/pengaturan';

const GESTUR = ['pointerdown', 'keydown'] as const;
const CUE_BARU_MS = 1600;

function panelDiHalaman(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('[data-panel]')];
}

function gerakDikurangi(): boolean {
  try {
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** Mesin suara + animasi + progres, terikat pada panel yang terlihat. */
export function usePanelDanSuara(nomor: number, nomorPanel: number[], peta: Suara[]) {
  const [cue, setCue] = useState(peta[0]?.cue ?? '');
  const [baruMulai, setBaruMulai] = useState(false);

  useEffect(() => {
    const mesin = buatMesinSuara(peta, buatSumberTrek());
    const kurangiGerak = gerakDikurangi();
    let timerCue: ReturnType<typeof setTimeout> | undefined;

    const lepasCue = mesin.onCue((teks) => {
      setCue(teks);
      setBaruMulai(true);
      clearTimeout(timerCue);
      timerCue = setTimeout(() => setBaruMulai(false), CUE_BARU_MS);
    });

    // Suara nyala secara bawaan. Coba langsung; bila peramban memblokir autoplay,
    // trek baru berbunyi setelah gesture pertama di halaman ini.
    const bukaDenganGestur = (): void => {
      for (const g of GESTUR) document.removeEventListener(g, bukaDenganGestur);
      if (statusSuara.get() === 'nyala') void mesin.buka();
    };
    if (statusSuara.get() === 'nyala') {
      void mesin.buka();
      for (const g of GESTUR) document.addEventListener(g, bukaDenganGestur, { once: true });
    }
    // Dipanggil sinkron di dalam klik tombol suara, jadi play() masih dalam gesture pengguna.
    const lepasStatus = statusSuara.subscribe((s) => {
      if (s === 'nyala') void mesin.buka();
      else mesin.matikan();
    });
    const lepasVolume = volume.subscribe((v) => mesin.setVolume(v));

    const ubahVisibilitas = (): void => (document.hidden ? mesin.jeda() : mesin.lanjut());
    document.addEventListener('visibilitychange', ubahVisibilitas);

    const urutan = new Map(nomorPanel.map((n, i) => [n, i + 1]));
    const video = [...document.querySelectorAll<HTMLVideoElement>('video[data-animasi]')];
    const berhentiAmati = amatiPanel(panelDiHalaman(), (terlihat) => {
      mesin.sinkron(terlihat);
      for (const v of video) {
        const n = Number(v.closest<HTMLElement>('[data-panel]')?.dataset['panel']);
        if (terlihat.has(n) && !kurangiGerak) v.play().catch(() => {});
        else v.pause();
      }
      let jauh = 0;
      for (const n of terlihat) jauh = Math.max(jauh, urutan.get(n) ?? 0);
      if (jauh > 0) catatProgres(nomor, { dibaca: jauh, total: nomorPanel.length, selesai: false });
    });

    return () => {
      berhentiAmati();
      lepasCue();
      lepasStatus();
      lepasVolume();
      clearTimeout(timerCue);
      for (const g of GESTUR) document.removeEventListener(g, bukaDenganGestur);
      document.removeEventListener('visibilitychange', ubahVisibilitas);
      mesin.dispose();
    };
  }, [nomor, nomorPanel, peta]);

  return { cue, baruMulai };
}

/** Tandai chapter selesai saat bagian akhir terlihat. */
export function useTandaSelesai(nomor: number, total: number): void {
  useEffect(() => {
    const akhir = document.getElementById('akhir-chapter');
    if (!akhir) return;
    const obs = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting))
        catatProgres(nomor, { dibaca: total, total, selesai: true });
    });
    obs.observe(akhir);
    return () => obs.disconnect();
  }, [nomor, total]);
}

/** Garis progres mengikuti gulir; diubah lewat CSSOM (aman untuk CSP). */
export function useGarisProgres() {
  const garis = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let antre = 0;
    const perbarui = (): void => {
      antre = 0;
      const el = garis.current;
      if (!el) return;
      const maks = document.documentElement.scrollHeight - innerHeight;
      const f = maks > 0 ? Math.min(1, Math.max(0, scrollY / maks)) : 0;
      el.style.transform = `scaleX(${f})`;
      el.setAttribute('aria-valuenow', String(Math.round(f * 100)));
    };
    const gulir = (): void => {
      if (!antre) antre = requestAnimationFrame(perbarui);
    };
    addEventListener('scroll', gulir, { passive: true });
    perbarui();
    return () => {
      removeEventListener('scroll', gulir);
      cancelAnimationFrame(antre);
    };
  }, []);
  return garis;
}

/** Ketuk panel = sembunyikan/tampilkan bar. */
export function useKetukPanel(): void {
  useEffect(() => {
    const ketuk = (e: MouseEvent): void => {
      const t = e.target as Element; // batas DOM
      if (t.closest('[data-panel]') && !t.closest('a,button,input'))
        barTerlihat.set(!barTerlihat.get());
    };
    document.addEventListener('click', ketuk);
    return () => document.removeEventListener('click', ketuk);
  }, []);
}

/** Deteksi panel gagal dimuat (koneksi putus) dan sediakan "Coba lagi". */
export function useGalatPanel() {
  const [galat, setGalat] = useState(false);
  const gagal = useRef(new Set<HTMLImageElement>());

  useEffect(() => {
    const tangkap = (e: Event): void => {
      const t = e.target;
      if (t instanceof HTMLImageElement && t.closest('[data-panel]')) {
        gagal.current.add(t);
        setGalat(true);
      }
    };
    document.addEventListener('error', tangkap, true);
    return () => document.removeEventListener('error', tangkap, true);
  }, []);

  function cobaLagi(): void {
    for (const img of gagal.current) {
      const { src, srcset } = img;
      img.srcset = '';
      img.src = '';
      img.srcset = srcset;
      img.src = src;
    }
    gagal.current.clear();
    setGalat(false);
  }

  return { galat, cobaLagi };
}
