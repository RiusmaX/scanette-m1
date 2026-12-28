import { useEffect, useState } from 'react';

import { catalog } from '@/data/catalog';
import { getProduct, ProductNotFoundError } from '@/services/openFoodFacts';
import { readCache, writeCache } from '@/services/productCache';
import type { Product } from '@/types/product';

// D'où viennent les données affichées : utile pour prévenir l'utilisateur.
export type ProductSource = 'catalog' | 'cache' | 'api';

// Hook personnalisé : toute la logique de chargement d'un produit, réutilisable dans n'importe quel écran.
// On montre d'abord le catalogue local, puis le cache, puis la réponse de l'API.
export function useProduct(code: string) {
  const localProduct = catalog.find((item) => item.code === code) ?? null;

  const [product, setProduct] = useState<Product | null>(localProduct);
  const [source, setSource] = useState<ProductSource>('catalog');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Passe à true quand l'écran se ferme : on n'écrit plus dans un état qui n'existe plus.
    let ignore = false;

    async function load() {
      try {
        const cached = await readCache(code);
        const fresh = cached ?? (await getProduct(code));
        if (!cached) {
          await writeCache(fresh);
        }
        if (!ignore) {
          setProduct(fresh);
          setSource(cached ? 'cache' : 'api');
        }
      } catch (e) {
        if (!ignore) {
          setError(
            e instanceof ProductNotFoundError
              ? e.message
              : 'Open Food Facts ne répond pas. Vérifie ta connexion ou réessaie dans une minute.',
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [code]);

  return { product, source, isLoading, error };
}
