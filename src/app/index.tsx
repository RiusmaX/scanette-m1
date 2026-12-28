import { StyleSheet, Text, View } from 'react-native';

import { catalog } from '@/data/catalog';

// Entre accolades, dans le JSX, on écrit n'importe quelle expression TypeScript.
const AUTHOR = 'Camille';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scanette</Text>
      <Text style={styles.subtitle}>L’app de {AUTHOR}</Text>
      <Text>{catalog.length} produits dans le catalogue</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#CCFBF1',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
  },
});
