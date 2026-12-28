import { ScrollView, StyleSheet, Text } from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import { catalog } from '@/data/catalog';

// Écran d'accueil : les premiers produits du catalogue.
export default function HomeScreen() {
  const products = catalog.slice(0, 5);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Scanette</Text>
      {products.map((product) => (
        // key aide React à reconnaître chaque élément d'une liste : on prend le code-barres, unique.
        <ProductCard key={product.code} product={product} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
});
