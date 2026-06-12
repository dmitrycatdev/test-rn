import React from 'react';
import { StyleSheet, View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function QuantityStepper({ quantity, onIncrement, onDecrement }: QuantityStepperProps) {
  return (
    <View style={styles.row}>
      <IconButton icon="minus" mode="contained-tonal" size={18} onPress={onDecrement} />
      <Text variant="titleMedium" style={styles.quantity}>
        {quantity}
      </Text>
      <IconButton icon="plus" mode="contained-tonal" size={18} onPress={onIncrement} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantity: {
    minWidth: 24,
    textAlign: 'center',
  },
});
