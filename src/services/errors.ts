

export type BackendErrorCode =
  | 'SERVICE_UNAVAILABLE'
  | 'OUT_OF_STOCK'
  | 'MIN_SUM_NOT_MET';

export class BackendError extends Error {
  readonly code: BackendErrorCode;

  constructor(code: BackendErrorCode, message: string) {
    super(message);
    this.name = 'BackendError';
    this.code = code;
    // Восстанавливаем цепочку прототипов (особенность extends Error в TS).
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ServiceUnavailableError extends BackendError {
  constructor() {
    super('SERVICE_UNAVAILABLE', 'Сервис временно недоступен. Попробуйте позже.');
    this.name = 'ServiceUnavailableError';
  }
}

export class OutOfStockError extends BackendError {
  readonly productName: string;

  constructor(productName: string) {
    super('OUT_OF_STOCK', `Недостаточно товара «${productName}» на складе.`);
    this.name = 'OutOfStockError';
    this.productName = productName;
  }
}

export class MinSumNotMetError extends BackendError {
  readonly minSum: number;

  constructor(minSum: number) {
    super('MIN_SUM_NOT_MET', `Минимальная сумма заказа — ${minSum} ₽.`);
    this.name = 'MinSumNotMetError';
    this.minSum = minSum;
  }
}
