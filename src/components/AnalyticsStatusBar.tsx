import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Icon, Surface, Text, useTheme } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { useAnalytics } from '../stores/StoreContext';

export const AnalyticsStatusBar = observer(function AnalyticsStatusBar() {
  const analytics = useAnalytics();
  const theme = useTheme();
  const { lastStatus, pendingCount } = analytics;

  if (lastStatus === 'idle') {
    return null;
  }

  const hasPending = pendingCount > 0;

  let icon = 'cloud-check-outline';
  let text = 'Аналитика отправлена';
  let color = theme.colors.primary;

  if (lastStatus === 'sending') {
    icon = 'cloud-upload-outline';
    text = 'Отправка аналитики…';
    color = theme.colors.onSurfaceVariant;
  } else if (lastStatus === 'error' || hasPending) {
    icon = 'cloud-alert';
    text = `Не отправлено событий: ${pendingCount}`;
    color = theme.colors.error;
  }

  return (
    <Surface style={styles.container} elevation={0}>
      <View style={styles.left}>
        {lastStatus === 'sending' ? (
          <ActivityIndicator size={16} />
        ) : (
          <Icon source={icon} size={18} color={color} />
        )}
        <Text variant="bodySmall" style={[styles.text, { color }]}>
          {text}
        </Text>
      </View>
      {hasPending && lastStatus !== 'sending' && (
        <Button compact onPress={analytics.retryNow}>
          Повторить
        </Button>
      )}
    </Surface>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  text: {
    flexShrink: 1,
  },
});
