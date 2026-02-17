
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Madagascar Vanilla Latte',
    description: 'Double shot of our house espresso, steamed milk, and pure Madagascar vanilla bean syrup.',
    price: '$6.50',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '2',
    name: 'Cloud Cap Cappuccino',
    description: 'A classic cappuccino topped with thick, velvet-like microfoam and a dusting of dark chocolate.',
    price: '$5.25',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '3',
    name: 'Almond Pistachio Croissant',
    description: 'Flaky, buttery pastry filled with almond cream and topped with crushed roasted pistachios.',
    price: '$4.75',
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '4',
    name: 'Avocado Tartine',
    description: 'Sourdough toast, smashed hass avocado, radish, microgreens, and a drizzle of chili oil.',
    price: '$12.00',
    category: 'brunch',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '5',
    name: 'Wildberry Galette',
    description: 'Rustic open-faced tart filled with seasonal wild berries and a hint of lemon zest.',
    price: '$5.50',
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '6',
    name: 'Smoked Salmon Bagel',
    description: 'Everything bagel, cream cheese, capers, red onion, and premium smoked Atlantic salmon.',
    price: '$14.50',
    category: 'brunch',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80'
  }
];

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Visit Us' }
];
