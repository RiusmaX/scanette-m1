import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

import { colors } from '@/theme/theme';

// L'onglet ouvert prend la couleur principale, les autres restent gris.
const tabColor = (focused: boolean) => (focused ? colors.primary : colors.textMuted);

// Le dossier (tabs) est un « groupe » : son nom n'apparaît pas dans l'URL.
// Chaque fichier du dossier devient un onglet.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        headerTintColor: colors.primary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Catalogue',
          tabBarIcon: ({ focused, size }) => <Ionicons name="list" size={size} color={tabColor(focused)} />,
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: 'Scanner',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name="barcode-outline" size={size} color={tabColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favoris',
          tabBarIcon: ({ focused, size }) => <Ionicons name="heart" size={size} color={tabColor(focused)} />,
        }}
      />
    </Tabs>
  );
}
