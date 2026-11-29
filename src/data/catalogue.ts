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
  { id: 'newborn', title: 'Newborn', note: 'Sleepy, curled-up first days', image: FEATURE.byId('sleeping'), art: { from: '#FCEBE7', to: '#F1BDB2', emoji: '👶' } },
  { id: '100-days', title: '3 Months / 100 Days', note: 'Milestone smiles & florals', image: FEATURE.byId('floral-basket'), art: { from: '#FFF6DB', to: '#F6D987', emoji: '🌸' } },
  { id: 'sitter', title: '6 Months / Sitter', note: 'Themed sets for little sitters', image: FEATURE.byId('woodland'), art: { from: '#EEF3EA', to: '#BFD2B5', emoji: '🐰' } },
  { id: 'cakesmash', title: 'Cake Smash', note: 'First birthday, big mess', art: { from: '#FCEBE7', to: '#E89E92', emoji: '🎂' } },
  { id: 'bean-bag', title: 'Bean Bag Pictures', note: 'Classic newborn bean bag poses', art: { from: '#EAF2F8', to: '#B2CFE3', emoji: '🧸' } },
  { id: 'bathtub', title: 'Bathtub', note: 'Milk & flower bath sets', art: { from: '#FFF6DB', to: '#FCEBB4', emoji: '🛁' } },
  { id: 'portraits', title: 'Portraits', note: 'Timeless family portraits', image: FEATURE.byId('family-smile'), art: { from: '#F5E2CF', to: '#B7A39B', emoji: '🖼️' } },
  { id: 'lifestyle', title: 'Lifestyle', note: 'Natural, candid & joyful', image: FEATURE.byId('family-laugh'), art: { from: '#EEF3EA', to: '#98B48B', emoji: '🌿' } },
  { id: 'props', title: 'Props', note: 'Props & outfits available', image: FEATURE.byId('yellow-florals'), art: { from: '#FCEBE7', to: '#F8D9D2', emoji: '🎀' } },
];

export const catalogueEnquiry = (title: string) =>
  waLink(`Hi Chandini! 🌸 I saw the "${title}" collection on your website. Could you share the package details and prices?`);

export const CATALOGUE_URL = SITE.catalogueUrl;
