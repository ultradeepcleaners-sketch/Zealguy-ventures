import { Product, Review, BlogPost, CartItem, RepairBooking } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS, REVIEWS as INITIAL_REVIEWS } from '../data';

// Define Extended Types for Admin Panel
export interface AdminProduct extends Product {
  brand: string;
  discountPrice?: number;
  stock: number;
  SKU: string;
  images: string[];
  isFeatured?: boolean;
  collectionIds?: string[];
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  productIds: string[];
  isFeaturedOnHome: boolean;
}

export interface Order {
  id: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  items: {
    product: Product;
    quantity: number;
    selectedColor?: string;
    selectedStorage?: string;
  }[];
  total: number;
  shippingFee: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalSpent: number;
  ordersCount: number;
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  logoText: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  currency: string;
  shippingFee: number;
  socialFacebook: string;
  socialTwitter: string;
  socialInstagram: string;
}

// Key constants for localStorage
const KEYS = {
  PRODUCTS: 'immortal_products',
  ORDERS: 'immortal_orders',
  CUSTOMERS: 'immortal_customers',
  COLLECTIONS: 'immortal_collections',
  SETTINGS: 'immortal_settings',
  REVIEWS: 'immortal_reviews',
};

// Initial Seed Data Generators
const getInitialSettings = (): StoreSettings => ({
  storeName: 'Immortal Electronics',
  logoText: 'IMMORTAL ELECTRONICS',
  contactPhone: '+233 54 795 6875',
  contactEmail: 'support@immortal.com',
  address: 'Spintex Road, Accra, Ghana',
  currency: 'GH₵',
  shippingFee: 50,
  socialFacebook: 'https://facebook.com/immortalelectronics',
  socialTwitter: 'https://twitter.com/immortalelectronics',
  socialInstagram: 'https://instagram.com/immortalelectronics',
});

const getInitialCollections = (): Collection[] => [
  {
    id: 'col-new-arrivals',
    name: 'New Arrivals',
    description: 'Hot out of the shipping container! Fully certified.',
    productIds: ['hp-omen-gaming', 'samsung-s25-ultra', 'logitech-g-pro-superlight'],
    isFeaturedOnHome: true,
  },
  {
    id: 'col-best-sellers',
    name: 'Best Sellers',
    description: 'Accra\'s most purchased and loved devices of the year.',
    productIds: ['iphone-15-pro-max', 'jbl-charge-5', 'dell-xps-15'],
    isFeaturedOnHome: true,
  },
  {
    id: 'col-clearance',
    name: 'Mega Clearance Deal',
    description: 'Limited high-performance laptops and phones at custom prices.',
    productIds: ['dell-xps-15', 'hp-omen-gaming'],
    isFeaturedOnHome: false,
  }
];

const getInitialProducts = (): AdminProduct[] => {
  return INITIAL_PRODUCTS.map((p, idx) => ({
    ...p,
    brand: p.id.includes('iphone') ? 'Apple' : p.id.includes('samsung') ? 'Samsung' : p.id.includes('hp') ? 'HP' : p.id.includes('dell') ? 'Dell' : p.id.includes('jbl') ? 'JBL' : p.id.includes('logitech') ? 'Logitech' : 'Generic',
    stock: idx % 2 === 0 ? 3 : 15, // Provide some low stock ones (stock = 3) to trigger alerts!
    SKU: `IMM-${p.category.substring(0, 3).toUpperCase()}-${idx + 1001}`,
    images: [p.image],
    isFeatured: idx < 4,
    collectionIds: idx < 3 ? ['col-new-arrivals'] : ['col-best-sellers'],
  }));
};

const getInitialCustomers = (): Customer[] => [
  {
    id: 'cust-1',
    name: 'Prince Boateng',
    phone: '+233 24 555 1234',
    email: 'prince.boateng@gmail.com',
    address: 'East Legon, Accra',
    totalSpent: 19200,
    ordersCount: 1,
    status: 'active',
    createdAt: '2026-06-01',
  },
  {
    id: 'cust-2',
    name: 'Naa Adjeley',
    phone: '+233 50 888 7766',
    email: 'naa.adjeley@outlook.com',
    address: 'Osu Oxford Street, Accra',
    totalSpent: 18500,
    ordersCount: 1,
    status: 'active',
    createdAt: '2026-06-15',
  },
  {
    id: 'cust-3',
    name: 'Kofi Mensah',
    phone: '+233 27 123 4567',
    email: 'kofi.mensah@yahoo.com',
    address: 'Tema Community 6, Greater Accra',
    totalSpent: 3500,
    ordersCount: 2,
    status: 'active',
    createdAt: '2026-07-02',
  },
  {
    id: 'cust-4',
    name: 'Abena Osei',
    phone: '+233 54 999 8888',
    email: 'abena.osei@gmail.com',
    address: 'Kumasi, Ashanti Region',
    totalSpent: 0,
    ordersCount: 0,
    status: 'active',
    createdAt: '2026-07-10',
  }
];

const getInitialOrders = (): Order[] => [
  {
    id: 'IMM-ORD-1001',
    customer: {
      name: 'Prince Boateng',
      phone: '+233 24 555 1234',
      email: 'prince.boateng@gmail.com',
      address: 'East Legon, Accra',
    },
    items: [
      {
        product: INITIAL_PRODUCTS[2], // Samsung Galaxy S25 Ultra
        quantity: 1,
      }
    ],
    total: 19200,
    shippingFee: 50,
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    createdAt: '2026-07-05T14:32:00Z',
  },
  {
    id: 'IMM-ORD-1002',
    customer: {
      name: 'Naa Adjeley',
      phone: '+233 50 888 7766',
      email: 'naa.adjeley@outlook.com',
      address: 'Osu Oxford Street, Accra',
    },
    items: [
      {
        product: INITIAL_PRODUCTS[1], // iPhone 15 Pro Max
        quantity: 1,
      }
    ],
    total: 18500,
    shippingFee: 50,
    paymentStatus: 'paid',
    orderStatus: 'shipped',
    createdAt: '2026-07-12T09:15:00Z',
  },
  {
    id: 'IMM-ORD-1003',
    customer: {
      name: 'Kofi Mensah',
      phone: '+233 27 123 4567',
      email: 'kofi.mensah@yahoo.com',
      address: 'Tema Community 6, Greater Accra',
    },
    items: [
      {
        product: INITIAL_PRODUCTS[4], // JBL Charge 5
        quantity: 1,
      }
    ],
    total: 2100,
    shippingFee: 50,
    paymentStatus: 'paid',
    orderStatus: 'processing',
    createdAt: '2026-07-19T11:45:00Z',
  },
  {
    id: 'IMM-ORD-1004',
    customer: {
      name: 'Kofi Mensah',
      phone: '+233 27 123 4567',
      email: 'kofi.mensah@yahoo.com',
      address: 'Tema Community 6, Greater Accra',
    },
    items: [
      {
        product: INITIAL_PRODUCTS[5], // Logitech mouse
        quantity: 1,
      }
    ],
    total: 1400,
    shippingFee: 50,
    paymentStatus: 'pending',
    orderStatus: 'pending',
    createdAt: '2026-07-20T16:00:00Z',
  }
];

// Helper Functions
const getLocalStorageItem = <T>(key: string, initialValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  } catch (error) {
    console.error(`Error reading key ${key} from localStorage`, error);
    return initialValue;
  }
};

const setLocalStorageItem = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing key ${key} to localStorage`, error);
  }
};

// Database class
export class StoreDB {
  static getProducts(): AdminProduct[] {
    const defaultProducts = getInitialProducts();
    const stored = getLocalStorageItem<AdminProduct[]>(KEYS.PRODUCTS, defaultProducts);
    // Sync if somehow empty
    if (stored.length === 0 && defaultProducts.length > 0) {
      this.saveProducts(defaultProducts);
      return defaultProducts;
    }
    return stored;
  }

  static saveProducts(products: AdminProduct[]): void {
    setLocalStorageItem(KEYS.PRODUCTS, products);
  }

  static getOrders(): Order[] {
    return getLocalStorageItem<Order[]>(KEYS.ORDERS, getInitialOrders());
  }

  static saveOrders(orders: Order[]): void {
    setLocalStorageItem(KEYS.ORDERS, orders);
  }

  static getCustomers(): Customer[] {
    return getLocalStorageItem<Customer[]>(KEYS.CUSTOMERS, getInitialCustomers());
  }

  static saveCustomers(customers: Customer[]): void {
    setLocalStorageItem(KEYS.CUSTOMERS, customers);
  }

  static getCollections(): Collection[] {
    return getLocalStorageItem<Collection[]>(KEYS.COLLECTIONS, getInitialCollections());
  }

  static saveCollections(collections: Collection[]): void {
    setLocalStorageItem(KEYS.COLLECTIONS, collections);
  }

  static getSettings(): StoreSettings {
    return getLocalStorageItem<StoreSettings>(KEYS.SETTINGS, getInitialSettings());
  }

  static saveSettings(settings: StoreSettings): void {
    setLocalStorageItem(KEYS.SETTINGS, settings);
  }

  static getReviews(): Review[] {
    return getLocalStorageItem<Review[]>(KEYS.REVIEWS, INITIAL_REVIEWS);
  }

  static saveReviews(reviews: Review[]): void {
    setLocalStorageItem(KEYS.REVIEWS, reviews);
  }

  // Business Logic operations
  static createOrder(orderData: Omit<Order, 'id' | 'createdAt'>): Order {
    const orders = this.getOrders();
    const newId = `IMM-ORD-${1000 + orders.length + 1}`;
    const newOrder: Order = {
      ...orderData,
      id: newId,
      createdAt: new Date().toISOString(),
    };
    orders.unshift(newOrder);
    this.saveOrders(orders);

    // Update or add customer profile
    this.updateCustomerProfileOnNewOrder(orderData);

    // Deduct inventory
    this.deductInventoryForOrder(orderData);

    return newOrder;
  }

  static updateCustomerProfileOnNewOrder(orderData: Omit<Order, 'id' | 'createdAt'>): void {
    const customers = this.getCustomers();
    const existing = customers.find(
      (c) => c.phone === orderData.customer.phone || c.email.toLowerCase() === orderData.customer.email.toLowerCase()
    );

    if (existing) {
      existing.totalSpent += orderData.total;
      existing.ordersCount += 1;
      existing.address = orderData.customer.address; // update with latest
    } else {
      const newCust: Customer = {
        id: `cust-${Date.now()}`,
        name: orderData.customer.name,
        phone: orderData.customer.phone,
        email: orderData.customer.email,
        address: orderData.customer.address,
        totalSpent: orderData.total,
        ordersCount: 1,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
      };
      customers.push(newCust);
    }
    this.saveCustomers(customers);
  }

  static deductInventoryForOrder(orderData: Omit<Order, 'id' | 'createdAt'>): void {
    const products = this.getProducts();
    orderData.items.forEach((item) => {
      const prod = products.find((p) => p.id === item.product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });
    this.saveProducts(products);
  }
}
