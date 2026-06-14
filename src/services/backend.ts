import { Order } from '../models/types';
import { MIN_ORDER_SUM } from '../models/constants';
import { randomDelay, randomInt } from '../utils/async';
import {
  BackendError,
  MinSumNotMetError,
  OutOfStockError,
  ServiceUnavailableError,
} from './errors';

const ORDER_FAILURE_RATE = 0.3;

export interface BackendConfig {

  shouldSimulateError?: () => boolean;
}

export interface OrderResult {
  orderId: string;
}

export class Backend {
  constructor(private readonly config: BackendConfig = {}) {}

  private get simulateErrors(): boolean {
    return this.config.shouldSimulateError?.() ?? true;
  }

  async submitOrder(order: Order): Promise<OrderResult> {
    await randomDelay([600, 1200]);

    if (this.simulateErrors && Math.random() < ORDER_FAILURE_RATE) {
      throw this.randomOrderError(order);
    }

    return { orderId: `ord_${Date.now()}` };
  }

  private randomOrderError(order: Order): BackendError {
    switch (randomInt(0, 2)) {
      case 0:
        return new ServiceUnavailableError();
      case 1: {
        const item = order.items[randomInt(0, order.items.length - 1)];
        return new OutOfStockError(item?.name ?? 'товар');
      }
      default:
        return new MinSumNotMetError(MIN_ORDER_SUM);
    }
  }
}
