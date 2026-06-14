import {
  BackendError,
  MinSumNotMetError,
  OutOfStockError,
  ServiceUnavailableError,
} from './errors';

export interface UserMessage {
  title: string;
  description: string;
}

export function getOrderErrorMessage(error: unknown): UserMessage {
  if (error instanceof OutOfStockError) {
    return {
      title: 'Товара нет в наличии',
      description: `Недостаточно «${error.productName}» на складе. Уменьшите количество или удалите товар.`,
    };
  }
  if (error instanceof MinSumNotMetError) {
    return {
      title: 'Минимальная сумма не достигнута',
      description: `Сумма заказа должна быть не менее ${error.minSum} ₽.`,
    };
  }
  if (error instanceof ServiceUnavailableError) {
    return {
      title: 'Сервис недоступен',
      description: 'Не удалось оформить заказ. Попробуйте ещё раз.',
    };
  }
  if (error instanceof BackendError) {
    return { title: 'Ошибка оформления', description: error.message };
  }
  return {
    title: 'Что-то пошло не так',
    description: 'Неизвестная ошибка. Попробуйте позже.',
  };
}
