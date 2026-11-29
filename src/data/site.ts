// Data global situs.

export const SITE = {
  name: 'Alfandhy',
  fullName: 'Alfandhy, S.T.',
  url: 'https://alfandhy.my.id',
  location: 'Polewali Mandar, Sulawesi Barat',
  ogImage: '/og-default.png',
  themeColor: '#101318',
  brand: 'Creative Enthusiast × Tech Creative',
  tagline: 'Think. Design. Innovate.',
  taglineAlt: 'Where Creativity Meets Technology.',
  statement: 'Think Creatively. Build Digitally. Create Value.',
  philosophy: 'Creativity is the mindset. Technology is the tool. Innovation is the result.',
};

// NAVIGASI UTAMA — label berbahasa Inggris di kedua bahasa; `href` tanpa awalan /en.
export const NAV = [
  { label: 'Works', href: '/works/' },
  { label: 'Tech & AI', href: '/tech-ai/' },
  { label: 'Projects', href: '/projects/', match: ['/game/'] },
  { label: 'Products', href: '/products/', match: ['/ebook/', '/shop/'] },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

// TAUTAN MEDIA SOSIAL AKTIF
// Peran tiap platform (dipakai di /contact). TikTok belum ditambahkan karena URL-nya
// belum ada di proyek — tambahkan { id: 'tiktok', label: 'TikTok', href: '...' } bila sudah ada.
export const SOCIALS = [
  { id: 'behance', label: 'Behance', href: 'https://www.behance.net/alfandhydesign' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@alfandhyyy' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/alfandhyyy/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/alfandhy-243623155/' },
  { id: 'threads', label: 'Threads', href: 'https://www.threads.com/@alfandhyyy' },
] as const;

// Kanal YouTube kedua (video edukasi untuk siswa) — dari konten lama beranda.
export const YOUTUBE_EDU = 'https://www.youtube.com/channel/UCzfh3TtnMPkUMM8nbxsgZbw';

// Portofolio aset visual & motion di Adobe Stock (Alfandhy Studio).
export const ADOBE_STOCK = 'https://stock.adobe.com/id/contributor/210268087/Alva';

export const CONTACT = {
  email: 'halo@alfandhy.my.id',
};

// Satu sumber data Person untuk JSON-LD (beranda & tentang).
export const personLd = (lang: 'id' | 'en') => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE.url}/#person`,
  name: 'Alfandhy',
  honorificSuffix: 'S.T.',
  url: `${SITE.url}/`,
  image: `${SITE.url}/alfandhy-portrait.jpg`,
  email: `mailto:${CONTACT.email}`,
  jobTitle: lang === 'en' ? 'Creative Enthusiast & Tech Creative — Teacher, Designer & Game Developer' : 'Creative Enthusiast & Tech Creative — Guru, Desainer & Pengembang Game',
  description: SITE.philosophy,
  worksFor: { '@type': 'EducationalOrganization', name: 'SMK Negeri Tapango' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Polewali Mandar',
    addressRegion: lang === 'en' ? 'West Sulawesi' : 'Sulawesi Barat',
    addressCountry: 'ID',
  },
  knowsAbout: ['Artificial Intelligence', 'Creative Technology', 'Prompt Engineering', 'Desain Komunikasi Visual', 'Graphic Design', 'Motion Graphics', 'Game Development', 'Godot Engine'],
  sameAs: SOCIALS.map((s) => s.href),
});

// TAUTAN TOKO (/shop) — urutan di sini = urutan logo di halaman. `color` = warna merek.
export const SHOP_LINKS = [
  {
    id: 'etsy',
    label: 'Etsy',
    href: 'https://www.etsy.com/shop/AlfandhyStudio',
    color: '#F1641E',
    desc: 'Digital downloads, templates & printables',
  },
  {
    id: 'gumroad',
    label: 'Gumroad',
    href: 'https://pngasset.gumroad.com/',
    color: '#FF90E8',
    desc: 'PNG assets & graphic resources',
  },
] as const;
