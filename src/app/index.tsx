import { Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { catalog } from '@/data/catalog';
import { colors, spacing } from '@/theme/theme';
import { filterProducts } from '@/utils/search';

export default function CatalogScreen() {
  const [query, setQuery] = useState('');

  // Valeur dérivée : on ne la stocke pas dans un état, on la recalcule à chaque rendu.
  const filteredProducts = filterProducts(catalog, query);

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: 'Catalogue' }} />
      <SearchBar value={query} onChangeText={setQuery} />
      <Text style={styles.count}>{filteredProducts.length} produits</Text>

      {/* FlatList ne crée que les cartes proches de l'écran, contrairement à ScrollView + map. */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Aucun produit ne correspond à « {query} ».</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  count: {
    color: colors.textMuted,
    paddingHorizontal: spacing.lg,
  },
  list: {
    padding: spacing.lg,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: spacing.xl,
  },
});
