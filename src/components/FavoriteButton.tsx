import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/theme';

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: () => void;
};

// Le cœur, sorti de la carte pour servir aussi sur la fiche produit.
// Il ne garde aucun état : il affiche ce qu'on lui donne et prévient quand on le touche.
export function FavoriteButton({ isFavorite, onToggle }: FavoriteButtonProps) {
  return (
    <Pressable
      onPress={onToggle}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
    >
      <Text style={[styles.heart, isFavorite && styles.active]}>{isFavorite ? '♥' : '♡'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  heart: {
    fontSize: 26,
    color: colors.textMuted,
  },
  active: {
    color: colors.favorite,
  },
});
