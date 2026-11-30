import { FEATURE } from './photos';
import { SITE, waLink } from './site';

/**
 * Collections from the studio's WhatsApp catalogue (wa.me/c/918248638762).
 * Prices live in the catalogue itself, so they never go out of date here.
 * Items without a photo yet show an illustrated tile — add `image` when available.
 */
export interface CatalogueItem {
  id: string;
  title: string;
  note: string;
  image?: string;
  /** pastel tile colours used when there is no photo */
  art: { from: string; to: string; emoji: string };
}

export const CATALOGUE: CatalogueItem[] = [
  { id: 'newborn', title: 'Newborn', note: 'Sleepy, curled-up first days', image: FEATURE.byId('sleeping'), art: { from: '#F6EFE3', to: '#EBDDC4', emoji: '👶' } },
  { id: '100-days', title: '3 Months / 100 Days', note: 'Milestone smiles & florals', image: FEATURE.byId('floral-basket'), art: { from: '#EBDDC4', to: '#EFE8DC', emoji: '🌸' } },
  { id: 'sitter', title: '6 Months / Sitter', note: 'Themed sets for little sitters', image: FEATURE.byId('woodland'), art: { from: '#F6EFE3', to: '#EFE8DC', emoji: '🐰' } },
  { id: 'cakesmash', title: 'Cake Smash', note: 'First birthday, big mess', art: { from: '#F6EFE3', to: '#E2D8C7', emoji: '🎂' } },
  { id: 'bean-bag', title: 'Bean Bag Pictures', note: 'Classic newborn bean bag poses', art: { from: '#D9CDBB', to: '#EBDDC4', emoji: '🧸' } },
  { id: 'bathtub', title: 'Bathtub', note: 'Milk & flower bath sets', art: { from: '#EBDDC4', to: '#D9CDBB', emoji: '🛁' } },
  { id: 'portraits', title: 'Portraits', note: 'Timeless family portraits', image: FEATURE.byId('family-smile'), art: { from: '#DCC59E', to: '#DCC59E', emoji: '🖼️' } },
  { id: 'lifestyle', title: 'Lifestyle', note: 'Natural, candid & joyful', image: FEATURE.byId('family-laugh'), art: { from: '#F6EFE3', to: '#F6EFE3', emoji: '🌿' } },
  { id: 'props', title: 'Props', note: 'Props & outfits available', image: FEATURE.byId('yellow-florals'), art: { from: '#F6EFE3', to: '#E2D8C7', emoji: '🎀' } },
];

export const catalogueEnquiry = (title: string) =>
  waLink(`Hi Chandini! 🌸 I saw the "${title}" collection on your website. Could you share the package details and prices?`);

export const CATALOGUE_URL = SITE.catalogueUrl;
