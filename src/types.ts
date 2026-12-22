export type ProductCategory =
  | 'Cakes'
  | 'Pastries'
  | 'Brownies'
  | 'Cookies'
  | 'Cupcakes'
  | 'Donuts'
  | 'Cheesecakes'
  | 'Chocolates'
  | 'Breads'
  | 'Desserts'
  | 'Beverages'
  | 'Hampers';

export type FilterCategory = 'All' | ProductCategory;

export type SortOption = 'popular' | 'price-asc' | 'price-desc';

export type PageView = 'home' | 'menu' | 'blog';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  popularity: number;
  eggless: boolean;
  isBestSeller?: boolean;
  featuredLabel?: string;
  desc: string;
  ingredients: string;
  image: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface CategoryTile {
  id: ProductCategory;
  label: string;
  iconName:
    | 'cake'
    | 'cupcake'
    | 'brownie'
    | 'pastry'
    | 'cookie'
    | 'donut'
    | 'cheesecake'
    | 'chocolate'
    | 'bread'
    | 'dessert'
    | 'beverage'
    | 'hamper';
}

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  body: string[];
  chefTip: string;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  placedAt: string;
}
