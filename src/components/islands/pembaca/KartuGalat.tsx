import { Ikon } from '../Ikon';

export function KartuGalat({ onCobaLagi }: { onCobaLagi: () => void }) {
  return (
    <div class="fixed inset-x-4 top-1/2 z-40 mx-auto max-w-[400px] -translate-y-1/2">
      <div
        role="alert"
        class="flex flex-col items-center gap-3 rounded-[20px] border border-line bg-surface p-6 text-center"
      >
        <Ikon nama="wifiPutus" ukuran={26} class="text-accent" />
        <p class="text-[18px] font-semibold tracking-[-0.02em]">Sinyalnya ikut kehujanan</p>
        <p class="text-[14px] text-fg-muted">
          Panel belum bisa dimuat karena koneksi terputus. Panel yang sudah tampil tetap bisa
          dibaca.
        </p>
        <button
          type="button"
          onClick={onCobaLagi}
          class="mt-1 h-11 rounded-full bg-btn px-6 font-semibold text-btn-fg"
        >
          Coba lagi
        </button>
        <a href="/#ch-h" class="py-2 text-[13px] text-fg-muted underline underline-offset-4">
          Kembali ke daftar chapter
        </a>
      </div>
    </div>
  );
}
