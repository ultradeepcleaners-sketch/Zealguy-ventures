import { Product, Brand, Review, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'hp-omen-gaming',
    name: 'HP OMEN Gaming Laptop',
    category: 'laptops',
    price: 10800,
    rating: 5.0,
    reviewCount: 38,
    image: '/src/assets/images/hp_omen_laptop_1784632870551.jpg',
    description: 'The HP OMEN Gaming Laptop is engineered for elite gamers. Featuring a powerful AMD Ryzen 7 processor and AMD Radeon RX 6600M graphics, it handles the most demanding AAA games with incredible ease, backed by the cutting-edge OMEN Tempest Cooling system.',
    features: [
      'Ryzen 7 high-performance processor',
      'Radeon RX 6600M 8GB VRAM graphics',
      'OMEN Tempest Cooling technology',
      'Premium metal chassis design'
    ],
    specs: {
      'Processor': 'AMD Ryzen 7 5800H (8 Cores, up to 4.4GHz)',
      'Memory': '16GB DDR4 RAM (3200MHz)',
      'Storage': '1TB NVMe PCIe M.2 SSD',
      'Graphics': 'AMD Radeon RX 6600M 8GB GDDR6',
      'Display': '15.6" FHD (1920x1080) 144Hz, IPS, Micro-edge',
      'OS': 'Windows 11 Home Pro Active'
    },
    isNew: true,
    isHot: true
  },
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    category: 'smartphones',
    price: 18500,
    rating: 5.0,
    reviewCount: 52,
    image: '/src/assets/images/iphone_15_pro_max_1784632884061.jpg',
    description: 'Forged in aerospace-grade titanium, the iPhone 15 Pro Max features the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever with a 5x optical telephoto lens.',
    features: [
      'Aerospace-grade titanium design',
      'A17 Pro chip with 6-core GPU',
      'Advanced 48MP main camera system with 5x zoom',
      'Customizable Action button and USB-C speed'
    ],
    specs: {
      'Processor': 'Apple A17 Pro (3nm architecture)',
      'Memory': '8GB RAM',
      'Storage': '256GB NVMe (512GB & 1TB available)',
      'Display': '6.7" Super Retina XDR OLED, 120Hz ProMotion',
      'Camera': '48MP Main + 12MP Telephoto (5x) + 12MP Ultra-wide',
      'Battery': '4441 mAh with 25W fast charging'
    },
    isHot: true
  },
  {
    id: 'samsung-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    category: 'smartphones',
    price: 19200,
    rating: 5.0,
    reviewCount: 41,
    image: '/src/assets/images/samsung_s25_ultra_1784632898721.jpg',
    description: 'Welcome to the era of ultra. The Samsung Galaxy S25 Ultra redefines mobile computing with the Qualcomm Snapdragon 8 Gen 4 processor, an upgraded titanium armor casing, fully embedded S Pen stylus, and the state-of-the-art 200MP Quad-Telephoto camera.',
    features: [
      'Premium Titanium design with Corning Gorilla Armor',
      'Advanced Snapdragon 8 Gen 4 with next-gen NPU',
      'Integrated S Pen stylus with low-latency responsiveness',
      '200MP main camera with 100x Space Zoom'
    ],
    specs: {
      'Processor': 'Snapdragon 8 Gen 4 (Custom CPU cores)',
      'Memory': '12GB LPDDR5X RAM',
      'Storage': '512GB UFS 4.0 storage',
      'Display': '6.8" Dynamic AMOLED 2X, QHD+, 120Hz, 2600 nits',
      'Camera': '200MP Main + 50MP Periscope + 50MP Tele + 50MP Ultra-wide',
      'OS': 'Android 15 with One UI 7.1'
    },
    isNew: true
  },
  {
    id: 'dell-xps-15',
    name: 'Dell XPS 15 9530 Creator',
    category: 'laptops',
    price: 14500,
    rating: 4.8,
    reviewCount: 19,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600',
    description: 'The Dell XPS 15 is the perfect balance of power and portability for creative professionals. Boasting a beautiful 3.5K OLED InfinityEdge display and NVIDIA GeForce RTX 4050 graphics, it is ready to execute video editing, coding, and designing seamlessly.',
    features: [
      '13th Gen Intel Core i7 processor',
      'Beautiful 3.5K OLED InfinityEdge touch screen',
      'CNC machined aluminum and carbon fiber palm rest',
      'Studio quality audio with Quad-speaker design'
    ],
    specs: {
      'Processor': 'Intel Core i7-13700H (14 Cores, up to 5.0GHz)',
      'Memory': '16GB DDR5 RAM (4800MHz)',
      'Storage': '512GB PCIe Gen4 NVMe SSD',
      'Graphics': 'NVIDIA GeForce RTX 4050 6GB GDDR6',
      'Display': '15.6" OLED 3.5K (3456x2160) Touch Display',
      'OS': 'Windows 11 Pro'
    }
  },
  {
    id: 'jbl-charge-5',
    name: 'JBL Charge 5 Waterproof Speaker',
    category: 'accessories',
    price: 2100,
    rating: 4.9,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600',
    description: 'Take the party with you no matter what the weather is. The JBL Charge 5 speaker delivers bold JBL Original Pro Sound, with its optimized long excursion driver, separate tweeter and dual pumping JBL bass radiators. Up to 20 hours of playtime and a handy powerbank to keep your devices charged.',
    features: [
      'Bold JBL Original Pro Sound with immense bass',
      'Up to 20 hours of battery playtime',
      'IP67 waterproof and dustproof design',
      'Built-in powerbank to charge smartphones'
    ],
    specs: {
      'Output Power': '30W RMS Woofer, 10W RMS Tweeter',
      'Bluetooth': 'Version 5.1',
      'Battery Type': 'Li-ion polymer 27 Wh (equivalent to 3.6 V/7500 mAh)',
      'Dimensions': '22.3 x 9.6 x 9.4 cm',
      'Weight': '0.96 kg'
    },
    isHot: true
  },
  {
    id: 'logitech-g-pro-superlight',
    name: 'Logitech G Pro X Superlight 2',
    category: 'accessories',
    price: 1400,
    rating: 4.9,
    reviewCount: 31,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=600',
    description: 'The world’s favorite championship gaming mouse, refined to be lighter, faster, and more precise. Powered by LIGHTSPEED wireless tech and the HERO 25K Sensor, it weighs less than 60 grams and is optimized for the world’s top esports professionals.',
    features: [
      'Extremely lightweight design (under 60g)',
      'HERO 2 sensor with up to 32,000 DPI accuracy',
      'LIGHTFORCE hybrid switches combining speed and feel',
      'Up to 95 hours of continuous battery life'
    ],
    specs: {
      'Sensor': 'HERO 2 Precision Sensor',
      'Resolution': '100 – 32,000 DPI',
      'Report Rate': '2000Hz (0.5ms)',
      'Battery Life': 'Up to 95 Hours (constant motion)',
      'Weight': '58 g'
    },
    isNew: true
  }
];

export const BRANDS: Brand[] = [
  { name: 'Apple', logoText: '', logoSub: 'Apple Store' },
  { name: 'Samsung', logoText: 'SAMSUNG', logoSub: 'Galaxy authorized' },
  { name: 'HP', logoText: 'hp', logoSub: 'Omen & Elite partner' },
  { name: 'Dell', logoText: 'DELL', logoSub: 'XPS Premium' },
  { name: 'Lenovo', logoText: 'lenovo', logoSub: 'ThinkPad Center' },
  { name: 'Asus', logoText: 'ASUS', logoSub: 'ROG Gaming' },
  { name: 'Logitech', logoText: 'logitech', logoSub: 'Pro Accessories' },
  { name: 'JBL', logoText: 'JBL', logoSub: 'Harman Audio' }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Michael A.',
    rating: 5,
    comment: 'Excellent customer service. My laptop was repaired the same day. The hinge replacement feels original and solid. 100% recommended!',
    date: '2026-07-10',
    device: 'HP Omen Laptop Repair'
  },
  {
    id: 'rev-2',
    name: 'Sarah K.',
    rating: 5,
    comment: 'Original phones and fair prices. Picked up an iPhone 15 Pro Max, battery life is at 100% and it looks brand new. Best in Accra!',
    date: '2026-07-15',
    device: 'iPhone 15 Pro Max'
  },
  {
    id: 'rev-3',
    name: 'Ebenezer O.',
    rating: 5,
    comment: 'The data recovery service saved my master’s thesis! I thought my external hard drive was dead forever. Fast and extremely professional troubleshooting.',
    date: '2026-07-19',
    device: 'External HDD Data Recovery'
  },
  {
    id: 'rev-4',
    name: 'Amma B.',
    rating: 5,
    comment: 'Professional staff and quick feedback. Hooked me up with a brand new original Samsung charger and case. Immortal is my go-to shop now.',
    date: '2026-07-20',
    device: 'Samsung Accessories'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How to Choose the Best Laptop for Your Needs in Ghana (2026)',
    excerpt: 'Whether you are an engineering student in KNUST, a graphics designer in Osu, or a hardcore gamer, here is what you must check before spending your GH₵.',
    date: 'July 18, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    author: 'Emmanuel Kwame'
  },
  {
    id: 'blog-2',
    title: '5 Signs Your Phone Needs Urgent Motherboard Repair',
    excerpt: 'Random restarts? Excessive heating while idle? Learn to identify motherboard issues before they cause total data loss on your premium device.',
    date: 'July 14, 2026',
    readTime: '4 min read',
    image: '/src/assets/images/repair_service_banner_1784632915731.jpg',
    author: 'Tech Repair Specialist'
  }
];

export const REPAIR_SERVICES = [
  {
    id: 'rep-phone',
    name: 'Phone Repairs',
    icon: 'Smartphone',
    description: 'Expert screen replacements, charging port fixes, battery upgrades, and audio issue resolutions for iPhones & Samsung flagships.'
  },
  {
    id: 'rep-laptop',
    name: 'Laptop Repairs',
    icon: 'Laptop',
    description: 'Fast repair services for HP, Dell, Lenovo, and MacBook. Keyboard swaps, SSD/RAM upgrades, fan replacements, and thermal repasting.'
  },
  {
    id: 'rep-mobo',
    name: 'Motherboard Troubleshooting',
    icon: 'Cpu',
    description: 'Micro-soldering, IC chip replacement, short circuit tracking, and power management repair of dead or water-damaged logic boards.'
  },
  {
    id: 'rep-os',
    name: 'Operating System Installation',
    icon: 'Layers',
    description: 'Official Windows 10/11 & macOS installations, malware clean-up, driver optimization, and application licensing configuration.'
  },
  {
    id: 'rep-hinge',
    name: 'Laptop Hinge Repair',
    icon: 'Wrench',
    description: 'Structural repair, screen bezel reinforcing, and metal backplate repair for broken laptop hinges and cracked frames.'
  },
  {
    id: 'rep-data',
    name: 'Data Recovery',
    icon: 'Database',
    description: 'Extracting valuable files, photos, and databases from failed hard drives, formatted solid-state drives, or dead smartphones safely.'
  },
  {
    id: 'rep-screen',
    name: 'Screen Replacement',
    icon: 'MonitorCheck',
    description: 'Premium-grade LCD/OLED panel replacements with active multi-touch restoration and color calibration.'
  }
];
