export type Trek = 'hujan' | 'kelas-ramai' | 'ketuk-hp' | 'tawa-mengejek';

export interface Suara {
  trek: Trek;
  dari: number;
  sampai: number;
  gain: number;
  cue: string;
}

/** Bagian HTMLAudioElement yang dipakai mesin (memudahkan pengujian). */
export interface AudioLike {
  loop: boolean;
  muted: boolean;
  volume: number;
  currentTime: number;
  play(): Promise<void>;
  pause(): void;
}

export type SumberTrek = (trek: Trek) => AudioLike;

export interface MesinSuara {
  /** Buka kunci audio; wajib dipanggil di dalam gesture pengguna. */
  buka(): Promise<void>;
  sinkron(terlihat: ReadonlySet<number>): void;
  setVolume(v: number): void;
  /** Hentikan semua suara dan kunci lagi sampai `buka()` dipanggil. */
  matikan(): void;
  /** Tab disembunyikan / ditampilkan lagi. */
  jeda(): void;
  lanjut(): void;
  dispose(): void;
  onCue(cb: (teks: string) => void): () => void;
}

export const FADE_LANGKAH = 0.05;
export const FADE_INTERVAL_MS = 50;

interface Saluran {
  suara: Suara;
  audio: AudioLike;
  aktif: boolean;
  timer: ReturnType<typeof setInterval> | undefined;
}

function putar(audio: AudioLike): void {
  audio.play().catch(() => {
    // Diblokir peramban (belum ada gesture) — diam saja, akan dicoba lagi saat sinkron berikutnya.
  });
}

export function buatMesinSuara(peta: readonly Suara[], sumber: SumberTrek): MesinSuara {
  const saluran: Saluran[] = peta.map((suara) => {
    const audio = sumber(suara.trek);
    audio.loop = true;
    audio.volume = 0;
    return { suara, audio, aktif: false, timer: undefined };
  });
  const pendengarCue = new Set<(teks: string) => void>();
  let vol = 1;
  let terbuka = false;
  let dijeda = false;
  let terlihatTerakhir: ReadonlySet<number> = new Set();

  function hentikanFade(s: Saluran): void {
    if (s.timer !== undefined) clearInterval(s.timer);
    s.timer = undefined;
  }

  function fadeKe(s: Saluran, target: number, selesai?: () => void): void {
    hentikanFade(s);
    s.timer = setInterval(() => {
      const v = s.audio.volume;
      const langkah = Math.min(FADE_LANGKAH, Math.abs(target - v));
      s.audio.volume = v < target ? v + langkah : v - langkah;
      if (Math.abs(s.audio.volume - target) < 1e-6) {
        s.audio.volume = target;
        hentikanFade(s);
        selesai?.();
      }
    }, FADE_INTERVAL_MS);
  }

  function mulai(s: Saluran): void {
    s.aktif = true;
    if (!terbuka || dijeda) return;
    s.audio.currentTime = 0;
    s.audio.volume = 0;
    putar(s.audio);
    fadeKe(s, s.suara.gain * vol);
    for (const cb of pendengarCue) cb(s.suara.cue);
  }

  function berhenti(s: Saluran): void {
    s.aktif = false;
    fadeKe(s, 0, () => s.audio.pause());
  }

  function hentikanSemua(): void {
    for (const s of saluran) {
      hentikanFade(s);
      s.audio.pause();
      s.audio.volume = 0;
      s.aktif = false;
    }
  }

  return {
    async buka() {
      const kunci = saluran.map(async ({ audio }) => {
        audio.muted = true;
        try {
          await audio.play();
        } catch {
          // Gagal membuka kunci satu trek tidak boleh menggagalkan trek lain.
        }
        audio.pause();
        audio.muted = false;
      });
      await Promise.all(kunci);
      terbuka = true;
      for (const s of saluran) s.aktif = false;
      this.sinkron(terlihatTerakhir);
    },

    sinkron(terlihat) {
      terlihatTerakhir = terlihat;
      for (const s of saluran) {
        let dalamRentang = false;
        for (const n of terlihat) {
          if (n >= s.suara.dari && n <= s.suara.sampai) dalamRentang = true;
        }
        if (dalamRentang && !s.aktif) mulai(s);
        else if (!dalamRentang && s.aktif) berhenti(s);
      }
    },

    setVolume(v) {
      vol = Math.min(1, Math.max(0, v));
      for (const s of saluran) {
        if (!s.aktif || !terbuka) continue;
        hentikanFade(s);
        s.audio.volume = s.suara.gain * vol;
      }
    },

    matikan() {
      terbuka = false;
      hentikanSemua();
    },

    jeda() {
      dijeda = true;
      for (const s of saluran) {
        hentikanFade(s);
        s.audio.pause();
      }
    },

    lanjut() {
      dijeda = false;
      if (!terbuka) return;
      for (const s of saluran) {
        if (!s.aktif) continue;
        s.audio.volume = s.suara.gain * vol;
        putar(s.audio);
      }
    },

    dispose() {
      hentikanSemua();
      pendengarCue.clear();
    },

    onCue(cb) {
      pendengarCue.add(cb);
      return () => pendengarCue.delete(cb);
    },
  };
}

/** Pilih .webm (Opus) bila didukung, selain itu .m4a (Safari). */
export function buatSumberTrek(): SumberTrek {
  let ekstensi = 'm4a';
  try {
    if (new Audio().canPlayType('audio/webm; codecs="opus"') !== '') ekstensi = 'webm';
  } catch {
    // Lingkungan tanpa Audio: biarkan m4a.
  }
  return (trek) => {
    const audio = new Audio(`/audio/${trek}.${ekstensi}`);
    audio.preload = 'none';
    return audio;
  };
}
