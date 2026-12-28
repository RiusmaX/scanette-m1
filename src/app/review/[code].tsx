import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';

import { FormField } from '@/components/FormField';
import { StarRating } from '@/components/StarRating';
import { getCurrentCity } from '@/services/location';
import { saveReview, validateReview, type ReviewErrors, type ReviewValues } from '@/services/reviews';
import { colors, fontSizes, radius, spacing } from '@/theme/theme';

const EMPTY_REVIEW: ReviewValues = { rating: 0, comment: '', city: '' };

// Un formulaire sans bibliothèque : un état pour les valeurs, un état pour les erreurs.
export default function ReviewScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const [values, setValues] = useState<ReviewValues>(EMPTY_REVIEW);
  const [errors, setErrors] = useState<ReviewErrors>({});

  // Change un seul champ et garde les autres : on copie l'objet, on ne le modifie pas.
  function updateField<K extends keyof ReviewValues>(field: K, value: ReviewValues[K]) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  async function handleLocate() {
    const city = await getCurrentCity();
    updateField('city', city ?? '');
  }

  async function handleSubmit() {
    const nextErrors = validateReview(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    await saveReview(code, values);
    router.back();
  }

  return (
    // Sur iOS, le clavier passe par-dessus l'écran : ce composant remonte le formulaire.
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <FormField label="Ta note" error={errors.rating}>
          <StarRating value={values.rating} onChange={(rating) => updateField('rating', rating)} />
        </FormField>

        <FormField label="Ton avis" error={errors.comment}>
          <TextInput
            value={values.comment}
            onChangeText={(comment) => updateField('comment', comment)}
            placeholder="Ce que tu en penses"
            multiline
            style={[styles.input, styles.multiline]}
          />
        </FormField>

        <FormField label="Acheté à">
          <TextInput
            value={values.city}
            onChangeText={(city) => updateField('city', city)}
            placeholder="Facultatif"
            style={styles.input}
          />
          <Pressable onPress={handleLocate} hitSlop={8}>
            <Text style={styles.link}>Utiliser ma position</Text>
          </Pressable>
        </FormField>

        <Pressable onPress={handleSubmit} style={styles.button}>
          <Text style={styles.buttonText}>Enregistrer</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  form: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    fontSize: fontSizes.body,
    color: colors.text,
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  link: {
    color: colors.primary,
    fontWeight: '600',
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});
