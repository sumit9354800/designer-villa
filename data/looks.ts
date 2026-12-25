/**
 * Hero looks, occasions and feature panels for the home page.
 * Outfits, prices and shop details stay in boutique.ts.
 */
import type {StaticImageData} from 'next/image';
import cutChampagne from '@/assets/cut_indowestern_champagne_set.webp';
import cutCrimson from '@/assets/cut_saree_crimson_silk.webp';
import cutEmerald from '@/assets/cut_suit_emerald_anarkali.webp';
import cutIvory from '@/assets/cut_suit_ivory_sharara.webp';
import cutNavy from '@/assets/cut_hero_royal_saree.webp';
import cutVelvet from '@/assets/cut_gown_midnight_velvet.webp';

/** Silk colours, dark enough for ivory text. */
export const SILK = {
  teal: '#0b4a50',
  wine: '#6b1036',
  bronze: '#6e440d',
  ruby: '#7f1029',
};

export interface Look {
  /** The big word behind the model */
  word: string;
  href: string;
  outfitId: string;
  cut: StaticImageData;
  silk: string;
  /** Model height as a share of the hero, and how far down it sits */
  scale: number;
  /** Where the face sits across the cut-out, 0 to 1, so she can be centred on it */
  face: number;
}

export const LOOKS: Look[] = [
  {word: 'Sarees', href: '/shop/sarees', outfitId: 'saree-crimson-kanjeevaram', cut: cutCrimson, silk: SILK.teal, scale: 1.16, face: 0.27},
  {word: 'Suits', href: '/shop/suits', outfitId: 'suit-emerald-anarkali', cut: cutEmerald, silk: SILK.wine, scale: 1.1, face: 0.4},
  {word: 'Gowns', href: '/shop/gowns', outfitId: 'gown-midnight-velvet', cut: cutVelvet, silk: SILK.bronze, scale: 1.12, face: 0.37},
  {word: 'Indo-Western', href: '/shop/indo-western', outfitId: 'indo-western-champagne-cape', cut: cutChampagne, silk: SILK.ruby, scale: 1.12, face: 0.43},
];

export const FEATURES = {
  sarees: {title: 'Banarasi and Kanjeevaram silks', cta: 'See sarees', href: '/shop/sarees', cut: cutNavy, silk: SILK.ruby},
  evening: {title: 'Gowns and capes for the evening', cta: 'See gowns', href: '/shop/gowns', cut: cutChampagne, silk: SILK.teal},
};

export const OCCASIONS = [
  {name: 'Wedding', outfitId: 'saree-crimson-kanjeevaram'},
  {name: 'Reception', outfitId: 'saree-royal-navy'},
  {name: 'Mehendi', outfitId: 'suit-emerald-anarkali'},
  {name: 'Sangeet', outfitId: 'indo-western-champagne-cape'},
  {name: 'Puja', outfitId: 'suit-ivory-sharara'},
  {name: 'Cocktail', outfitId: 'gown-midnight-velvet'},
];

/** Desktop banner on each shop page. */
export const SHOP_BANNERS: Record<string, {cut: StaticImageData; silk: string}> = {
  all: {cut: cutIvory, silk: SILK.wine},
  sarees: {cut: cutCrimson, silk: SILK.teal},
  suits: {cut: cutEmerald, silk: SILK.wine},
  gowns: {cut: cutVelvet, silk: SILK.bronze},
  'indo-western': {cut: cutChampagne, silk: SILK.ruby},
};
