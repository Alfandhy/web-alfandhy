// Category labels and the digital-product catalog (bilingual).
import { ADOBE_STOCK, SHOP_LINKS } from './site';
import type { Lang } from './i18n';

type L = Record<Lang, string>;

export const WORK_CATEGORIES: { id: string; label: string; desc: L }[] = [
  { id: 'graphic-design', label: 'Graphic Design', desc: { id: 'Poster, apparel, dan komunikasi visual.', en: 'Posters, apparel, and visual communication.' } },
  { id: 'vector-illustration', label: 'Vector Illustration', desc: { id: 'Ilustrasi vektor yang bisa diskalakan.', en: 'Scalable vector illustration.' } },
  { id: 'digital-art', label: 'Digital Art', desc: { id: 'Eksplorasi visual dan seni digital.', en: 'Visual explorations and digital art.' } },
  { id: 'branding-typography', label: 'Branding & Typography', desc: { id: 'Identitas, logo, dan tipografi.', en: 'Identity, logos, and type.' } },
  { id: 'creative-assets', label: 'Creative Assets', desc: { id: 'Pola, aset, dan sumber daya grafis.', en: 'Patterns, assets, and graphic resources.' } },
];

export const PROJECT_CATEGORIES: Record<string, string> = {
  game: 'Game Development',
  motion: 'Motion Graphics',
  education: 'Education',
  'creative-tech': 'Creative Technology',
};

export const categoryLabel = (id: string) =>
  WORK_CATEGORIES.find((c) => c.id === id)?.label ?? PROJECT_CATEGORIES[id] ?? id;

// ---------------------------------------------------------------------------
// DIGITAL PRODUCTS
// Marketplace-ready structure: each category points to the store where it is
// available today. When products are sold on this site later, add items to
// `PRODUCTS` (type `Product`) and render them on /products without changing
// the page layout.
// status 'live' = a store link exists today; 'planned' = not offered yet.
// ---------------------------------------------------------------------------
const etsy = SHOP_LINKS.find((s) => s.id === 'etsy')!;
const gumroad = SHOP_LINKS.find((s) => s.id === 'gumroad')!;

export interface ProductCategory {
  id: string;
  label: string;
  format: string;
  desc: L;
  status: 'live' | 'planned';
  store?: { label: string; href: string };
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'vector-eps',
    label: 'Vector EPS',
    format: 'EPS · AI · SVG',
    desc: { id: 'Ilustrasi dan ikon vektor yang bisa diedit penuh.', en: 'Fully editable vector illustrations and icons.' },
    status: 'planned',
  },
  {
    id: 'stock-illustrations',
    label: 'Stock Illustrations',
    format: 'JPG · PNG',
    desc: { id: 'Ilustrasi dan aset visual untuk lisensi stok.', en: 'Illustrations and visual assets for stock licensing.' },
    status: 'live',
    store: { label: 'Adobe Stock', href: ADOBE_STOCK },
  },
  {
    id: 'design-templates',
    label: 'Design Templates',
    format: 'Digital download',
    desc: { id: 'Template dan printable siap pakai.', en: 'Ready-to-use templates and printables.' },
    status: 'live',
    store: { label: etsy.label, href: etsy.href },
  },
  {
    id: 'graphic-resources',
    label: 'Graphic Resources',
    format: 'PNG',
    desc: { id: 'Aset PNG dan sumber daya grafis.', en: 'PNG assets and graphic resources.' },
    status: 'live',
    store: { label: gumroad.label, href: gumroad.href },
  },
  {
    id: 'motion-assets',
    label: 'Motion Assets',
    format: 'MP4 · MOV',
    desc: { id: 'Motion loop dan latar animasi.', en: 'Motion loops and animated backgrounds.' },
    status: 'live',
    store: { label: 'Adobe Stock', href: ADOBE_STOCK },
  },
  {
    id: 'digital-downloads',
    label: 'Digital Downloads',
    format: 'PDF',
    desc: { id: 'Ebook dan media ajar gratis.', en: 'Free ebooks and learning materials.' },
    status: 'live',
    store: { label: 'Ebook', href: '/ebook/' },
  },
];

/** Placeholder type for future on-site products (not used yet). */
export interface Product {
  id: string;
  title: string;
  category: ProductCategory['id'];
  price?: string;
  url: string;
  image?: string;
}
export const PRODUCTS: Product[] = [];
