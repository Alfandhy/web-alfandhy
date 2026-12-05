# Social Media Kit — ALFANDHY C×

Siap pakai untuk Instagram dan media sosial lain. Folder ini terpisah dari `brand-identity/` (kit presentasi Behance), tapi bentuk logonya diambil dari sumber yang sama: `brand-identity/src/mark.mjs`.

## Foto profil — `avatar/`

Persegi dengan latar penuh. Logo mengisi 66% kanvas, jadi tetap aman saat dipotong jadi lingkaran.

| Varian | Kapan dipakai |
|---|---|
| `avatar-dark-*` | **Utama.** C putih + × lime di latar Midnight |
| `avatar-lime-*` | Versi mencolok, logo gelap di latar lime |
| `avatar-light-*` | Untuk platform atau tema terang |
| `avatar-graphite-*` | Mono, putih di latar Graphite |

| Platform | File yang dipakai |
|---|---|
| Instagram, Threads, Facebook, TikTok | `avatar-dark-1080.png` |
| YouTube | `avatar-dark-800.png` |
| LinkedIn, X/Twitter, Behance, WhatsApp, Discord | `avatar-dark-400.png` (atau 1080, akan diperkecil otomatis) |

Pakai varian yang sama di semua platform supaya profil kamu mudah dikenali.

## Cover highlight Instagram — `instagram-highlights/`

Ukuran 1080 × 1920 PNG. Isinya × lime dan label yang mengikuti menu website: Works, Tech & AI, Projects, Products, About, Contact.

Cara pasang:
1. Buka profil → tahan highlight → **Edit Highlight** → **Edit Cover**.
2. Pilih gambar dari galeri.
3. Geser sampai × dan teks berada di tengah lingkaran.

## Logo PNG transparan — `logo-png/`

| File | Kegunaan |
|---|---|
| `cx-mark-color-on-dark-2048.png` | Watermark atau stiker di foto/video gelap |
| `cx-mark-color-on-light-2048.png` | Di atas latar terang (C gelap + × lime) |
| `cx-mark-white-2048.png` / `cx-mark-black-2048.png` | Watermark satu warna |
| `alfandhy-lockup-white.png` / `alfandhy-lockup-black.png` | Logo + nama untuk thumbnail, intro video, atau slide |

Kalau butuh file vektor yang bisa diedit, ambil dari `brand-identity/svg/`.

## Membuat ulang

```
node social-media-kit/src/build.mjs
```

Cover highlight dan lockup butuh koneksi internet, karena font Space Grotesk diambil dari Google Fonts. File perantara ada di `build/` dan tidak masuk git.

## Frame foto profil C× — `profile-frames/`

PNG transparan 1080 × 1080. Bagian tengahnya bening, jadi foto kamu terlihat dari bawah frame. Semua elemen ada di dalam lingkaran, sehingga tidak terpotong saat platform membuat avatar bulat.

| File | Gaya |
|---|---|
| `frame-a-ring.png` | Cincin C putih mengelilingi foto, × lime di bukaan kanan. Paling "logo". |
| `frame-b-signal-band.png` | Pita Midnight penuh dengan teks "ALFANDHY × CREATIVE ENTHUSIAST × TECH CREATIVE × THINK. DESIGN. INNOVATE." |
| `frame-c-lime-arc.png` | Lengkung lime "CREATIVE × TECH" di kiri bawah + badge C× di kanan bawah. Paling ringan. |

`preview.jpg` menunjukkan ketiganya dengan foto dari website.

**Cara pakai (Canva / Photoshop / Photopea):** buat kanvas 1080 × 1080. Taruh foto kamu di layer bawah, lalu frame PNG di layer atas. Atur posisi wajah di tengah, ekspor sebagai PNG atau JPG, kemudian upload sebagai foto profil.

**Otomatis:** jalankan perintah di bawah. Hasilnya `profile-frames/<nama-foto>-a-ring.png` dan seterusnya, foto langsung dipotong persegi dengan wajah di tengah.

```
node social-media-kit/src/frames.mjs path/ke/foto.jpg
```

File `.svg` di folder yang sama bisa diedit warnanya di Illustrator/Affinity. Teksnya masih berupa teks, jadi pasang font IBM Plex Mono dan Space Grotesk dulu.
