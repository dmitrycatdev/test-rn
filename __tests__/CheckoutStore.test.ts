import { CheckoutStore } from '../src/stores/CheckoutStore';
import { CartStore } from '../src/stores/CartStore';
import { Backend } from '../src/services/backend';
import { ServiceUnavailableError } from '../src/services/errors';
import { storage } from '../src/services/storage';

const cartWithTotal = (price: number): CartStore => {
  const cart = new CartStore();
  cart.addItem({ id: 'a', name: 'Товар', price, stock: 10, category: 'c' });
  return cart;
};

beforeEach(() => {
  storage.clearAll();
});

describe('CheckoutStore', () => {
  it('успешное оформление: статус success, выбранные позиции удалены', async () => {
    const cart = cartWithTotal(1200);
    const backend = {
      submitOrder: jest.fn().mockResolvedValue({ orderId: 'ord_1' }),
    } as unknown as Backend;
    const checkout = new CheckoutStore(cart, backend);

    const ok = await checkout.submit();

    expect(ok).toBe(true);
    expect(checkout.status).toBe('success');
    expect(checkout.lastOrderId).toBe('ord_1');
    expect(cart.isEmpty).toBe(true);
  });

  it('ниже минимума заказ не отправляется на бэкенд', async () => {
    const cart = cartWithTotal(500);
    const backend = { submitOrder: jest.fn() } as unknown as Backend;
    const checkout = new CheckoutStore(cart, backend);

    const ok = await checkout.submit();

    expect(ok).toBe(false);
    expect(backend.submitOrder).not.toHaveBeenCalled();
  });

  it('ошибка бэкенда переводит стор в состояние error', async () => {
    const cart = cartWithTotal(1500);
    const backend = {
      submitOrder: jest.fn().mockRejectedValue(new ServiceUnavailableError()),
    } as unknown as Backend;
    const checkout = new CheckoutStore(cart, backend);

    const ok = await checkout.submit();

    expect(ok).toBe(false);
    expect(checkout.status).toBe('error');
    expect(checkout.error).toBeInstanceOf(ServiceUnavailableError);
  });
});
