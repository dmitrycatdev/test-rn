import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, List } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { Product } from '../models/types';
import { useCart } from '../stores/StoreContext';
import { QuantityStepper } from './QuantityStepper';

interface ProductRowProps {
  product: Product;
}

export const ProductRow = observer(function ProductRow({ product }: ProductRowProps) {
  const cart = useCart();
  const quantity = cart.getQuantity(product.id);

  return (
    <List.Item
      title={product.name}
      titleNumberOfLines={2}
      description={`${product.category} · ${product.price} ₽`}
      right={() => (
        <View style={styles.actions}>
          {quantity > 0 ? (
            <QuantityStepper
              quantity={quantity}
              onIncrement={() => cart.addItem(product)}
              onDecrement={() => cart.decrement(product.id)}
            />
          ) : (
            <Button mode="contained-tonal" compact onPress={() => cart.addItem(product)}>
              В корзину
            </Button>
          )}
        </View>
      )}
    />
  );
});

const styles = StyleSheet.create({
  actions: {
    justifyContent: 'center',
  },
});
