import { makeAutoObservable, runInAction } from 'mobx';
import { DeliveryStatus, Order } from '../models/types';
import { Backend } from '../services/backend';
import { BackendError } from '../services/errors';
import { CartStore } from './CartStore';

export class CheckoutStore {
  status: DeliveryStatus = 'idle';
  error: BackendError | null = null;
  lastOrderId: string | null = null;

  constructor(
    private readonly cart: CartStore,
    private readonly backend: Backend,
  ) {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  buildOrder(): Order {
    return {
      items: this.cart.selectedItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      options: [...this.cart.selectedOptionIds],
      total: this.cart.selectedTotal,
    };
  }

  get isSubmitting(): boolean {
    return this.status === 'sending';
  }

  async submit(): Promise<boolean> {
    if (!this.cart.canCheckout || this.isSubmitting) {
      return false;
    }
    this.status = 'sending';
    this.error = null;

    try {
      const result = await this.backend.submitOrder(this.buildOrder());
      runInAction(() => {
        this.status = 'success';
        this.lastOrderId = result.orderId;
      });
      // убираем из корзины то, что уже оформили
      this.cart.removeSelected();
      return true;
    } catch (e) {
      runInAction(() => {
        this.status = 'error';
        this.error = e as BackendError;
      });
      return false;
    }
  }

  reset(): void {
    this.status = 'idle';
    this.error = null;
  }
}
