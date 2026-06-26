export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  original: number;
  rating: number;
  reviews: number;
  category: string;
  img: string;
  prime: boolean;
  badge?: string;
  discount?: number;
  description?: string;
  features?: string[];
  colors?: string[];
  sizes?: string[];
  seller?: string;
}
