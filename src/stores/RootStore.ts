import { CatalogStore } from './CatalogStore';

export class RootStore {
  readonly catalog: CatalogStore;

  constructor() {
    this.catalog = new CatalogStore();
  }
}
