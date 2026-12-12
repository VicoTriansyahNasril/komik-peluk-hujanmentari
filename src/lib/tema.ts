export type Tema = 'sistem' | 'terang' | 'gelap';

const KUERI_GELAP = '(prefers-color-scheme: dark)';

export function temaEfektif(pilihan: Tema, sistemGelap: boolean): 'terang' | 'gelap' {
  if (pilihan === 'sistem') return sistemGelap ? 'gelap' : 'terang';
  return pilihan;
}

function sistemGelap(): boolean {
  try {
    return matchMedia(KUERI_GELAP).matches;
  } catch {
    return false; // peramban lama tanpa matchMedia: anggap terang
  }
}

/** Pasang `data-theme` di <html> sesuai pilihan. */
export function terapkanTema(pilihan: Tema): void {
  const efektif = temaEfektif(pilihan, sistemGelap());
  document.documentElement.dataset['theme'] = efektif === 'gelap' ? 'dark' : 'light';
}

/**
 * Ikuti perubahan tema HP selama pilihan = sistem.
 * @returns fungsi untuk melepas listener
 */
export function ikutiTemaSistem(ambilPilihan: () => Tema): () => void {
  try {
    const mq = matchMedia(KUERI_GELAP);
    const ubah = (): void => {
      if (ambilPilihan() === 'sistem') terapkanTema('sistem');
    };
    mq.addEventListener('change', ubah);
    return () => mq.removeEventListener('change', ubah);
  } catch {
    return () => {};
  }
}
