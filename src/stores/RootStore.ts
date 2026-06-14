import { isHydrated } from 'mobx-persist-store';
import { CatalogStore } from './CatalogStore';
import { CartStore } from './CartStore';
import { AnalyticsStore } from './AnalyticsStore';
import { SettingsStore } from './SettingsStore';
import { createAnalyticsProviders } from '../services/analytics';
import { Backend } from '../services/backend';

export class RootStore {
  readonly settings: SettingsStore;
  readonly catalog: CatalogStore;
  readonly cart: CartStore;
  readonly analytics: AnalyticsStore;
  readonly backend: Backend;

  constructor() {
    this.settings = new SettingsStore();
    this.catalog = new CatalogStore();
    this.cart = new CartStore();

    // флаги имитации ошибок берём из настроек
    this.analytics = new AnalyticsStore(
      this.cart,
      createAnalyticsProviders({
        shouldSimulateError: () => this.settings.simulateAnalyticsErrors,
      }),
    );
    this.backend = new Backend({
      shouldSimulateError: () => this.settings.simulateOrderErrors,
    });
  }

  get isHydrated(): boolean {
    return (
      isHydrated(this.settings) && isHydrated(this.cart) && isHydrated(this.analytics)
    );
  }
}
