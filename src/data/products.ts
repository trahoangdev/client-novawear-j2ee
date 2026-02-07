import hoodieImg from "@/assets/product-hoodie-1.jpg";
import bagImg from "@/assets/product-bag.jpg";
import sunglassesImg from "@/assets/product-sunglasses.jpg";
import poloImg from "@/assets/product-polo.jpg";
import jacketImg from "@/assets/product-jacket.jpg";
import tshirtImg from "@/assets/product-tshirt.jpg";

import { Product, Category, Review } from "@/types/product";

export const categories: Category[] = [
  { id: "1", name: "Men", slug: "men" },
  { id: "2", name: "Women", slug: "women" },
  { id: "3", name: "Children", slug: "children" },
  { id: "4", name: "Brands", slug: "brands" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Loose Fit Hoodie",
    price: 624750,
    category: "Man Fashion",
    categorySlug: "men",
    image: hoodieImg,
    images: [hoodieImg, hoodieImg, hoodieImg],
    rating: 4.5,
    reviewCount: 50,
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Loose-fit sweatshirt hoodie in medium weight cotton-blend fabric with a generous, but not oversized silhouette. Jersey-lined, drawstring hood, dropped shoulders, long sleeves, and a kangaroo pocket. Wide ribbing at cuffs and hem. Soft, brushed inside.",
    inStock: true,
    discount: 50,
  },
  {
    id: "2",
    name: "Leather Bag",
    price: 3750000,
    category: "Accessories",
    categorySlug: "brands",
    image: bagImg,
    images: [bagImg],
    rating: 4.8,
    reviewCount: 32,
    sizes: ["S"],
    description: "Premium leather duffle bag with reinforced stitching and adjustable shoulder strap. Perfect for weekend getaways.",
    inStock: true,
  },
  {
    id: "3",
    name: "Designer Sunglasses",
    price: 9975000,
    category: "Accessories",
    categorySlug: "brands",
    image: sunglassesImg,
    images: [sunglassesImg],
    rating: 4.2,
    reviewCount: 18,
    sizes: ["S"],
    description: "Luxury designer sunglasses with UV protection and titanium frame.",
    inStock: true,
  },
  {
    id: "4",
    name: "Polo with Contrast Trims",
    price: 5300000,
    originalPrice: 6050000,
    category: "Man Fashion",
    categorySlug: "men",
    image: poloImg,
    images: [poloImg],
    rating: 4.0,
    reviewCount: 24,
    sizes: ["S", "M", "L", "XL"],
    description: "Classic polo shirt with contrast trim details. Made from premium cotton.",
    inStock: true,
    discount: 20,
  },
  {
    id: "5",
    name: "Striped Jacket",
    price: 120.00,
    originalPrice: 160.00,
    category: "Man Fashion",
    categorySlug: "men",
    image: jacketImg,
    images: [jacketImg],
    rating: 5.0,
    reviewCount: 12,
    sizes: ["S", "M", "L"],
    description: "Modern striped blazer jacket for a sharp, professional look.",
    inStock: true,
    discount: 25,
  },
  {
    id: "6",
    name: "Gradient Graphic T-shirt",
    price: 3625000,
    category: "Man Fashion",
    categorySlug: "men",
    image: tshirtImg,
    images: [tshirtImg],
    rating: 3.5,
    reviewCount: 8,
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Casual graphic t-shirt with unique gradient print design.",
    inStock: true,
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    productId: "1",
    userName: "Alex Mathio",
    rating: 5,
    comment: "Novawear's dedication to sustainability and ethical practices resonates strongly with today's consumers, positioning the brand as a responsible choice in the fashion world.",
    date: "13 Oct 2024",
  },
  {
    id: "2",
    productId: "1",
    userName: "Sarah Kim",
    rating: 4,
    comment: "Great quality hoodie! The fit is exactly as described and the material feels premium.",
    date: "10 Oct 2024",
  },
  {
    id: "3",
    productId: "1",
    userName: "Mike Johnson",
    rating: 5,
    comment: "Best hoodie I've ever owned. Super comfortable and stylish.",
    date: "8 Oct 2024",
  },
];
