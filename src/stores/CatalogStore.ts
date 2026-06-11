import { makeAutoObservable } from 'mobx';
import { Product } from '../models/types';
import { PRODUCTS } from '../data/products';

export class CatalogStore {
  readonly products: Product[] = PRODUCTS;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  getById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}
