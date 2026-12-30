import { supabase } from './supabase';
import { CategoryId, CategoryInfo, Product, ProductFinish } from '../types';
import { CATEGORIES as FALLBACK_CATEGORIES } from '../data/categories';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';

interface CategoryRow {
  id: string;
  name: string;
  short_name: string;
  tagline: string;
  description: string;
  image_url: string;
  featured_label: string;
  sort_order: number;
}

interface ProductRow {
  id: string;
  name: string;
  category_id: string;
  category_label: string;
  description: string;
  full_description: string;
  price_inr: number | string | null;
  price_note: string | null;
  image_url: string;
  angles: string[] | null;
  material: string;
  dimensions: string;
  warranty: string;
  delivery_time: string;
  badge: string | null;
  finishes: ProductFinish[] | null;
  highlights: string[] | null;
  featured: boolean;
  in_stock: boolean;
  sort_order: number;
}

export interface ShowroomCatalogueResult {
  categories: CategoryInfo[];
  products: Product[];
  source: 'supabase' | 'fallback';
}

export async function fetchShowroomCatalogue(): Promise<ShowroomCatalogueResult> {
  if (!supabase) {
    return {
      categories: FALLBACK_CATEGORIES,
      products: FALLBACK_PRODUCTS,
      source: 'fallback',
    };
  }

  try {
    const [catRes, prodRes] = await Promise.all([
      supabase
        .from('badams_categories')
        .select('id, name, short_name, tagline, description, image_url, featured_label, sort_order')
        .order('sort_order', { ascending: true }),
      supabase
        .from('badams_products')
        .select(
          'id, name, category_id, category_label, description, full_description, price_inr, price_note, image_url, angles, material, dimensions, warranty, delivery_time, badge, finishes, highlights, featured, in_stock, sort_order'
        )
        .eq('in_stock', true)
        .order('sort_order', { ascending: true }),
    ]);

    if (catRes.error || prodRes.error) {
      throw catRes.error ?? prodRes.error;
    }

    const catRows = (catRes.data ?? []) as CategoryRow[];
    const prodRows = (prodRes.data ?? []) as ProductRow[];

    if (catRows.length === 0 || prodRows.length === 0) {
      return {
        categories: FALLBACK_CATEGORIES,
        products: FALLBACK_PRODUCTS,
        source: 'fallback',
      };
    }

    const countByCategory = new Map<string, number>();
    const products: Product[] = prodRows.map((row) => {
      countByCategory.set(row.category_id, (countByCategory.get(row.category_id) ?? 0) + 1);
      const parsedPrice =
        row.price_inr === null || row.price_inr === undefined ? null : Number(row.price_inr);
      return {
        id: row.id,
        name: row.name,
        category: row.category_id as CategoryId,
        categoryLabel: row.category_label,
        description: row.description,
        fullDescription: row.full_description,
        price: Number.isFinite(parsedPrice) ? parsedPrice : null,
        priceNote: row.price_note ?? undefined,
        image: row.image_url,
        angles: Array.isArray(row.angles) && row.angles.length > 0 ? row.angles : undefined,
        material: row.material,
        dimensions: row.dimensions,
        warranty: row.warranty,
        deliveryTime: row.delivery_time,
        badge: row.badge ?? undefined,
        finishes: Array.isArray(row.finishes) ? row.finishes : [],
        highlights: Array.isArray(row.highlights) ? row.highlights : [],
        featured: row.featured,
      };
    });

    const categories: CategoryInfo[] = catRows.map((row) => ({
      id: row.id as CategoryId,
      name: row.name,
      shortName: row.short_name,
      tagline: row.tagline,
      description: row.description,
      image: row.image_url,
      itemCount: countByCategory.get(row.id) ?? 0,
      featuredLabel: row.featured_label,
    }));

    return { categories, products, source: 'supabase' };
  } catch (err) {
    console.warn('Supabase catalogue fetch failed, falling back to local data:', err);
    return {
      categories: FALLBACK_CATEGORIES,
      products: FALLBACK_PRODUCTS,
      source: 'fallback',
    };
  }
}

export interface SubmitEnquiryInput {
  customerName: string;
  phone: string;
  interest: string;
  message?: string;
  productId?: string | null;
  preferredFinish?: string | null;
  source?: 'contact_form' | 'product_modal';
}

export async function submitEnquiry(input: SubmitEnquiryInput): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return { ok: false, error: 'Supabase not configured' };
  }

  const { error } = await supabase.from('badams_enquiries').insert({
    customer_name: input.customerName.trim(),
    phone: input.phone.trim(),
    interest: input.interest.trim(),
    message: (input.message ?? '').trim(),
    product_id: input.productId ?? null,
    preferred_finish: input.preferredFinish ?? null,
    source: input.source ?? 'contact_form',
  });

  if (error) {
    console.warn('Supabase enquiry insert error:', error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true };
}
