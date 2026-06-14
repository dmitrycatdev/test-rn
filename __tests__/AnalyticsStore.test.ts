import { runInAction } from 'mobx';
import { AnalyticsStore } from '../src/stores/AnalyticsStore';
import { CartStore } from '../src/stores/CartStore';
import { AnalyticsProvider } from '../src/services/analytics';
import { storage } from '../src/services/storage';
import { AnalyticsEvent } from '../src/models/types';

const makeEvent = (): AnalyticsEvent => ({
  id: 'e1',
  type: 'cart_changed',
  timestamp: 1,
  items: [{ productId: 'a', name: 'A', quantity: 1, price: 600 }],
  options: ['leave_at_door'],
  total: 600,
});

beforeEach(() => {
  storage.clearAll();
});

describe('AnalyticsStore', () => {
  it('успешная отправка очищает очередь и фиксирует success', async () => {
    const provider: AnalyticsProvider = {
      name: 'test',
      logEvent: jest.fn().mockResolvedValue(undefined),
    };
    const analytics = new AnalyticsStore(new CartStore(), [provider]);

    runInAction(() => analytics.queue.push(makeEvent()));
    await analytics.flush();

    expect(provider.logEvent).toHaveBeenCalledTimes(1);
    expect(analytics.pendingCount).toBe(0);
    expect(analytics.lastStatus).toBe('success');

    analytics.destroy();
  });

  it('при ошибке событие остаётся в очереди, повтор досылает', async () => {
    const provider: AnalyticsProvider = {
      name: 'test',
      logEvent: jest
        .fn()
        .mockRejectedValueOnce(new Error('network'))
        .mockResolvedValue(undefined),
    };
    const analytics = new AnalyticsStore(new CartStore(), [provider]);

    runInAction(() => analytics.queue.push(makeEvent()));
    await analytics.flush();

    expect(analytics.pendingCount).toBe(1);
    expect(analytics.lastStatus).toBe('error');

    // Повторная отправка (как кнопка "Повторить").
    await analytics.flush();

    expect(analytics.pendingCount).toBe(0);
    expect(analytics.lastStatus).toBe('success');

    analytics.destroy();
  });

  it('событие содержит полный перечень товаров и опций', () => {
    const cart = new CartStore();
    cart.addItem({ id: 'a', name: 'A', price: 600, stock: 5, category: 'c' });
    cart.toggleOption('leave_at_door');

    const analytics = new AnalyticsStore(cart, [
      { name: 'test', logEvent: jest.fn().mockResolvedValue(undefined) },
    ]);

    const event = analytics.buildEvent();
    expect(event.items).toHaveLength(1);
    expect(event.items[0]).toMatchObject({ productId: 'a', quantity: 1, price: 600 });
    expect(event.options).toContain('leave_at_door');
    expect(event.total).toBe(600);

    analytics.destroy();
  });
});
