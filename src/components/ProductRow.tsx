import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { List, Text } from 'react-native-paper';
import { Product } from '../models/types';

interface ProductRowProps {
  product: Product;
}

export const ProductRow = memo(function ProductRow({ product }: ProductRowProps) {
  return (
    <List.Item
      title={product.name}
      titleNumberOfLines={2}
      description={product.category}
      right={() => (
        <Text variant="titleMedium" style={styles.price}>
          {product.price} ₽
        </Text>
      )}
    />
  );
});

const styles = StyleSheet.create({
  price: {
    alignSelf: 'center',
  },
});
