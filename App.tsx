import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, IconButton, PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';

import { theme } from './src/theme';
import { StoreProvider, useStores } from './src/stores/StoreContext';
import { RootStackParamList } from './src/navigation/types';
import { CatalogScreen } from './src/screens/CatalogScreen';
import { CartScreen } from './src/screens/CartScreen';
import { ConfirmScreen } from './src/screens/ConfirmScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { CartHeaderButton } from './src/components/CartHeaderButton';

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = observer(function Navigation() {
  const root = useStores();

  if (!root.isHydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Catalog"
          component={CatalogScreen}
          options={({ navigation }) => ({
            title: 'Каталог',
            headerRight: () => (
              <View style={styles.headerActions}>
                <IconButton
                  icon="cog-outline"
                  onPress={() => navigation.navigate('Settings')}
                />
                <CartHeaderButton />
              </View>
            ),
          })}
        />
        <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Корзина' }} />
        <Stack.Screen
          name="Confirm"
          component={ConfirmScreen}
          options={{ title: 'Подтверждение' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Настройки' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
});

export default function App() {
  return (
    <StoreProvider>
      <PaperProvider theme={theme}>
        <SafeAreaProvider>
          <Navigation />
          <StatusBar style="auto" />
        </SafeAreaProvider>
      </PaperProvider>
    </StoreProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
