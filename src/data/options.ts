import { OrderOption } from '../models/types';

export const ORDER_OPTIONS: OrderOption[] = [
  { id: 'leave_at_door', label: 'Оставить у двери' },
  { id: 'call_on_delivery', label: 'Позвонить по доставке' },
  { id: 'no_contact', label: 'Бесконтактная доставка' },
  { id: 'bring_change', label: 'Привезти сдачу' },
  { id: 'eco_packaging', label: 'Эко-упаковка' },
];
