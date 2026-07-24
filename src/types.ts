export interface Product {
  id: string;
  name: string;
  category: 'smartphones' | 'laptops' | 'accessories' | 'repairs';
  price: number; // in GH₵
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  isNew?: boolean;
  isHot?: boolean;
  originalPrice?: number;
}

export interface Brand {
  name: string;
  logoText: string;
  logoSub?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  device?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedStorage?: string;
}

export interface RepairBooking {
  id: string;
  deviceName: string;
  deviceType: 'phone' | 'laptop' | 'other';
  issueType: string;
  description: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  preferredDate: string;
  bookingTime: string;
  estimatedCost: string;
  status: 'pending' | 'confirmed';
}
