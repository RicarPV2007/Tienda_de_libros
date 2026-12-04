export interface LibroInterface {
  id: number;
  name: string;
  author: string;
  price: number;
  description: string;
  image: string;
  wishlist?: boolean;
  section: number;
}
