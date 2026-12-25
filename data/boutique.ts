/**
 * Designer Villa: every business detail and outfit lives in this file.
 *
 * TO UPDATE THE SHOP
 *  - Photos go in assets; import them below and use them as `src`.
 *  - `price: null` shows "Ask price".
 *  - `sample: true` marks placeholder outfits (generated photo, made-up price).
 *    Replace them with real stock and set `sample: false`; the note disappears.
 */
import type {StaticImageData} from 'next/image';
import crimson from '@/assets/saree_crimson_silk.webp';
import navySaree from '@/assets/hero_royal_saree.webp';
import emerald from '@/assets/suit_emerald_anarkali.webp';
import ivory from '@/assets/suit_ivory_sharara.webp';
import velvet from '@/assets/gown_midnight_velvet.webp';
import champagne from '@/assets/indowestern_champagne_set.webp';
import peach from '@/assets/shop_peach_sharara.webp';
import navySuit from '@/assets/shop_navy_suit.webp';
import lilac from '@/assets/shop_lilac_gown.webp';
import teal from '@/assets/shop_teal_gown.webp';
import olive from '@/assets/shop_olive_cape.webp';
import red from '@/assets/shop_red_jacket.webp';
import windowPhoto from '@/assets/shop_window.webp';

export type OutfitCategory = 'Sarees' | 'Suits' | 'Gowns' | 'Indo-Western';
export type Tone = 'Red' | 'Pink' | 'Purple' | 'Blue' | 'Green' | 'Gold' | 'Ivory';

export interface OutfitItem {
  id: string;
  sku: string;
  title: string;
  category: OutfitCategory;
  /** Price in rupees, or null for "Ask price" */
  price: number | null;
  fabric: string | null;
  color: string;
  /** Colour group used by the "Shop by colour" row */
  tone: Tone;
  occasion: string | null;
  /** Leave empty when sizes should be asked in the shop */
  sizes: string[];
  description: string;
  src: StaticImageData;
  alt: string;
  sample: boolean;
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export const BOUTIQUE = {
  brandName: 'Designer Villa',
  fullName: 'Designer Villa – Collection & Boutique',
  monogram: 'DV',
  address:
    'Tilak Nagar Makan Complex, Mall Rd, opposite Shree and Cantabil, Old Market, Central Market, Tilak Nagar, New Delhi, Delhi 110018',
  locality: 'Tilak Nagar, New Delhi',
  phoneDisplay: '096676 69314',
  phoneHref: 'tel:+919667669314',
  whatsappNumber: '919667669314',
  /** e.g. '11 am to 9 pm, closed Monday'. Hidden while null. */
  timings: null as string | null,
  /** e.g. 'https://instagram.com/yourpage'. Hidden while null. */
  instagramUrl: null as string | null,
  /** A Google Maps search. Replace it with the shop's own Maps link. */
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Designer Villa Collection and Boutique, Tilak Nagar, New Delhi'
  )}`,
};

/** The four tall photos in the desktop hero. */
export const HERO_PANELS = [
  {label: 'Sarees', href: '/shop/sarees', src: crimson, alt: 'Ruby silk saree with gold border', focus: '46% 0%'},
  {label: 'Suits', href: '/shop/suits', src: emerald, alt: 'Emerald Anarkali suit', focus: '52% 0%'},
  {label: 'Gowns', href: '/shop/gowns', src: velvet, alt: 'Navy velvet evening gown', focus: '55% 0%'},
  {label: 'Indo-Western', href: '/shop/indo-western', src: champagne, alt: 'Champagne cape set', focus: '54% 0%'},
];

export const CATEGORIES: Array<{name: OutfitCategory; slug: string; src: StaticImageData}> = [
  {name: 'Sarees', slug: 'sarees', src: navySaree},
  {name: 'Suits', slug: 'suits', src: emerald},
  {name: 'Gowns', slug: 'gowns', src: lilac},
  {name: 'Indo-Western', slug: 'indo-western', src: red},
];

export const TONES: Array<{name: Tone; hex: string}> = [
  {name: 'Red', hex: '#a3142f'},
  {name: 'Pink', hex: '#eaa694'},
  {name: 'Purple', hex: '#9b8fae'},
  {name: 'Blue', hex: '#1f3a6b'},
  {name: 'Green', hex: '#0f6b4a'},
  {name: 'Gold', hex: '#cdb185'},
  {name: 'Ivory', hex: '#efe8da'},
];

export const BANNERS = [
  {title: 'Sarees and suits, chosen for your occasion', cta: 'See sarees', href: '/shop/sarees', src: crimson, bg: '#7d1026'},
  {title: 'Anarkalis and shararas for every function', cta: 'See suits', href: '/shop/suits', src: emerald, bg: '#0c4a36'},
  {title: 'Gowns for receptions and evenings', cta: 'See gowns', href: '/shop/gowns', src: velvet, bg: '#1b2140'},
];

/** Photo of the shop front. x and y are the dot positions in percent. */
export const WINDOW_PHOTO = {
  src: windowPhoto,
  alt: 'Six outfits on mannequins under the Designer Villa signboard',
  spots: [
    {id: 'shop-peach-sharara', x: 12.5, y: 57},
    {id: 'shop-olive-skirt-set', x: 28.5, y: 56},
    {id: 'shop-navy-suit', x: 42.6, y: 57},
    {id: 'shop-lilac-gown', x: 59, y: 60},
    {id: 'shop-red-jacket-set', x: 71.5, y: 57},
    {id: 'shop-teal-gown', x: 85.5, y: 64},
  ],
};

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

/** Fields shared by outfits photographed in the shop: price and size are asked. */
const inShop = {price: null, fabric: null, occasion: null, sizes: [], sample: false};

export const OUTFITS: OutfitItem[] = [
  {
    id: 'saree-crimson-kanjeevaram',
    sku: 'DV-SR-102',
    title: 'Ruby Kanjeevaram Silk Saree',
    category: 'Sarees',
    price: 22900,
    fabric: 'Handwoven silk',
    color: 'Ruby and muted gold',
    tone: 'Red',
    occasion: 'Bridal and festive',
    sizes: ['Free size'],
    description: 'Deep ruby Kanjeevaram drape with fine gold woven borders and a matching unstitched blouse piece.',
    src: crimson,
    alt: 'Ruby red silk saree with gold woven border',
    sample: true,
  },
  {
    ...inShop,
    id: 'shop-peach-sharara',
    sku: 'DV-W-01',
    title: 'Peach Peplum Sharara Set',
    category: 'Suits',
    color: 'Peach',
    tone: 'Pink',
    description: 'Embroidered peplum top with a matching neck band and soft, wide sharara trousers.',
    src: peach,
    alt: 'Peach embroidered peplum top with wide sharara trousers, on a mannequin',
  },
  {
    id: 'saree-royal-navy',
    sku: 'DV-SR-101',
    title: 'Royal Navy Banarasi Saree',
    category: 'Sarees',
    price: 18500,
    fabric: 'Pure katan silk',
    color: 'Midnight navy and gold',
    tone: 'Blue',
    occasion: 'Wedding and reception',
    sizes: ['Free size'],
    description: 'Midnight navy Banarasi silk with antique gold zari borders and a patterned pallu.',
    src: navySaree,
    alt: 'Navy Banarasi silk saree with wide gold border',
    sample: true,
  },
  {
    ...inShop,
    id: 'shop-lilac-gown',
    sku: 'DV-W-04',
    title: 'Lilac Embellished Gown',
    category: 'Gowns',
    color: 'Lilac and silver',
    tone: 'Purple',
    description: 'Full-length flared gown in lilac with silver detailing, cold-shoulder sleeves and a net dupatta.',
    src: lilac,
    alt: 'Lilac gown with silver embellishment and net dupatta, on a mannequin',
  },
  {
    id: 'suit-emerald-anarkali',
    sku: 'DV-ST-201',
    title: 'Emerald Zardozi Anarkali Suit',
    category: 'Suits',
    price: 16800,
    fabric: 'Raw silk and organza',
    color: 'Emerald and gold',
    tone: 'Green',
    occasion: 'Mehendi and festive',
    sizes: ALL_SIZES,
    description: 'Floor-length emerald Anarkali with gold zardozi on the yoke and hem, tailored trousers and an organza dupatta.',
    src: emerald,
    alt: 'Emerald Anarkali suit with gold embroidery and sheer dupatta',
    sample: true,
  },
  {
    ...inShop,
    id: 'shop-red-jacket-set',
    sku: 'DV-W-05',
    title: 'Red Embroidered Jacket Set',
    category: 'Indo-Western',
    color: 'Red and ivory',
    tone: 'Red',
    description: 'Red jacket with ivory embroidery and a front slit, worn over a flowing red skirt with a matching dupatta.',
    src: red,
    alt: 'Red and ivory embroidered jacket over a red skirt, on a mannequin',
  },
  {
    id: 'suit-ivory-sharara',
    sku: 'DV-ST-202',
    title: 'Ivory Pearl Sharara Suit',
    category: 'Suits',
    price: 14500,
    fabric: 'Chanderi silk and net',
    color: 'Ivory and champagne',
    tone: 'Ivory',
    occasion: 'Day functions and puja',
    sizes: ALL_SIZES,
    description: 'Soft ivory kurta with champagne threadwork, flared sharara and a finely bordered sheer dupatta.',
    src: ivory,
    alt: 'Ivory embroidered sharara suit with sheer dupatta',
    sample: true,
  },
  {
    ...inShop,
    id: 'shop-teal-gown',
    sku: 'DV-W-06',
    title: 'Teal Ruffle Mermaid Gown',
    category: 'Gowns',
    color: 'Teal',
    tone: 'Blue',
    description: 'Embellished bodice and fitted skirt that opens into a net flare, with a ruffled shoulder drape.',
    src: teal,
    alt: 'Teal embellished mermaid gown with ruffled drape, on a mannequin',
  },
  {
    ...inShop,
    id: 'shop-navy-suit',
    sku: 'DV-W-03',
    title: 'Navy Chevron Sharara Suit',
    category: 'Suits',
    color: 'Navy and gold',
    tone: 'Blue',
    description: 'Sleeveless navy kurta with gold chevron embroidery, pleated sharara and a bordered dupatta.',
    src: navySuit,
    alt: 'Navy sleeveless kurta with gold chevron embroidery, on a mannequin',
  },
  {
    id: 'indo-western-champagne-cape',
    sku: 'DV-IW-401',
    title: 'Champagne Cape Indo-Western Set',
    category: 'Indo-Western',
    price: 19200,
    fabric: 'Satin silk and georgette',
    color: 'Champagne and blush',
    tone: 'Gold',
    occasion: 'Sangeet and cocktail',
    sizes: ALL_SIZES,
    description: 'Pre-draped champagne skirt with a blush bustier and an embroidered cape jacket.',
    src: champagne,
    alt: 'Champagne draped skirt set with embroidered cape jacket',
    sample: true,
  },
  {
    ...inShop,
    id: 'shop-olive-skirt-set',
    sku: 'DV-W-02',
    title: 'Olive One-Sleeve Skirt Set',
    category: 'Indo-Western',
    color: 'Olive and gold',
    tone: 'Green',
    description: 'Densely embroidered one-sleeve crop top with a matching waistband and a plain olive skirt.',
    src: olive,
    alt: 'Embroidered one-sleeve crop top with olive skirt, on a mannequin',
  },
  {
    id: 'gown-midnight-velvet',
    sku: 'DV-GW-301',
    title: 'Midnight Velvet Evening Gown',
    category: 'Gowns',
    price: 24500,
    fabric: 'Micro velvet and silk',
    color: 'Midnight navy and gold',
    tone: 'Blue',
    occasion: 'Cocktail and reception',
    sizes: ALL_SIZES,
    description: 'Structured navy velvet gown with gold embroidery along the bodice and front panel.',
    src: velvet,
    alt: 'Navy velvet evening gown with gold embroidery',
    sample: true,
  },
];

export const toneSlug = (tone: Tone) => tone.toLowerCase();

export const NO_SIZE = 'Size to confirm';

export function findOutfit(id: string): OutfitItem | undefined {
  return OUTFITS.find((item) => item.id === id);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function priceLabel(item: OutfitItem): string {
  return item.price === null ? 'Ask price' : formatINR(item.price);
}

function whatsApp(message: string): string {
  return `https://wa.me/${BOUTIQUE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrl(subject = 'your collection'): string {
  return whatsApp(`Hello Designer Villa, I would like to know more about ${subject}.`);
}

/** Turns the bag into a ready-to-send WhatsApp message. */
export function buildOrderUrl(cart: CartItem[]): string {
  const lines = cart.flatMap((entry, i) => {
    const item = findOutfit(entry.productId);
    return item ? [`${i + 1}. ${item.title} (${item.sku}), ${entry.size}, qty ${entry.quantity}`] : [];
  });
  return whatsApp(
    `Hello Designer Villa, I would like to order:\n${lines.join('\n')}\nPlease confirm price and availability.`
  );
}
