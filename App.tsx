import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { theme } from './src/theme';
import { StoreProvider } from './src/stores/StoreContext';
import { RootStackParamList } from './src/navigation/types';
import { CatalogScreen } from './src/screens/CatalogScreen';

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
                options={{ title: 'Каталог' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
          <StatusBar style="auto" />
        </SafeAreaProvider>
      </PaperProvider>
    </StoreProvider>
  );
}
