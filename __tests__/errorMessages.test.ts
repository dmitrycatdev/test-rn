import { getOrderErrorMessage } from '../src/services/errorMessages';
import {
  MinSumNotMetError,
  OutOfStockError,
  ServiceUnavailableError,
} from '../src/services/errors';

describe('getOrderErrorMessage', () => {
  it('OutOfStock содержит название товара', () => {
    const message = getOrderErrorMessage(new OutOfStockError('Молоко'));
    expect(message.description).toContain('Молоко');
  });

  it('MinSumNotMet содержит сумму', () => {
    const message = getOrderErrorMessage(new MinSumNotMetError(1000));
    expect(message.description).toContain('1000');
  });

  it('ServiceUnavailable имеет понятный заголовок', () => {
    expect(getOrderErrorMessage(new ServiceUnavailableError()).title).toBe(
      'Сервис недоступен',
    );
  });

  it('неизвестная ошибка обрабатывается как fallback', () => {
    expect(getOrderErrorMessage(new Error('boom')).title).toBe('Что-то пошло не так');
  });
});
