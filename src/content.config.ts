import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Skema `work` mengikuti PLAN 4.3, ditambah beberapa field opsional untuk tampilan.
// Slug = nama file (mis. sandeq-rush.md → /work/sandeq-rush).
const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Creative Works: graphic-design · vector-illustration · digital-art · branding-typography · creative-assets
      // Projects: game · motion · education · creative-tech
      category: z.enum([
        'graphic-design',
        'vector-illustration',
        'digital-art',
        'branding-typography',
        'creative-assets',
        'game',
        'motion',
        'education',
        'creative-tech',
      ]),
      // 'work' → /works, 'project' → /projects
      kind: z.enum(['work', 'project']).default('work'),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]), // tautan tambahan (toko, dll.)
      cover: image().optional(), // kosongkan sampai gambar asli tersedia
      coverUrl: z.string().url().optional(), // sampul remote (mis. Behance CDN), diunduh & dioptimasi saat build
      coverAlt: z.string().default(''),
      date: z.coerce.date(),
      tools: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      summary: z.string(),
      summaryEn: z.string().optional(), // ringkasan untuk /en/ (bila kosong pakai summary)
      // --- tambahan tampilan ---
      tags: z.array(z.string()).default([]), // label kecil di WorkRow
      order: z.number().default(99), // urutan di beranda (kecil = atas)
      href: z.string().optional(), // tautan khusus, mis. Sandeq Rush → /game/sandeq-rush
      placeholder: z.enum(['sea', 'ink', 'paper']).default('paper'), // warna blok sementara bila belum ada cover
      placeholderLabel: z.string().default('[Gambar karya]'),
    }),
});

// Ebook gratis — /ebook dan /ebook/[slug]. Slug = nama file .md.
// Sampul & poster disimpan lokal (CSP hanya mengizinkan gambar 'self'); PDF tetap di Google Drive.
const ebook = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ebook' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      cover: image(), // sampul tegak (±2:3) untuk rak
      poster: image().optional(), // gambar promo — halaman detail & pratinjau tautan (OG)
      coverAlt: z.string().default(''),
      summary: z.string(), // 1–2 kalimat untuk kartu & meta description
      category: z.string(), // dipakai sebagai filter di rak
      audience: z.string().optional(), // mis. "SMK Kelas X–XII"
      pages: z.number(),
      fileSize: z.string(), // mis. "43 MB"
      language: z.string().default('Indonesia'),
      author: z.string().default('Alfandhy, S.T.'),
      date: z.coerce.date(),
      // Link unduh langsung. Untuk Google Drive pakai format:
      // https://drive.usercontent.google.com/download?id=ID_FILE&export=download
      downloadUrl: z.string().url(),
      stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(99), // urutan di rak (kecil = depan)
    }),
});

export const collections = { work, ebook };
