import { AnalyticsEvent } from '../../models/types';
import { ServiceUnavailableError } from '../errors';
import { randomDelay } from '../../utils/async';
import { AnalyticsProvider } from './types';

export interface ConsoleProviderConfig {

  failureRate?: number;

  delayRange?: [number, number];

  shouldSimulateError?: () => boolean;
}

export class ConsoleProvider implements AnalyticsProvider {
  readonly name = 'console';

  private readonly failureRate: number;
  private readonly delayRange: [number, number];
  private readonly shouldSimulateError: () => boolean;

  constructor(config: ConsoleProviderConfig = {}) {
    this.failureRate = config.failureRate ?? 0.2;
    this.delayRange = config.delayRange ?? [200, 500];
    this.shouldSimulateError = config.shouldSimulateError ?? (() => true);
  }

  async logEvent(event: AnalyticsEvent): Promise<void> {
    await randomDelay(this.delayRange);

    if (this.shouldSimulateError() && Math.random() < this.failureRate) {
      throw new ServiceUnavailableError();
    }

    // eslint-disable-next-line no-console
    console.log(
      `[analytics:${this.name}] ${event.type} — ${event.items.length} поз., ` +
        `опции: [${event.options.join(', ')}], сумма: ${event.total} ₽`,
    );
  }
}
