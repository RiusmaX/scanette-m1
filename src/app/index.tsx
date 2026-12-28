import { StyleSheet, Text, View } from 'react-native';

// L'écran d'accueil. C'est ici que commence le TP 1.
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scanette</Text>
      <Text>Ça marche !</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});
