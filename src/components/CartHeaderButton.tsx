import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';
import { RootStackParamList } from '../navigation/types';
import { useCart } from '../stores/StoreContext';

export const CartHeaderButton = observer(function CartHeaderButton() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const cart = useCart();

  return (
    <View style={styles.container}>
      <IconButton icon="cart-outline" onPress={() => navigation.navigate('Cart')} />
      {cart.itemCount > 0 && (
        <Badge style={styles.badge} size={18}>
          {cart.itemCount}
        </Badge>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
});
