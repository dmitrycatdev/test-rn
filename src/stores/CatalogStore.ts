import { makeAutoObservable } from 'mobx';
import { Product } from '../models/types';
import { PRODUCTS } from '../data/products';

export class CatalogStore {
  readonly products: Product[] = PRODUCTS;
  searchQuery = '';

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  get visibleProducts(): Product[] {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) {
      return this.products;
    }
    return this.products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query),
    );
  }

  getById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}
