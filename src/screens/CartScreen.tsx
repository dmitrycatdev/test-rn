import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Button,
  Checkbox,
  Divider,
  IconButton,
  List,
  Surface,
  Text,
} from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ORDER_OPTIONS } from '../data/options';
import { QuantityStepper } from '../components/QuantityStepper';
// import { AnalyticsStatusBar } from '../components/AnalyticsStatusBar';
import { ScreenProps } from '../navigation/types';
import { useCart } from '../stores/StoreContext';

export const CartScreen = observer(function CartScreen({ navigation }: ScreenProps<'Cart'>) {
  const cart = useCart();
  const insets = useSafeAreaInsets();

  if (cart.isEmpty) {
    return (
      <View style={styles.empty}>
        <Text variant="titleMedium">Корзина пуста</Text>
        <Text variant="bodyMedium">Добавьте товары из каталога</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* <AnalyticsStatusBar /> */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <Checkbox.Item
            style={styles.selectAll}
            label="Выбрать всё"
            status={cart.allSelected ? 'checked' : 'unchecked'}
            onPress={() => (cart.allSelected ? cart.deselectAll() : cart.selectAll())}
          />
          <Button compact onPress={() => cart.clear()}>
            Очистить
          </Button>
        </View>
        <Divider />
        {cart.items.map((item) => (
          <List.Item
            key={item.product.id}
            title={item.product.name}
            titleNumberOfLines={2}
            description={`${item.product.price} ₽ × ${item.quantity} = ${
              item.product.price * item.quantity
            } ₽`}
            left={() => (
              <Checkbox
                status={item.selected ? 'checked' : 'unchecked'}
                onPress={() => cart.toggleSelected(item.product.id)}
              />
            )}
            right={() => (
              <View style={styles.itemActions}>
                <QuantityStepper
                  quantity={item.quantity}
                  onIncrement={() => cart.addItem(item.product)}
                  onDecrement={() => cart.decrement(item.product.id)}
                />
                <IconButton icon="delete-outline" onPress={() => cart.removeItem(item.product.id)} />
              </View>
            )}
          />
        ))}

        <Divider style={styles.divider} />
        <List.Subheader>Опции заказа</List.Subheader>
        {ORDER_OPTIONS.map((option) => (
          <Checkbox.Item
            key={option.id}
            label={option.label}
            status={cart.isOptionSelected(option.id) ? 'checked' : 'unchecked'}
            onPress={() => cart.toggleOption(option.id)}
          />
        ))}
      </ScrollView>

      <Surface style={[styles.footer, { paddingBottom: insets.bottom + 16 }]} elevation={3}>
        <View style={styles.totalRow}>
          <Text variant="titleMedium">Итого ({cart.selectedCount})</Text>
          <Text variant="titleLarge">{cart.selectedTotal} ₽</Text>
        </View>
        {!cart.canCheckout && (
          <Text variant="bodySmall" style={styles.warning}>
            {cart.selectedItems.length === 0
              ? 'Выберите хотя бы один товар'
              : `Минимальная сумма заказа — ${cart.minOrderSum} ₽`}
          </Text>
        )}
        <Button
          mode="contained"
          disabled={!cart.canCheckout}
          onPress={() => navigation.navigate('Confirm')}
          style={styles.checkoutButton}
        >
          Оформить заказ
        </Button>
      </Surface>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 16,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectAll: {
    flex: 1,
  },
  divider: {
    marginVertical: 8,
  },
  footer: {
    padding: 16,
    gap: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  warning: {
    color: '#B00020',
  },
  checkoutButton: {
    marginTop: 4,
  },
});
