import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Divider, List, Surface, Text } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { ScreenProps } from '../navigation/types';
import { useCart } from '../stores/StoreContext';

export const ConfirmScreen = observer(function ConfirmScreen(_props: ScreenProps<'Confirm'>) {
  const cart = useCart();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <List.Subheader>Товары</List.Subheader>
        {cart.selectedItems.map((item) => (
          <List.Item
            key={item.product.id}
            title={item.product.name}
            titleNumberOfLines={2}
            description={`${item.quantity} × ${item.product.price} ₽`}
            right={() => (
              <Text variant="bodyLarge" style={styles.lineTotal}>
                {item.product.price * item.quantity} ₽
              </Text>
            )}
          />
        ))}

        {cart.selectedOptions.length > 0 && (
          <>
            <Divider style={styles.divider} />
            <List.Subheader>Опции</List.Subheader>
            {cart.selectedOptions.map((option) => (
              <List.Item key={option.id} title={option.label} left={() => <List.Icon icon="check" />} />
            ))}
          </>
        )}
      </ScrollView>

      <Surface style={styles.footer} elevation={3}>
        <View style={styles.totalRow}>
          <Text variant="titleMedium">К оплате</Text>
          <Text variant="titleLarge">{cart.selectedTotal} ₽</Text>
        </View>
        {/* Отправка заказа на бэкенд подключается вместе с CheckoutStore. */}
        <Button mode="contained" onPress={() => undefined} style={styles.confirmButton}>
          Подтвердить заказ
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
  lineTotal: {
    alignSelf: 'center',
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
  confirmButton: {
    marginTop: 4,
  },
});
