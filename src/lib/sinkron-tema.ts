import { statusSuara, teksSuara, tema } from '@/stores/pengaturan';
import { ikutiTemaSistem, terapkanTema } from './tema';

let sudahDipasang = false;

/** Sambungkan store ke atribut <html>. Aman dipanggil dari beberapa island. */
export function pasangSinkronTema(): void {
  if (sudahDipasang) return;
  sudahDipasang = true;
  tema.subscribe(terapkanTema);
  ikutiTemaSistem(() => tema.get());
  teksSuara.subscribe((nyala) => {
    document.documentElement.dataset['teksSuara'] = nyala ? 'on' : 'off';
  });
  statusSuara.subscribe((status) => {
    document.documentElement.dataset['suara'] = status;
  });
}
