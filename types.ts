
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'coffee' | 'pastry' | 'brunch';
  image: string;
}

export interface AIPairing {
  item: string;
  reason: string;
  note: string;
}

export interface SectionRef {
  id: string;
  label: string;
}
