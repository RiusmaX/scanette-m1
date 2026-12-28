import type { Product } from '@/types/product';

import { getJSON, setJSON } from './storage';

// Un produit déjà consulté reste valable 24 heures : on évite de redemander la même fiche à l'API,
// qui limite le nombre de lectures par minute et par adresse IP.
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000;

type CachedProduct = {
  savedAt: number;
  product: Product;
};

const keyFor = (code: string) => `product:${code}`;

// Renvoie le produit en cache, ou null s'il est absent ou trop vieux.
export async function readCache(code: string): Promise<Product | null> {
  const cached = await getJSON<CachedProduct>(keyFor(code));
  if (!cached || Date.now() - cached.savedAt > CACHE_DURATION_MS) {
    return null;
  }
  return cached.product;
}

export async function writeCache(product: Product): Promise<void> {
  await setJSON(keyFor(product.code), { savedAt: Date.now(), product });
}
