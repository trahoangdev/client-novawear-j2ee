export interface Product {
  id: number | string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryName?: string;
  categoryId?: number;
  categorySlug?: string;
  image: string;
  imageUrls?: string[];
  images?: string[];
  rating?: number;
  reviewCount?: number;
  sizes?: string[];
  description?: string;
  inStock?: boolean;
  stock?: number;
  discount?: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}
