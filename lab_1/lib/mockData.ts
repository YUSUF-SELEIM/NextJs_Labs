export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rate: number;
  createdAt: string;
}

export const initialProducts: Product[] = [
  {
    id: 'p1',
    name: 'Wireless Headphones Pro',
    price: 89.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    rate: 4.8,
    createdAt: '2026-06-01',
  },
  {
    id: 'p2',
    name: 'Organic Cotton T-Shirt',
    price: 24.50,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    rate: 4.2,
    createdAt: '2026-06-03',
  },
  {
    id: 'p3',
    name: 'The Art of JavaScript',
    price: 39.99,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=300&fit=crop',
    rate: 4.9,
    createdAt: '2026-06-05',
  },
  {
    id: 'p4',
    name: 'Ceramic Coffee Mug Set',
    price: 18.75,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300&h=300&fit=crop',
    rate: 4.5,
    createdAt: '2026-06-07',
  },
  {
    id: 'p5',
    name: 'Mechanical Keyboard RGB',
    price: 129.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33d5e4d1?w=300&h=300&fit=crop',
    rate: 4.7,
    createdAt: '2026-06-09',
  },
  {
    id: 'p6',
    name: 'Wool Blend Beanie',
    price: 15.00,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=300&h=300&fit=crop',
    rate: 4.0,
    createdAt: '2026-06-11',
  },
  {
    id: 'p7',
    name: 'Clean Code: A Handbook',
    price: 45.99,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop',
    rate: 4.9,
    createdAt: '2026-06-13',
  },
  {
    id: 'p8',
    name: 'Smart LED Floor Lamp',
    price: 67.50,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop',
    rate: 4.3,
    createdAt: '2026-06-15',
  },
];

export const mockQuotes = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Innovation distinguishes between a leader and a follower.', author: 'Steve Jobs' },
  { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
];