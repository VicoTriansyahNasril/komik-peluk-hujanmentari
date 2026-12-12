import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import type { Gambar } from '@/components/islands/DaftarChapter';

/** Siapkan gambar kecil (WebP, 1x/2x) sebagai data polos untuk island. */
export async function siapkanThumb(src: ImageMetadata, lebar = 120): Promise<Gambar> {
  const hasil = await getImage({ src, width: lebar, densities: [1, 2], format: 'webp' });
  return {
    src: hasil.src,
    srcset: hasil.srcSet.attribute,
    width: Number(hasil.attributes['width']),
    height: Number(hasil.attributes['height']),
  };
}
