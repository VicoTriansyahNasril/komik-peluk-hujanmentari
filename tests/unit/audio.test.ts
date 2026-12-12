import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type AudioLike, buatMesinSuara, type Suara, type Trek } from '@/lib/audio';

class AudioPalsu implements AudioLike {
  loop = false;
  muted = false;
  volume = 1;
  currentTime = 0;
  diputar = false;
  jumlahPlay = 0;
  play(): Promise<void> {
    this.diputar = true;
    this.jumlahPlay += 1;
    return Promise.resolve();
  }
  pause(): void {
    this.diputar = false;
  }
}

const PETA: Suara[] = [{ trek: 'hujan', dari: 2, sampai: 8, gain: 0.6, cue: 'Hujan' }];

function siapkan(peta: Suara[] = PETA) {
  const audio = new Map<Trek, AudioPalsu>();
  const mesin = buatMesinSuara(peta, (trek) => {
    const a = new AudioPalsu();
    audio.set(trek, a);
    return a;
  });
  return { mesin, hujan: audio.get('hujan') as AudioPalsu };
}

describe('mesin suara', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('tidak memutar apa pun sebelum dibuka', () => {
    const { mesin, hujan } = siapkan();
    mesin.sinkron(new Set([3]));
    expect(hujan.diputar).toBe(false);
    expect(hujan.loop).toBe(true);
  });

  it('memutar dengan fade in saat rentang terlihat setelah dibuka', async () => {
    const { mesin, hujan } = siapkan();
    await mesin.buka();
    mesin.sinkron(new Set([1]));
    expect(hujan.diputar).toBe(false);
    mesin.sinkron(new Set([1, 2]));
    expect(hujan.diputar).toBe(true);
    expect(hujan.volume).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(hujan.volume).toBeCloseTo(0.6);
  });

  it('memutar trek yang sudah terlihat begitu kunci dibuka', async () => {
    const { mesin, hujan } = siapkan();
    mesin.sinkron(new Set([4]));
    await mesin.buka();
    expect(hujan.diputar).toBe(true);
  });

  it('fade out lalu pause saat rentang tidak terlihat, dan mulai dari awal saat kembali', async () => {
    const { mesin, hujan } = siapkan();
    await mesin.buka();
    mesin.sinkron(new Set([5]));
    vi.advanceTimersByTime(2000);
    hujan.currentTime = 12;
    mesin.sinkron(new Set([9]));
    vi.advanceTimersByTime(2000);
    expect(hujan.volume).toBe(0);
    expect(hujan.diputar).toBe(false);
    mesin.sinkron(new Set([8]));
    expect(hujan.currentTime).toBe(0);
    expect(hujan.diputar).toBe(true);
  });

  it('tidak memulai ulang selama masih di dalam rentang', async () => {
    const { mesin, hujan } = siapkan();
    await mesin.buka();
    mesin.sinkron(new Set([2]));
    const awal = hujan.jumlahPlay;
    mesin.sinkron(new Set([3, 4]));
    expect(hujan.jumlahPlay).toBe(awal);
  });

  it('volume global mengalikan gain trek', async () => {
    const { mesin, hujan } = siapkan();
    await mesin.buka();
    mesin.sinkron(new Set([2]));
    mesin.setVolume(0.5);
    expect(hujan.volume).toBeCloseTo(0.3);
  });

  it('jeda dan lanjut mengikuti visibilitas tab', async () => {
    const { mesin, hujan } = siapkan();
    await mesin.buka();
    mesin.sinkron(new Set([2]));
    mesin.jeda();
    expect(hujan.diputar).toBe(false);
    mesin.lanjut();
    expect(hujan.diputar).toBe(true);
  });

  it('matikan menghentikan semua dan mengunci lagi', async () => {
    const { mesin, hujan } = siapkan();
    await mesin.buka();
    mesin.sinkron(new Set([2]));
    mesin.matikan();
    expect(hujan.diputar).toBe(false);
    mesin.sinkron(new Set([9]));
    mesin.sinkron(new Set([3]));
    expect(hujan.diputar).toBe(false);
  });

  it('memberi tahu cue saat trek mulai', async () => {
    const { mesin } = siapkan();
    const cue = vi.fn();
    mesin.onCue(cue);
    await mesin.buka();
    mesin.sinkron(new Set([2]));
    expect(cue).toHaveBeenCalledWith('Hujan');
  });
});
