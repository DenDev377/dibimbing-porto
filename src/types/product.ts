export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  thumbnail: string;
  stock: number;
  brand?: string | null;
  tags?: string[];
}
