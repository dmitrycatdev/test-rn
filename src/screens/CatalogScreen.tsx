import React from 'react';
import { FlashList } from '@shopify/flash-list';
import { List } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { useCatalog } from '../stores/StoreContext';

export const CatalogScreen = observer(function CatalogScreen() {
  const catalog = useCatalog();

  return (
    <FlashList
      data={catalog.products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <List.Item title={item.name} description={`${item.category} · ${item.price} ₽`} />
      )}
    />
  );
});
