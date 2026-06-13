import { AnalyticsProvider } from './types';
import { ConsoleProvider, ConsoleProviderConfig } from './ConsoleProvider';

export type { AnalyticsProvider } from './types';

export function createAnalyticsProviders(
  config: ConsoleProviderConfig = {},
): AnalyticsProvider[] {
  return [
    new ConsoleProvider(config),
  ];
}
