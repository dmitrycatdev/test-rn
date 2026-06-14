import { CartStore } from '../src/stores/CartStore';
import { storage } from '../src/services/storage';
import { Product } from '../src/models/types';

const makeProduct = (over: Partial<Product> = {}): Product => ({
  id: 'p1',
  name: 'Товар',
  price: 600,
  stock: 10,
  category: 'Категория',
  ...over,
});

beforeEach(() => {
  storage.clearAll();
});

describe('CartStore', () => {
  it('повторное добавление увеличивает количество', () => {
    const cart = new CartStore();
    const product = makeProduct();
    cart.addItem(product);
    cart.addItem(product);
    expect(cart.getQuantity('p1')).toBe(2);
    expect(cart.itemCount).toBe(2);
  });

  it('decrement до нуля удаляет позицию', () => {
    const cart = new CartStore();
    cart.addItem(makeProduct());
    cart.decrement('p1');
    expect(cart.findItem('p1')).toBeUndefined();
    expect(cart.isEmpty).toBe(true);
  });

  it('total суммирует все позиции, selectedTotal — только выбранные', () => {
    const cart = new CartStore();
    cart.addItem(makeProduct({ id: 'a', price: 600 }));
    cart.addItem(makeProduct({ id: 'b', price: 500 }));
    expect(cart.total).toBe(1100);

    cart.toggleSelected('b');
    expect(cart.selectedTotal).toBe(600);
    expect(cart.total).toBe(1100);
  });

  it('canCheckout на границе минимальной суммы', () => {
    const below = new CartStore();
    below.addItem(makeProduct({ id: 'a', price: 999 }));
    expect(below.canCheckout).toBe(false);

    const exact = new CartStore();
    exact.addItem(makeProduct({ id: 'a', price: 500 }));
    exact.addItem(makeProduct({ id: 'a', price: 500 })); // тот же id -> qty 2 -> 1000
    expect(exact.selectedTotal).toBe(1000);
    expect(exact.canCheckout).toBe(true);

    const above = new CartStore();
    above.addItem(makeProduct({ id: 'a', price: 1001 }));
    expect(above.canCheckout).toBe(true);
  });

  it('без выбранных позиций оформление недоступно', () => {
    const cart = new CartStore();
    cart.addItem(makeProduct({ id: 'a', price: 2000 }));
    cart.deselectAll();
    expect(cart.canCheckout).toBe(false);
  });

  it('removeSelected убирает только выбранные позиции', () => {
    const cart = new CartStore();
    cart.addItem(makeProduct({ id: 'a', price: 600 }));
    cart.addItem(makeProduct({ id: 'b', price: 700 }));
    cart.toggleSelected('b'); // b снят
    cart.removeSelected();
    expect(cart.findItem('a')).toBeUndefined();
    expect(cart.findItem('b')).toBeDefined();
  });
});
