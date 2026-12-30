export type CategoryId =
  | 'living-room'
  | 'bedroom'
  | 'dining-room'
  | 'storage'
  | 'office'
  | 'decor';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
  featuredLabel: string;
}

export interface ProductFinish {
  name: string;
  hex: string;
  filter?: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  description: string;
  fullDescription: string;
  price: number | null; // null displays "Price on Request"
  priceNote?: string;
  image: string;
  /** Genuine multi-angle 360° images when captured from multiple angles */
  angles?: string[];
  material: string;
  dimensions: string;
  warranty: string;
  deliveryTime: string;
  badge?: string;
  finishes: ProductFinish[];
  highlights: string[];
  featured?: boolean;
}
