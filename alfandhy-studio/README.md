# Alfandhy Studio — S× brand identity

Sub-brand toko aset desain di bawah ALFANDHY C×. Logo S× dibangun dari geometri cincin C×: stroke 8u, potongan 45°, grid 64 unit. Tanda × berada di "mulut" huruf S, sama seperti di logo induk.

## Isi folder

| Folder | Isi |
|---|---|
| `boards/` | 6 papan presentasi (2800×2100 JPG): Cover, Concept, Construction, Logo system, Colour & type, In the shop. Siap untuk Behance. |
| `svg/` | Master yang bisa diedit: 4 varian mark, lockup horizontal dan stacked, serta **template thumbnail produk** (teks bisa diedit). |
| `assets/` | Siap upload: foto profil toko (lime/dark/paper, 1080), banner Etsy 3360×840, cover 1280×720, PNG transparan mark dan lockup (watermark), preview template thumbnail. |
| `src/` | `marks.mjs` = sumber geometri logo · `studio.mjs` = pembuat semua file. |

## Pemakaian

- **Foto profil Etsy / Gumroad / sosmed toko:** `assets/avatar-lime-1080.png` (utama).
- **Banner Etsy:** `assets/etsy-banner-3360x840.jpg`. Teks diletakkan di tengah supaya aman saat dipotong di HP.
- **Cover Gumroad / Creative Market / Payhip:** `assets/cover-1280x720.png`.
- **Watermark preview:** `assets/lockup-white.png` atau `lockup-ink.png`, dengan opacity 20–40%.
- **Thumbnail produk:** buka `svg/product-thumbnail-template.svg` di Illustrator/Affinity. Ganti judul, subtitle dan badge format, lalu taruh gambar produk di kotak `#artwork`. Ukurannya 3000×2250 (4:3).

## Aturan singkat

- Lime adalah warna "rumah" studio. Di atas lime, mark selalu Midnight.
- × berwarna lime hanya di latar gelap.
- Ruang kosong di sekitar logo minimal ¼ tinggi mark. Ukuran minimum mark 16 px di layar atau 6 mm cetak.
- Font: Sora (judul produk), Space Grotesk (wordmark), Inter (deskripsi), IBM Plex Mono (format/label). Pasang font ini sebelum membuka SVG yang berisi teks.

## Membuat ulang

```
node alfandhy-studio/src/studio.mjs
```

Butuh koneksi internet untuk Google Fonts. File perantara ada di `build/` dan tidak masuk git.
