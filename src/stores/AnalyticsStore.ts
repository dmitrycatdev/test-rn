import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { isHydrated, makePersistable } from 'mobx-persist-store';
import { AnalyticsEvent, DeliveryStatus } from '../models/types';
import { AnalyticsProvider } from '../services/analytics';
import { randomInt } from '../utils/async';
import { CartStore } from './CartStore';

const RETRY_DELAY = 4000;

export class AnalyticsStore {
  lastStatus: DeliveryStatus = 'idle';
  lastEvent: AnalyticsEvent | null = null;

  queue: AnalyticsEvent[] = [];

  private flushing = false;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly dispose: () => void;

  constructor(
    private readonly cart: CartStore,
    private readonly providers: AnalyticsProvider[],
  ) {
    makeAutoObservable(this, { buildEvent: false }, { autoBind: true });

    makePersistable(this, { name: 'AnalyticsStore', properties: ['queue'] }).then(() => {
      // если очередь не пустая, пробуем отправить снова
      if (this.queue.length > 0) {
        void this.flush();
      }
    });

    this.dispose = reaction(
      () => this.buildEvent(),
      (event) => this.track(event),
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

  track(event: AnalyticsEvent): void {
    this.queue.push(event);
    void this.flush();
  }

  async flush(): Promise<void> {
    if (this.flushing || this.queue.length === 0) {
      return;
    }
    this.flushing = true;
    this.clearRetry();
    runInAction(() => {
      this.lastStatus = 'sending';
    });

    try {
      while (this.queue.length > 0) {
        const event = this.queue[0];
        try {
          await Promise.all(this.providers.map((provider) => provider.logEvent(event)));
          runInAction(() => {
            this.queue.shift();
            this.lastEvent = event;
            this.lastStatus = 'success';
          });
        } catch {
          runInAction(() => {
            this.lastStatus = 'error';
          });
          this.scheduleRetry();
          break;
        }
      }
    } finally {
      this.flushing = false;
    }
  }

  retryNow(): void {
    void this.flush();
  }

  get pendingCount(): number {
    return this.queue.length;
  }

  private scheduleRetry(): void {
    if (this.retryTimer) {
      return;
    }
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      void this.flush();
    }, RETRY_DELAY);
  }

  private clearRetry(): void {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  }

  destroy(): void {
    this.clearRetry();
    this.dispose();
  }
}
