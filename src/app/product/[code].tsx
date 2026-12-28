import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FavoriteButton } from '@/components/FavoriteButton';
import { NutriScoreBadge } from '@/components/NutriScoreBadge';
import { NutrimentsTable } from '@/components/NutrimentsTable';
import { ReviewList } from '@/components/ReviewList';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useProduct } from '@/hooks/useProduct';
import { getReviews, type Review } from '@/services/reviews';
import { colors, fontSizes, monospaceFont, radius, spacing } from '@/theme/theme';

const SOURCE_LABELS = {
  catalog: 'Données du catalogue local',
  cache: 'Données Open Food Facts, déjà consultées',
  api: 'Données Open Food Facts à jour',
} as const;

// Les crochets du nom de fichier font de « code » un paramètre de route : /product/3017620422003.
export default function ProductScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { product, source, isLoading, error } = useProduct(code);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [reviews, setReviews] = useState<Review[]>([]);

  // Se relance chaque fois que l'écran revient au premier plan, donc à la fermeture de la modale d'avis.
  useFocusEffect(
    useCallback(() => {
      getReviews(code).then(setReviews);
    }, [code]),
  );

  if (!product) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title: isLoading ? 'Chargement…' : 'Introuvable' }} />
        {isLoading ? <ActivityIndicator size="large" color={colors.primary} /> : <Text>{error}</Text>}
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Le titre de l'en-tête prend le nom du produit. */}
      <Stack.Screen options={{ title: product.name }} />

      {product.imageUrl ? <Image source={{ uri: product.imageUrl }} style={styles.image} /> : null}

      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.brand}>
            {product.brand}
            {product.quantity ? ` · ${product.quantity}` : ''}
          </Text>
          <Text style={styles.code}>{product.code}</Text>
        </View>
        <View style={styles.headerActions}>
          <NutriScoreBadge grade={product.nutriScore} />
          <FavoriteButton isFavorite={isFavorite(product.code)} onToggle={() => toggleFavorite(product)} />
        </View>
      </View>

      <View style={styles.sourceRow}>
        {isLoading ? <ActivityIndicator size="small" color={colors.primary} /> : null}
        <Text style={styles.source}>{SOURCE_LABELS[source]}</Text>
      </View>
      {/* Le produit du catalogue reste affiché même quand l'API ne répond pas. */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {product.novaGroup ? <Text style={styles.nova}>Groupe NOVA {product.novaGroup} sur 4</Text> : null}

      <NutrimentsTable nutriments={product.nutriments} />

      {product.ingredients ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Ingrédients</Text>
          <Text style={styles.blockText}>{product.ingredients}</Text>
        </View>
      ) : null}

      {product.allergens.length > 0 ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Allergènes</Text>
          <Text style={styles.blockText}>{product.allergens.join(', ')}</Text>
        </View>
      ) : null}

      <View style={styles.block}>
        <Text style={styles.blockTitle}>Avis</Text>
        <ReviewList reviews={reviews} />
        <Pressable
          onPress={() => router.push({ pathname: '/review/[code]', params: { code: product.code } })}
          style={styles.reviewButton}
        >
          <Text style={styles.reviewButtonText}>Donner mon avis</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  image: {
    width: '100%',
    height: 220,
    resizeMode: 'contain',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  headerActions: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    fontSize: fontSizes.heading,
    fontWeight: 'bold',
    color: colors.text,
  },
  brand: {
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
  code: {
    fontFamily: monospaceFont,
    color: colors.textMuted,
  },
  sourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  source: {
    color: colors.textMuted,
    fontSize: fontSizes.small,
  },
  error: {
    color: colors.danger,
  },
  nova: {
    color: colors.text,
  },
  block: {
    gap: spacing.xs,
  },
  blockTitle: {
    fontSize: fontSizes.title,
    fontWeight: '600',
    color: colors.text,
  },
  blockText: {
    color: colors.text,
    lineHeight: 21,
  },
  reviewButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  reviewButtonText: {
    color: colors.primary,
    fontWeight: '600',
  },
});
