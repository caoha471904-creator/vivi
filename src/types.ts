export type ProductCategory =
  | 'Tất cả'
  | 'Ví dài cầm tay'
  | 'Ví gập mini'
  | 'Ví đựng thẻ'
  | 'Chăm sóc da';

export interface LeatherColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'Tất cả'>;
  price: number;
  image: string;
  tag?: string;
  leatherType: string;
  dimensions: string;
  capacity: string;
  craftsmanship: string;
  description: string;
  colors: LeatherColor[];
  careTip: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  selectedColor: LeatherColor;
  monogram?: string;
  quantity: number;
}

export type BlogCategory =
  | 'Tất cả'
  | 'Xử lý sự cố'
  | 'Dưỡng da định kỳ'
  | 'Kiến thức chất liệu';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'Tất cả'>;
  readTime: string;
  publishedAt: string;
  author: string;
  featured?: boolean;
  image?: string;
  relatedProductId?: string;
  sections: BlogSection[];
  quickChecklist: string[];
}

export type LeatherCareType = 'veg-tan' | 'epsom' | 'pull-up';
export type LeatherIssueType = 'water' | 'dry' | 'mold' | 'stain';

export interface CareGuidance {
  title: string;
  urgency: string;
  summary: string;
  steps: string[];
  avoid: string;
}

export interface OrderReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'cod' | 'bank';
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  createdAt: string;
}
