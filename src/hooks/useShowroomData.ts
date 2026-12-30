import { useEffect, useState } from 'react';
import { CATEGORIES as FALLBACK_CATEGORIES } from '../data/categories';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';
import { fetchShowroomCatalogue } from '../lib/catalogApi';
import { CategoryInfo, Product } from '../types';

export function useShowroomData() {
  const [categories, setCategories] = useState<CategoryInfo[]>(FALLBACK_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [source, setSource] = useState<'supabase' | 'fallback' | 'loading'>('loading');

  useEffect(() => {
    let active = true;
    fetchShowroomCatalogue().then((result) => {
      if (!active) return;
      setCategories(result.categories);
      setProducts(result.products);
      setSource(result.source);
    });
    return () => {
      active = false;
    };
  }, []);

  return { categories, products, source };
}
