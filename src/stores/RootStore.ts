import { isHydrated } from 'mobx-persist-store';
import { CatalogStore } from './CatalogStore';
import { CartStore } from './CartStore';
import { AnalyticsStore } from './AnalyticsStore';
import { createAnalyticsProviders } from '../services/analytics';

export class RootStore {
  readonly catalog: CatalogStore;
  readonly cart: CartStore;
  readonly analytics: AnalyticsStore;

  constructor() {
    this.catalog = new CatalogStore();
    this.cart = new CartStore();
    this.analytics = new AnalyticsStore(this.cart, createAnalyticsProviders());
  }

  get isHydrated(): boolean {
    return isHydrated(this.cart) && isHydrated(this.analytics);
  }
}
