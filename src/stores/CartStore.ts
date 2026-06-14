import { makeAutoObservable } from 'mobx';
import { makePersistable } from 'mobx-persist-store';
import { CartItem, OrderOption, Product } from '../models/types';
import { MIN_ORDER_SUM } from '../models/constants';
import { ORDER_OPTIONS } from '../data/options';

export class CartStore {
  items: CartItem[] = [];
  selectedOptionIds: string[] = [];
  readonly minOrderSum = MIN_ORDER_SUM;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    // корзина и опции сохраняются между запусками
    makePersistable(this, {
      name: 'CartStore',
      properties: ['items', 'selectedOptionIds'],
    });
  }

  findItem(productId: string): CartItem | undefined {
    return this.items.find((item) => item.product.id === productId);
  }

  getQuantity(productId: string): number {
    return this.findItem(productId)?.quantity ?? 0;
  }

  addItem(product: Product): void {
    const existing = this.findItem(product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ product, quantity: 1, selected: true });
    }
  }

  decrement(productId: string): void {
    const item = this.findItem(productId);
    if (!item) {
      return;
    }
    if (item.quantity <= 1) {
      this.removeItem(productId);
    } else {
      item.quantity -= 1;
    }
  }

  setQuantity(productId: string, quantity: number): void {
    const item = this.findItem(productId);
    if (!item) {
      return;
    }
    if (quantity <= 0) {
      this.removeItem(productId);
    } else {
      item.quantity = quantity;
    }
  }

  removeItem(productId: string): void {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }

  removeSelected(): void {
    this.items = this.items.filter((item) => !item.selected);
  }

  clear(): void {
    this.items = [];
    this.selectedOptionIds = [];
  }

  toggleSelected(productId: string): void {
    const item = this.findItem(productId);
    if (item) {
      item.selected = !item.selected;
    }
  }

  selectAll(): void {
    this.items.forEach((item) => {
      item.selected = true;
    });
  }

  deselectAll(): void {
    this.items.forEach((item) => {
      item.selected = false;
    });
  }

  get selectedItems(): CartItem[] {
    return this.items.filter((item) => item.selected);
  }

  get allSelected(): boolean {
    return this.items.length > 0 && this.items.every((item) => item.selected);
  }

  toggleOption(optionId: string): void {
    if (this.selectedOptionIds.includes(optionId)) {
      this.selectedOptionIds = this.selectedOptionIds.filter((id) => id !== optionId);
    } else {
      this.selectedOptionIds.push(optionId);
    }
  }

  isOptionSelected(optionId: string): boolean {
    return this.selectedOptionIds.includes(optionId);
  }

  get selectedOptions(): OrderOption[] {
    return ORDER_OPTIONS.filter((option) => this.selectedOptionIds.includes(option.id));
  }

  get itemCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  get selectedCount(): number {
    return this.selectedItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  get selectedTotal(): number {
    return this.selectedItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }

  get isEmpty(): boolean {
    return this.items.length === 0;
  }

  get canCheckout(): boolean {
    return this.selectedItems.length > 0 && this.selectedTotal >= this.minOrderSum;
  }
}
