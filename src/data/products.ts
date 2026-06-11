import { Product } from '../models/types';

const BRANDS = ['Пятерочка', 'Магнит', 'Дикси', 'ВкусВилл', 'Азбука Вкуса'];

interface CategorySpec {
  category: string;
  items: string[];
  price: [number, number];
}

const CATEGORIES: CategorySpec[] = [
  { category: 'Молочное', price: [45, 320], items: ['Молоко', 'Кефир', 'Йогурт', 'Сметана', 'Творог', 'Сыр', 'Масло сливочное', 'Ряженка'] },
  { category: 'Овощи и фрукты', price: [25, 450], items: ['Яблоки', 'Бананы', 'Помидоры', 'Огурцы', 'Картофель', 'Морковь', 'Апельсины', 'Виноград', 'Авокадо', 'Лимоны'] },
  { category: 'Бакалея', price: [30, 280], items: ['Гречка', 'Рис', 'Макароны', 'Сахар', 'Соль', 'Мука', 'Овсянка', 'Чечевица'] },
  { category: 'Напитки', price: [40, 600], items: ['Вода', 'Сок', 'Чай', 'Кофе', 'Лимонад', 'Морс', 'Энергетик'] },
  { category: 'Мясо и рыба', price: [180, 1500], items: ['Куриное филе', 'Говядина', 'Свинина', 'Фарш', 'Лосось', 'Креветки', 'Сельдь'] },
  { category: 'Снеки', price: [50, 400], items: ['Чипсы', 'Шоколад', 'Печенье', 'Орехи', 'Сухарики', 'Зефир', 'Мармелад'] },
  { category: 'Заморозка', price: [90, 700], items: ['Пельмени', 'Вареники', 'Мороженое', 'Овощная смесь', 'Пицца', 'Наггетсы'] },
  { category: 'Хлеб и выпечка', price: [25, 250], items: ['Батон', 'Хлеб ржаной', 'Булочка', 'Лаваш', 'Багет', 'Круассан'] },
];

function buildCatalog(count: number): Product[] {
  const products: Product[] = [];

  for (let i = 0; i < count; i += 1) {
    const cat = CATEGORIES[i % CATEGORIES.length];
    const item = cat.items[i % cat.items.length];
    const brand = BRANDS[i % BRANDS.length];
    const [min, max] = cat.price;
    const price = Math.round((min + ((i * 13) % (max - min + 1))) / 10) * 10;
    // у части товаров нулевой остаток, чтобы можно было воспроизвести ошибку склада
    const stock = i % 25 === 0 ? 0 : 10 + (i % 30);

    products.push({
      id: `p${i + 1}`,
      name: `${item} ${brand}`,
      price,
      stock,
      category: cat.category,
    });
  }

  return products;
}

export const PRODUCTS: Product[] = buildCatalog(1000);
