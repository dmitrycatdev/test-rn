import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Button,
  Dialog,
  Divider,
  Icon,
  List,
  Portal,
  Surface,
  Text,
} from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenProps } from '../navigation/types';
import { getOrderErrorMessage } from '../services/errorMessages';
import { useCart, useCheckout } from '../stores/StoreContext';

export const ConfirmScreen = observer(function ConfirmScreen({ navigation }: ScreenProps<'Confirm'>) {
  const cart = useCart();
  const checkout = useCheckout();
  const insets = useSafeAreaInsets();

  if (checkout.status === 'success') {
    return (
      <View style={styles.success}>
        <Icon source="check-circle-outline" size={72} color="#2E7D32" />
        <Text variant="titleLarge">Заказ оформлен</Text>
        {checkout.lastOrderId && (
          <Text variant="bodyMedium">№ {checkout.lastOrderId}</Text>
        )}
        <Button
          mode="contained"
          style={styles.successButton}
          onPress={() => {
            checkout.reset();
            navigation.popToTop();
          }}
        >
          Вернуться в каталог
        </Button>
      </View>
    );
  }

  const onConfirm = () => {
    void checkout.submit();
  };

  const errorMessage =
    checkout.status === 'error' ? getOrderErrorMessage(checkout.error) : null;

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

      <Surface style={[styles.footer, { paddingBottom: insets.bottom + 16 }]} elevation={3}>
        <View style={styles.totalRow}>
          <Text variant="titleMedium">К оплате</Text>
          <Text variant="titleLarge">{cart.selectedTotal} ₽</Text>
        </View>
        {!cart.canCheckout && (
          <Text variant="bodySmall" style={styles.warning}>
            Минимальная сумма заказа — {cart.minOrderSum} ₽
          </Text>
        )}
        <Button
          mode="contained"
          loading={checkout.isSubmitting}
          disabled={!cart.canCheckout || checkout.isSubmitting}
          onPress={onConfirm}
          style={styles.confirmButton}
        >
          Подтвердить заказ
        </Button>
      </Surface>

      <Portal>
        <Dialog visible={errorMessage !== null} onDismiss={() => checkout.reset()}>
          <Dialog.Icon icon="alert-circle-outline" />
          <Dialog.Title>{errorMessage?.title}</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">{errorMessage?.description}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => checkout.reset()}>Закрыть</Button>
            <Button
              onPress={() => {
                checkout.reset();
                onConfirm();
              }}
            >
              Повторить
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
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
  warning: {
    color: '#B00020',
  },
  confirmButton: {
    marginTop: 4,
  },
  success: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  successButton: {
    marginTop: 16,
  },
});
