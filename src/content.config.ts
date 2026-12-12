import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TREK = ['hujan', 'kelas-ramai', 'ketuk-hp', 'tawa-mengejek'] as const;

const chapters = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/chapters' }),
  schema: ({ image }) =>
    z.object({
      nomor: z.number().int().min(1).max(5),
      judul: z.string().min(1),
      status: z.enum(['terbit', 'segera']),
      thumbnail: image(),
      /** Teks kartu "Dengar hujannya juga?"; kosong = chapter tanpa suara. */
      kartuSuara: z.string().optional(),
      panel: z.array(
        z.object({
          nomor: z.number().int().min(1), // nomor asli dari kreator (Ch.5 melompati 5)
          gambar: image(),
          alt: z.string().min(10),
          teksSuara: z.string().optional(),
          animasi: z.enum(['hujan']).optional(),
        }),
      ),
      // Semua suara: loop selama rentang panel terlihat, diputar ulang dari awal saat kembali.
      suara: z
        .array(
          z.object({
            trek: z.enum(TREK),
            dari: z.number().int(),
            sampai: z.number().int(),
            gain: z.number().min(0).max(1),
            cue: z.string(),
          }),
        )
        .default([]),
    }),
});

export const collections = { chapters };
