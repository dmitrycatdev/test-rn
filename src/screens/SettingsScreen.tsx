import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Divider, List, Switch, Text } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { useSettings } from '../stores/StoreContext';

export const SettingsScreen = observer(function SettingsScreen() {
  const settings = useSettings();

  return (
    <ScrollView>
      <List.Subheader>Имитация ошибок сервера</List.Subheader>

      <List.Item
        title="Ошибки оформления заказа"
        description="Случайные сбои при отправке заказа"
        right={() => (
          <Switch
            style={styles.switch}
            value={settings.simulateOrderErrors}
            onValueChange={settings.setOrderErrors}
          />
        )}
      />
      <List.Item
        title="Ошибки аналитики"
        description="Случайные сбои при отправке событий"
        right={() => (
          <Switch
            style={styles.switch}
            value={settings.simulateAnalyticsErrors}
            onValueChange={settings.setAnalyticsErrors}
          />
        )}
      />

      <Divider style={styles.divider} />
      <Text variant="bodySmall" style={styles.hint}>
        Выключите тумблеры, чтобы пройти оформление без ошибок (happy-path).
      </Text>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  switch: {
    alignSelf: 'center',
  },
  divider: {
    marginVertical: 8,
  },
  hint: {
    paddingHorizontal: 16,
    opacity: 0.7,
  },
});
