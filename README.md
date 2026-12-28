# Scanette

L'application fil rouge du module « App mobile & React Native » : on scanne un produit alimentaire, on consulte sa fiche Open Food Facts et on le garde en favori.

Technologies : Expo SDK 58, React Native, Expo Router, TypeScript.

## Démarrer

```bash
git clone https://github.com/RiusmaX/scanette-m1.git
cd scanette-m1
npm install
npx expo start
```

Ouvre ensuite l'application sur ton téléphone avec **Expo Go**. Le téléphone et l'ordinateur doivent être sur le même réseau. Sinon : `npx expo start --tunnel`.

## Les étapes

Chaque TP part d'un tag, et sa correction est le tag suivant : `tp04-start` corrige le TP 3.

| Tag de départ | TP | Ce que tu construis |
|---|---|---|
| `tp01-start` | 1 · Première app | L'écran d'accueil à ton nom, sur ton téléphone |
| `tp02-start` | 2 · Composants et props | `NutriScoreBadge` et `ProductCard` |
| `tp03-start` | 3 · État et mise en page | La carte en Flexbox et le cœur des favoris |
| `tp04-start` | 4 · Listes et recherche | `FlatList` et barre de recherche |
| `tp05-start` | 5 · Navigation | Trois onglets et la fiche produit |
| `tp06-start` | 6 · Appels d'API | La fiche à jour depuis Open Food Facts |
| `tp07-start` | 7 · État partagé | Les favoris communs à tous les écrans, conservés |
| `tp08-start` | 8 · Appareil photo | Le scanner de codes-barres |
| `final` | | L'application à la fin des huit TP |
| `bonus` | | Avec le formulaire d'avis et la ville d'achat |

Quatre TP commencent par une partie codée ensemble. Elle part du tag `-td` (`tp02-td`, `tp05-td`, `tp06-td`, `tp07-td`), et le tag `-start` la contient terminée.

## Commencer un TP

```bash
git add -A
git commit -m "mon TP"
git switch -c tp04 tp04-start
```

Arrête d'abord Expo avec Ctrl+C. Les deux premières lignes gardent ton travail, la troisième te place au bon point de départ, même si le TP précédent n'est pas fini.

## Commandes utiles

```bash
npm run typecheck   # vérifie les types
npm run lint        # vérifie les règles de code
npx expo start -c   # redémarre en vidant le cache
```

Les données viennent d'[Open Food Facts](https://fr.openfoodfacts.org), base ouverte sous licence ODbL. Les photos du dossier `photos/` viennent du même site, sous licence CC BY-SA.
