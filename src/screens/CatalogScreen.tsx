import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Searchbar, Text } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { observer } from 'mobx-react-lite';
import { useCatalog } from '../stores/StoreContext';
import { ProductRow } from '../components/ProductRow';
// import { AnalyticsStatusBar } from '../components/AnalyticsStatusBar';

export const CatalogScreen = observer(function CatalogScreen() {
  const catalog = useCatalog();

  return (
    <View style={styles.container}>
      {/* <AnalyticsStatusBar /> */}
      <Searchbar
        placeholder="Поиск товаров"
        value={catalog.searchQuery}
        onChangeText={catalog.setSearchQuery}
        style={styles.search}
      />
      <FlashList
        data={catalog.visibleProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductRow product={item} />}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text variant="bodyLarge">Ничего не найдено</Text>
          </View>
        }
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  search: {
    margin: 8,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
  },
});
