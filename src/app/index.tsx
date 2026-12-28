import { Stack } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import { catalog } from '@/data/catalog';
import { colors, spacing } from '@/theme/theme';

// Écran d'accueil : les premiers produits du catalogue.
export default function CatalogScreen() {
  const products = catalog.slice(0, 5);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.list}>
      {/* Le titre de l'écran s'affiche dans l'en-tête de la pile. */}
      <Stack.Screen options={{ title: 'Catalogue' }} />
      {products.map((product) => (
        <ProductCard key={product.code} product={product} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.lg,
  },
});
