import { Image, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/types/product';

import { NutriScoreBadge } from './NutriScoreBadge';

type ProductCardProps = {
  product: Product;
};

// Une carte affiche un produit : image, nom, marque et Nutri-Score.
export function ProductCard({ product }: ProductCardProps) {
  return (
    <View style={styles.card}>
      {/* Une image distante n'a pas de taille connue : sans largeur ni hauteur, elle reste invisible. */}
      {product.imageUrl ? <Image source={{ uri: product.imageUrl }} style={styles.image} /> : null}
      <Text style={styles.name}>{product.name}</Text>
      <Text>{product.brand}</Text>
      <NutriScoreBadge grade={product.nutriScore} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    gap: 6,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
