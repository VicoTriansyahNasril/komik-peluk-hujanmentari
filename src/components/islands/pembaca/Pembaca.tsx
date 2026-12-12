import { useEffect } from 'preact/hooks';
import { pasangSinkronTema } from '@/lib/sinkron-tema';
import { terakhir } from '@/stores/pengaturan';
import { BarAtas } from './BarAtas';
import { BarBawah } from './BarBawah';
import {
  useGalatPanel,
  useGarisProgres,
  useKetukPanel,
  usePanelDanSuara,
  useTandaSelesai,
} from './efek';
import { KartuGalat } from './KartuGalat';
import type { DataPembaca } from './tipe';

/** Island pembaca: bar atas & bawah, mesin suara, observer panel, progres. Panel sendiri HTML statis. */
export function Pembaca(p: DataPembaca) {
  useEffect(() => {
    pasangSinkronTema();
    terakhir.set(String(p.nomor));
  }, [p.nomor]);

  const { cue, baruMulai } = usePanelDanSuara(p.nomor, p.nomorPanel, p.suara);
  useTandaSelesai(p.nomor, p.nomorPanel.length);
  useKetukPanel();
  const garis = useGarisProgres();
  const { galat, cobaLagi } = useGalatPanel();

  return (
    <>
      <BarAtas
        nomor={p.nomor}
        judul={p.judul}
        jumlahChapter={p.jumlahChapter}
        adaSuara={p.suara.length > 0}
        cue={cue}
        baruMulai={baruMulai}
        garisProgres={garis}
      />
      {galat && <KartuGalat onCobaLagi={cobaLagi} />}
      <BarBawah nomor={p.nomor} jumlahChapter={p.jumlahChapter} menu={p.menu} />
    </>
  );
}
