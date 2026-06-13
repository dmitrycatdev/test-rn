import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { AnalyticsEvent, DeliveryStatus } from '../models/types';
import { AnalyticsProvider } from '../services/analytics';
import { randomInt } from '../utils/async';
import { CartStore } from './CartStore';

export class AnalyticsStore {
  lastStatus: DeliveryStatus = 'idle';
  lastEvent: AnalyticsEvent | null = null;

  private readonly dispose: () => void;

  constructor(
    private readonly cart: CartStore,
    private readonly providers: AnalyticsProvider[],
  ) {
    makeAutoObservable(this, { buildEvent: false }, { autoBind: true });

    this.dispose = reaction(
      () => this.buildEvent(),
      (event) => {
        void this.send(event);
      },
      { delay: 400 },
    );
  }

  buildEvent(): AnalyticsEvent {
    return {
      id: `evt_${Date.now()}_${randomInt(1000, 9999)}`,
      type: 'cart_changed',
      timestamp: Date.now(),
      items: this.cart.items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      options: [...this.cart.selectedOptionIds],
      total: this.cart.total,
    };
  }

  async send(event: AnalyticsEvent): Promise<void> {
    this.lastEvent = event;
    this.lastStatus = 'sending';
    try {
      await Promise.all(this.providers.map((provider) => provider.logEvent(event)));
      runInAction(() => {
        this.lastStatus = 'success';
      });
    } catch {
      runInAction(() => {
        this.lastStatus = 'error';
      });
    }
  }

  destroy(): void {
    this.dispose();
  }
}
