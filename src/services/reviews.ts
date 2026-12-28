import { getJSON, setJSON } from './storage';

// Les valeurs saisies dans le formulaire d'avis.
export type ReviewValues = {
  rating: number; // 0 tant que l'utilisateur n'a rien choisi
  comment: string;
  city: string;
};

export type Review = ReviewValues & {
  createdAt: string;
};

// Un message par champ en erreur. Un champ absent de l'objet est valide.
export type ReviewErrors = Partial<Record<keyof ReviewValues, string>>;

// La validation est une fonction pure, sans rien de React : facile à relire et à tester.
export function validateReview(values: ReviewValues): ReviewErrors {
  const errors: ReviewErrors = {};
  if (values.rating === 0) {
    errors.rating = 'Choisis une note de 1 à 5';
  }
  if (values.comment.trim().length < 10) {
    errors.comment = 'Écris au moins 10 caractères';
  }
  return errors;
}

const keyFor = (code: string) => `reviews:${code}`;

export async function getReviews(code: string): Promise<Review[]> {
  return (await getJSON<Review[]>(keyFor(code))) ?? [];
}

export async function saveReview(code: string, values: ReviewValues): Promise<void> {
  const reviews = await getReviews(code);
  // Le plus récent en premier.
  await setJSON(keyFor(code), [{ ...values, createdAt: new Date().toISOString() }, ...reviews]);
}
