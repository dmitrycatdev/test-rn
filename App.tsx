import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { theme } from './src/theme';
import { StoreProvider } from './src/stores/StoreContext';
import { RootStackParamList } from './src/navigation/types';
import { CatalogScreen } from './src/screens/CatalogScreen';
import { CartScreen } from './src/screens/CartScreen';
import { ConfirmScreen } from './src/screens/ConfirmScreen';
import { CartHeaderButton } from './src/components/CartHeaderButton';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <StoreProvider>
      <PaperProvider theme={theme}>
        <SafeAreaProvider>
          <NavigationContainer>
            <Stack.Navigator>
              <Stack.Screen
                name="Catalog"
                component={CatalogScreen}
                options={{
                  title: 'Каталог',
                  headerRight: () => <CartHeaderButton />,
                }}
              />
              <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Корзина' }} />
              <Stack.Screen
                name="Confirm"
                component={ConfirmScreen}
                options={{ title: 'Подтверждение' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
          <StatusBar style="auto" />
        </SafeAreaProvider>
      </PaperProvider>
    </StoreProvider>
  );
}
