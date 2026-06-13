import { isHydrated } from 'mobx-persist-store';
import { CatalogStore } from './CatalogStore';
import { CartStore } from './CartStore';

export class RootStore {
  readonly catalog: CatalogStore;
  readonly cart: CartStore;

  constructor() {
    this.catalog = new CatalogStore();
    this.cart = new CartStore();
  }

  get isHydrated(): boolean {
    return isHydrated(this.cart);
  }
}
