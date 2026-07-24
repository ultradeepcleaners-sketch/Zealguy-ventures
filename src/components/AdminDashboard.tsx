import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  Moon,
  Sun,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Users2,
  AlertTriangle,
  Upload,
  Check,
  X,
  Eye,
  RefreshCw,
  Search,
  Filter,
  CheckCircle,
  FileText,
  UserCheck,
  UserX,
  CreditCard,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Sliders,
  Maximize2,
  CheckSquare,
  Square,
  Globe,
  EyeOff,
  Zap,
  Layers,
  Tag,
  Smartphone,
  Laptop,
  Headphones,
  Flame,
  CheckCheck
} from 'lucide-react';
import { StoreDB, AdminProduct, Collection, Order, Customer, StoreSettings } from '../lib/db';
import { Review } from '../types';

interface AdminDashboardProps {
  onLogout: () => void;
  onRefreshStorefront: () => void;
}

export default function AdminDashboard({ onLogout, onRefreshStorefront }: AdminDashboardProps) {
  // Theme Toggle: true = dark mode, false = light mode (defaulting to dark mode for premium luxury style!)
  const [darkMode, setDarkMode] = useState(true);

  // Navigation Tab State
  const [activeTab, setActiveTab] = useState<'home' | 'products' | 'collections' | 'orders' | 'customers' | 'settings'>('home');

  // Database States
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  // Search/Filters in Tables
  const [productSearch, setProductSearch] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<string>('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [customerSearch, setCustomerSearch] = useState('');

  // Modals / Forms States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);

  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);

  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // Form Fields - Products
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodCategory, setProdCategory] = useState<'smartphones' | 'laptops' | 'accessories' | 'repairs'>('smartphones');
  const [prodBrand, setProdBrand] = useState('');
  const [prodPrice, setProdPrice] = useState(0);
  const [prodDiscountPrice, setProdDiscountPrice] = useState<string>('');
  const [prodStock, setProdStock] = useState(10);
  const [prodSKU, setProdSKU] = useState('');
  const [prodFeatured, setProdFeatured] = useState(false);
  const [prodIsNew, setProdIsNew] = useState(true);
  const [prodIsHot, setProdIsHot] = useState(false);
  const [prodImageFiles, setProdImageFiles] = useState<string[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);

  // Form Fields - Collections
  const [colName, setColName] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [colFeaturedHome, setColFeaturedHome] = useState(false);
  const [colProductIds, setColProductIds] = useState<string[]>([]);

  // Collections Bulk Actions & Templates State
  const [selectedCollectionIds, setSelectedCollectionIds] = useState<string[]>([]);
  const [collectionSearch, setCollectionSearch] = useState('');
  const [showTemplatesPanel, setShowTemplatesPanel] = useState(true);

  // Form Fields - Settings
  const [setStoreName, setSetStoreName] = useState('');
  const [setLogoText, setSetLogoText] = useState('');
  const [setPhone, setSetPhone] = useState('');
  const [setEmail, setSetEmail] = useState('');
  const [setAddress, setSetAddress] = useState('');
  const [setCurrency, setSetCurrency] = useState('');
  const [setShipping, setSetShipping] = useState(50);
  const [setFb, setSetFb] = useState('');
  const [setTw, setSetTw] = useState('');
  const [setInsta, setSetInsta] = useState('');

  // Loading/Notification toast states
  const [toastMsg, setToastMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Fetch all initial data
  useEffect(() => {
    loadDatabase();
  }, []);

  const loadDatabase = () => {
    const p = StoreDB.getProducts();
    const o = StoreDB.getOrders();
    const c = StoreDB.getCustomers();
    const col = StoreDB.getCollections();
    const s = StoreDB.getSettings();

    setProducts(p);
    setOrders(o);
    setCustomers(c);
    setCollections(col);
    setSettings(s);

    // Initialize settings forms
    if (s) {
      setSetStoreName(s.storeName);
      setSetLogoText(s.logoText);
      setSetPhone(s.contactPhone);
      setSetEmail(s.contactEmail);
      setSetAddress(s.address);
      setSetCurrency(s.currency);
      setSetShipping(s.shippingFee);
      setSetFb(s.socialFacebook);
      setSetTw(s.socialTwitter);
      setSetInsta(s.socialInstagram);
    }
  };

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMsg({ text, type });
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Image Upload, Validation & Compression Algorithm
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const uploadedUrls: string[] = [];
    const validFormats = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

    Array.from(files).forEach((file: File) => {
      // 1. Format Validation
      if (!validFormats.includes(file.type)) {
        showToast(`Format invalid: ${file.name}. Please upload JPG, PNG, WEBP, or GIF.`, 'error');
        setIsUploading(false);
        return;
      }

      // 2. Client-side Image compression using HTML Canvas
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Resize to max 500px width/height while keeping aspect ratio
          const maxDim = 500;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            // Compress image to 75% quality JPEG
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
            uploadedUrls.push(compressedBase64);

            // Once all files processed
            if (uploadedUrls.length === files.length) {
              setProdImageFiles((prev) => [...prev, ...uploadedUrls]);
              showToast('Images compressed & uploaded successfully!');
              setIsUploading(false);
            }
          } else {
            // Fallback if canvas context fails
            uploadedUrls.push(event.target?.result as string);
            if (uploadedUrls.length === files.length) {
              setProdImageFiles((prev) => [...prev, ...uploadedUrls]);
              setIsUploading(false);
            }
          }
        };

        img.onerror = () => {
          // Prevention of broken images - fallback image assigned if load fails
          uploadedUrls.push('https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500');
          if (uploadedUrls.length === files.length) {
            setProdImageFiles((prev) => [...prev, ...uploadedUrls]);
            setIsUploading(false);
          }
        };

        img.src = event.target?.result as string;
      };

      reader.readAsDataURL(file);
    });
  };

  // Restock Quick Handler for Alerts
  const handleRestockProduct = (id: string) => {
    const updated = products.map((p) => {
      if (p.id === id) {
        return { ...p, stock: p.stock + 20 };
      }
      return p;
    });
    StoreDB.saveProducts(updated);
    setProducts(updated);
    onRefreshStorefront();
    showToast('Restocked successfully (+20 units)');
  };

  // Product CRUD
  const openProductModal = (product: AdminProduct | null = null) => {
    if (product) {
      setEditingProduct(product);
      setProdName(product.name);
      setProdDesc(product.description);
      setProdCategory(product.category);
      setProdBrand(product.brand);
      setProdPrice(product.price);
      setProdDiscountPrice(product.discountPrice ? product.discountPrice.toString() : '');
      setProdStock(product.stock);
      setProdSKU(product.SKU);
      setProdFeatured(product.isFeatured || false);
      setProdIsNew(product.isNew || false);
      setProdIsHot(product.isHot || false);
      setProdImageFiles(product.images || [product.image]);
      setSelectedCollections(product.collectionIds || []);
    } else {
      setEditingProduct(null);
      setProdName('');
      setProdDesc('');
      setProdCategory('smartphones');
      setProdBrand('');
      setProdPrice(0);
      setProdDiscountPrice('');
      setProdStock(10);
      setProdSKU(`IMM-${Math.random().toString(36).substring(2, 7).toUpperCase()}`);
      setProdFeatured(false);
      setProdIsNew(true);
      setProdIsHot(false);
      setProdImageFiles([]);
      setSelectedCollections([]);
    }
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!prodName.trim() || prodPrice <= 0) {
      showToast('Please enter a valid name and price', 'error');
      return;
    }

    // Handle Image Fallback
    const finalImages = prodImageFiles.length > 0 ? prodImageFiles : ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500'];

    const discountVal = prodDiscountPrice ? parseFloat(prodDiscountPrice) : undefined;

    const newProduct: AdminProduct = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: prodName,
      description: prodDesc,
      category: prodCategory,
      brand: prodBrand || 'Generic',
      price: prodPrice,
      discountPrice: discountVal,
      stock: prodStock,
      SKU: prodSKU,
      image: finalImages[0],
      images: finalImages,
      isFeatured: prodFeatured,
      isNew: prodIsNew,
      isHot: prodIsHot,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewCount: editingProduct ? editingProduct.reviewCount : 0,
      specs: editingProduct ? editingProduct.specs : { 'Category': prodCategory, 'Brand': prodBrand || 'Generic' },
      features: editingProduct ? editingProduct.features : ['Premium certified hardware', '1-year local warranty coverage'],
      collectionIds: selectedCollections,
    };

    let updatedProducts = [...products];
    if (editingProduct) {
      updatedProducts = updatedProducts.map((p) => (p.id === editingProduct.id ? newProduct : p));
      showToast('Product successfully updated!');
    } else {
      updatedProducts.unshift(newProduct);
      showToast('New Product successfully registered in inventory!');
    }

    // Sync product inside selected collections
    let updatedCollections = collections.map((col) => {
      const isSelected = selectedCollections.includes(col.id);
      const containsProduct = col.productIds.includes(newProduct.id);

      if (isSelected && !containsProduct) {
        return { ...col, productIds: [...col.productIds, newProduct.id] };
      } else if (!isSelected && containsProduct) {
        return { ...col, productIds: col.productIds.filter((id) => id !== newProduct.id) };
      }
      return col;
    });

    StoreDB.saveProducts(updatedProducts);
    StoreDB.saveCollections(updatedCollections);

    setProducts(updatedProducts);
    setCollections(updatedCollections);

    setIsProductModalOpen(false);
    onRefreshStorefront();
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you absolutely sure you want to delete this product from the inventory database? This cannot be undone.')) {
      const updated = products.filter((p) => p.id !== id);
      StoreDB.saveProducts(updated);
      setProducts(updated);
      onRefreshStorefront();
      showToast('Product deleted from active registry.');
    }
  };

  // Collections CRUD
  const openCollectionModal = (collection: Collection | null = null) => {
    if (collection) {
      setEditingCollection(collection);
      setColName(collection.name);
      setColDesc(collection.description || '');
      setColFeaturedHome(collection.isFeaturedOnHome);
      setColProductIds(collection.productIds);
    } else {
      setEditingCollection(null);
      setColName('');
      setColDesc('');
      setColFeaturedHome(false);
      setColProductIds([]);
    }
    setIsCollectionModalOpen(true);
  };

  const handleSaveCollection = (e: React.FormEvent) => {
    e.preventDefault();

    if (!colName.trim()) {
      showToast('Collection name is required', 'error');
      return;
    }

    const newCol: Collection = {
      id: editingCollection ? editingCollection.id : `col-${Date.now()}`,
      name: colName,
      description: colDesc,
      isFeaturedOnHome: colFeaturedHome,
      productIds: colProductIds,
    };

    let updated = [...collections];
    if (editingCollection) {
      updated = updated.map((c) => (c.id === editingCollection.id ? newCol : c));
      showToast('Collection modified!');
    } else {
      updated.push(newCol);
      showToast('New Custom Collection initialized!');
    }

    StoreDB.saveCollections(updated);
    setCollections(updated);
    setIsCollectionModalOpen(false);
    onRefreshStorefront();
  };

  const handleDeleteCollection = (id: string) => {
    if (confirm('Delete this collection? Products inside the collection will not be deleted.')) {
      const updated = collections.filter((c) => c.id !== id);
      StoreDB.saveCollections(updated);
      setCollections(updated);
      setSelectedCollectionIds((prev) => prev.filter((item) => item !== id));
      onRefreshStorefront();
      showToast('Collection removed.');
    }
  };

  const handleToggleFeaturedOnHomeSingle = (id: string) => {
    const updated = collections.map((c) => {
      if (c.id === id) {
        return { ...c, isFeaturedOnHome: !c.isFeaturedOnHome };
      }
      return c;
    });
    StoreDB.saveCollections(updated);
    setCollections(updated);
    onRefreshStorefront();
    const targetCol = updated.find((c) => c.id === id);
    showToast(`Collection "${targetCol?.name}" is now ${targetCol?.isFeaturedOnHome ? 'featured on homepage' : 'hidden from homepage'}.`);
  };

  // Collections Bulk Actions
  const handleToggleSelectCollection = (id: string) => {
    setSelectedCollectionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllCollections = (filteredCols: Collection[]) => {
    if (selectedCollectionIds.length === filteredCols.length && filteredCols.length > 0) {
      setSelectedCollectionIds([]);
    } else {
      setSelectedCollectionIds(filteredCols.map((c) => c.id));
    }
  };

  const handleBulkDeleteCollections = () => {
    if (selectedCollectionIds.length === 0) return;
    if (
      confirm(
        `Are you sure you want to delete ${selectedCollectionIds.length} selected collection(s)? Products inside them will not be deleted.`
      )
    ) {
      const updated = collections.filter((c) => !selectedCollectionIds.includes(c.id));
      StoreDB.saveCollections(updated);
      setCollections(updated);
      setSelectedCollectionIds([]);
      onRefreshStorefront();
      showToast(`Successfully deleted ${selectedCollectionIds.length} collection(s).`);
    }
  };

  const handleBulkPublishCollections = (publishStatus: boolean) => {
    if (selectedCollectionIds.length === 0) return;
    const updated = collections.map((c) => {
      if (selectedCollectionIds.includes(c.id)) {
        return { ...c, isFeaturedOnHome: publishStatus };
      }
      return c;
    });
    StoreDB.saveCollections(updated);
    setCollections(updated);
    onRefreshStorefront();
    showToast(
      `${publishStatus ? 'Published' : 'Unpublished'} ${selectedCollectionIds.length} collection(s) ${
        publishStatus ? 'to' : 'from'
      } storefront homepage.`
    );
  };

  // Quick-Create Templates for Featured Collections
  const FEATURED_COLLECTION_TEMPLATES = [
    {
      id: 'template-flagship-smartphones',
      name: 'Flagship Smartphones 2026',
      description: 'Top-tier iPhones, Samsung Ultra series, and flagship Android devices with high performance.',
      badge: 'Mobile',
      iconType: 'smartphone',
      matchFn: (p: AdminProduct) =>
        p.category === 'smartphones' ||
        ['apple', 'samsung'].includes((p.brand || '').toLowerCase()) ||
        p.price >= 10000,
    },
    {
      id: 'template-gaming-workstations',
      name: 'Gaming & Power Workstations',
      description: 'High-performance laptops, M-series MacBooks, ASUS ROG, and pro gaming setups.',
      badge: 'Laptops',
      iconType: 'laptop',
      matchFn: (p: AdminProduct) =>
        p.category === 'laptops' ||
        ['asus', 'apple', 'dell', 'hp', 'lenovo'].includes((p.brand || '').toLowerCase()),
    },
    {
      id: 'template-flash-sale',
      name: 'Flash Sale & Hot Deals',
      description: 'Discounted inventory, limited-time special promotions, and trending hot tech devices.',
      badge: 'Hot Deals',
      iconType: 'flame',
      matchFn: (p: AdminProduct) => Boolean(p.discountPrice && p.discountPrice < p.price) || Boolean(p.isHot),
    },
    {
      id: 'template-apple-ecosystem',
      name: 'Apple Ecosystem Hub',
      description: 'Unified collection of iPhones, MacBooks, iPads, AirPods, and certified original Apple gear.',
      badge: 'Apple Ecosystem',
      iconType: 'zap',
      matchFn: (p: AdminProduct) =>
        (p.brand || '').toLowerCase() === 'apple' ||
        /iphone|macbook|ipad|airpods|apple/i.test(p.name),
    },
    {
      id: 'template-accessories-audio',
      name: 'Premium Audio & Accessories',
      description: 'High-fidelity JBL speakers, noise-canceling headphones, fast chargers, and peripherals.',
      badge: 'Audio & Gear',
      iconType: 'headphones',
      matchFn: (p: AdminProduct) =>
        p.category === 'accessories' ||
        ['jbl', 'logitech', 'sony', 'anker'].includes((p.brand || '').toLowerCase()),
    },
    {
      id: 'template-budget-tech',
      name: 'Budget Tech Essentials',
      description: 'Affordable everyday essentials, chargers, entry laptops, and certified devices under GH₵ 3,000.',
      badge: 'Best Value',
      iconType: 'tag',
      matchFn: (p: AdminProduct) => p.price <= 3000,
    },
  ];

  const handleQuickCreateTemplate = (template: typeof FEATURED_COLLECTION_TEMPLATES[0]) => {
    const existing = collections.find((c) => c.name.toLowerCase() === template.name.toLowerCase());
    const matchedProductIds = products.filter(template.matchFn).map((p) => p.id);

    if (existing) {
      const updated = collections.map((c) => {
        if (c.id === existing.id) {
          const mergedIds = Array.from(new Set([...c.productIds, ...matchedProductIds]));
          return {
            ...c,
            productIds: mergedIds.length > 0 ? mergedIds : c.productIds,
            isFeaturedOnHome: true,
            description: c.description || template.description,
          };
        }
        return c;
      });
      StoreDB.saveCollections(updated);
      setCollections(updated);
      onRefreshStorefront();
      showToast(`Updated existing collection "${template.name}" with ${matchedProductIds.length} matched product(s) & featured on homepage!`);
      return;
    }

    const newCol: Collection = {
      id: `col-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: template.name,
      description: template.description,
      productIds: matchedProductIds,
      isFeaturedOnHome: true,
    };

    const updated = [newCol, ...collections];
    StoreDB.saveCollections(updated);
    setCollections(updated);
    onRefreshStorefront();
    showToast(`Quick-created featured collection "${template.name}" with ${matchedProductIds.length} matched product(s)!`);
  };

  const handleQuickCreateAllTemplates = () => {
    let updatedCollections = [...collections];

    FEATURED_COLLECTION_TEMPLATES.forEach((template) => {
      const matchedProductIds = products.filter(template.matchFn).map((p) => p.id);
      const existingIdx = updatedCollections.findIndex((c) => c.name.toLowerCase() === template.name.toLowerCase());

      if (existingIdx !== -1) {
        const mergedIds = Array.from(new Set([...updatedCollections[existingIdx].productIds, ...matchedProductIds]));
        updatedCollections[existingIdx] = {
          ...updatedCollections[existingIdx],
          productIds: mergedIds,
          isFeaturedOnHome: true,
        };
      } else {
        updatedCollections.unshift({
          id: `col-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          name: template.name,
          description: template.description,
          productIds: matchedProductIds,
          isFeaturedOnHome: true,
        });
      }
    });

    StoreDB.saveCollections(updatedCollections);
    setCollections(updatedCollections);
    onRefreshStorefront();
    showToast(`Applied all ${FEATURED_COLLECTION_TEMPLATES.length} featured collection templates to storefront!`);
  };

  const handleToggleProductInCollection = (productId: string) => {
    setColProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Order Operations
  const handleUpdateOrderStatus = (orderId: string, status: Order['orderStatus']) => {
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        return { ...o, orderStatus: status };
      }
      return o;
    });
    StoreDB.saveOrders(updated);
    setOrders(updated);
    if (selectedOrderDetails?.id === orderId) {
      setSelectedOrderDetails({ ...selectedOrderDetails, orderStatus: status });
    }
    showToast(`Order status set to: ${status.toUpperCase()}`);
  };

  const handleUpdateOrderPaymentStatus = (orderId: string, paymentStatus: Order['paymentStatus']) => {
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        return { ...o, paymentStatus };
      }
      return o;
    });
    StoreDB.saveOrders(updated);
    setOrders(updated);
    if (selectedOrderDetails?.id === orderId) {
      setSelectedOrderDetails({ ...selectedOrderDetails, paymentStatus });
    }
    showToast(`Payment registered as: ${paymentStatus.toUpperCase()}`);
  };

  // Customer status toggling
  const handleToggleCustomerStatus = (id: string) => {
    const updated = customers.map((c) => {
      if (c.id === id) {
        const nextStatus = c.status === 'active' ? 'suspended' : 'active';
        showToast(`Customer account ${c.name} is now ${nextStatus.toUpperCase()}`);
        return { ...c, status: nextStatus };
      }
      return c;
    });
    StoreDB.saveCustomers(updated as Customer[]);
    setCustomers(updated as Customer[]);
  };

  // Settings Save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();

    const newSettings: StoreSettings = {
      storeName: setStoreName,
      logoText: setLogoText,
      contactPhone: setPhone,
      contactEmail: setEmail,
      address: setAddress,
      currency: setCurrency,
      shippingFee: Number(setShipping),
      socialFacebook: setFb,
      socialTwitter: setTw,
      socialInstagram: setInsta,
    };

    StoreDB.saveSettings(newSettings);
    setSettings(newSettings);
    onRefreshStorefront();
    showToast('Store settings saved successfully!');
  };

  // Calculations for Admin Analytics
  const totalProductsCount = products.length;
  const lowStockProducts = products.filter((p) => p.stock < 5);
  const totalSalesRevenue = orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalCustomersCount = customers.length;

  const orderStatsDistribution = {
    pending: orders.filter((o) => o.orderStatus === 'pending').length,
    processing: orders.filter((o) => o.orderStatus === 'processing').length,
    shipped: orders.filter((o) => o.orderStatus === 'shipped').length,
    delivered: orders.filter((o) => o.orderStatus === 'delivered').length,
    cancelled: orders.filter((o) => o.orderStatus === 'cancelled').length,
  };

  // Filter lists
  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.SKU.toLowerCase().includes(productSearch.toLowerCase());
    const matchCat = productCatFilter === 'all' || p.category === productCatFilter;
    return matchSearch && matchCat;
  });

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter === 'all') return true;
    return o.orderStatus === orderStatusFilter;
  });

  const filteredCustomers = customers.filter((c) => {
    return c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.phone.includes(customerSearch) || c.email.toLowerCase().includes(customerSearch.toLowerCase());
  });

  // Price formatter helper
  const formatVal = (val: number) => {
    return `${settings?.currency || 'GH₵'} ${val.toLocaleString(undefined, { minimumFractionDigits: 0 })}`;
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-gray-50 text-neutral-800'} flex font-sans transition-colors duration-300`}>
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 rounded-2xl shadow-2xl animate-fadeIn bg-neutral-900 border border-neutral-800 text-white">
          <span className={toastMsg.type === 'success' ? 'text-emerald-500' : 'text-red-500'}>
            {toastMsg.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
          </span>
          <span className="text-xs font-bold">{toastMsg.text}</span>
        </div>
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className={`w-64 shrink-0 ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-200'} border-r flex flex-col justify-between p-6 z-20`}>
        <div className="space-y-8">
          
          {/* Logo Brand Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Maximize2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-display font-black tracking-tight uppercase leading-none">
                {settings?.storeName.split(' ')[0] || 'Immortal'}
              </h2>
              <span className="text-[9px] text-blue-500 font-extrabold tracking-widest uppercase block mt-1">
                Admin Center
              </span>
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div className={`p-3 rounded-2xl ${darkMode ? 'bg-neutral-950/60' : 'bg-gray-50'} text-center space-y-1`}>
            <span className="text-[10px] text-neutral-500 font-black tracking-wider uppercase block">System Status</span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/10">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Real-time Sync Active
            </span>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            {[
              { id: 'home', label: 'Overview', icon: LayoutDashboard },
              { id: 'products', label: 'Product Inventory', icon: Package },
              { id: 'collections', label: 'Collections Hub', icon: FolderTree },
              { id: 'orders', label: 'Customer Orders', icon: ShoppingBag, count: orders.filter(o => o.orderStatus === 'pending').length },
              { id: 'customers', label: 'Customers Registry', icon: Users },
              { id: 'settings', label: 'Store Parameters', icon: Settings },
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : darkMode
                      ? 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
                      : 'text-neutral-500 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.count ? (
                    <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md leading-none">
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer details */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          
          {/* Light/Dark Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Appearance</span>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl transition-all ${
                darkMode ? 'bg-neutral-800 text-amber-400 hover:bg-neutral-700' : 'bg-gray-100 text-indigo-900 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Return Storefront */}
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-3 border border-red-500/20 hover:border-red-500 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" /> Exit Dashboard
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE CONTENT */}
      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        
        {/* TOP BAR BAR */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-800/40">
          <div>
            <h1 className="text-2xl font-display font-black tracking-tight leading-none uppercase">
              {activeTab === 'home' && 'Overview Control Room'}
              {activeTab === 'products' && 'Product Inventory Catalog'}
              {activeTab === 'collections' && 'Virtual Collections Planner'}
              {activeTab === 'orders' && 'Real-time Orders Pipeline'}
              {activeTab === 'customers' && 'Secured Customer Registry'}
              {activeTab === 'settings' && 'Storefront Global Settings'}
            </h1>
            <p className="text-xs text-neutral-500 mt-1 font-medium">
              Logged in as system operator: <strong className="text-blue-500 font-black">ultradeepcleaners@gmail.com</strong>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                loadDatabase();
                showToast('Database states refreshed successfully!');
              }}
              className={`p-3 border rounded-xl flex items-center justify-center transition-all ${
                darkMode ? 'bg-neutral-900 border-neutral-800 hover:bg-neutral-800 text-neutral-400 hover:text-white' : 'bg-white border-gray-200 hover:bg-gray-50 text-neutral-500 hover:text-black'
              }`}
              title="Force data refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* ==================== HOME TAB CONTENT ==================== */}
        {activeTab === 'home' && (
          <div className="space-y-10 animate-fadeIn">
            
            {/* Analytics Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Gross Revenue', value: formatVal(totalSalesRevenue), desc: 'Settled customer payments', icon: DollarSign, color: 'text-emerald-500 bg-emerald-500/10' },
                { title: 'Total Orders', value: totalOrdersCount, desc: 'Registered transactions', icon: ShoppingCart, color: 'text-blue-500 bg-blue-500/10' },
                { title: 'Unique Customers', value: totalCustomersCount, desc: 'Registered buyers list', icon: Users2, color: 'text-purple-500 bg-purple-500/10' },
                { title: 'Unique Products', value: totalProductsCount, desc: 'Live electronic SKUs', icon: Package, color: 'text-amber-500 bg-amber-500/10' },
              ].map((card, idx) => {
                const CardIcon = card.icon;
                return (
                  <div
                    key={idx}
                    className={`p-6 border rounded-3xl flex flex-col justify-between ${
                      darkMode ? 'bg-neutral-900 border-neutral-800/80' : 'bg-white border-gray-100'
                    } shadow-xs hover:-translate-y-1 transition-all duration-300`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] text-neutral-500 font-black uppercase tracking-wider">{card.title}</span>
                      <div className={`p-2.5 rounded-xl ${card.color}`}>
                        <CardIcon className="w-4.5 h-4.5" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-black tracking-tight leading-none mb-1">
                        {card.value}
                      </h3>
                      <p className="text-[10px] text-neutral-500 font-medium">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom SVG Sales Revenue Charts */}
            <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider">Store Revenue Chart (UTC Timeframe)</h3>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Calculated daily settled customer purchase totals</p>
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl">
                  +34.2% Growth
                </span>
              </div>

              {/* Bespoke SVG Line Chart */}
              <div className="h-64 w-full relative">
                <svg className="w-full h-full" viewBox="0 0 800 240" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="40" x2="800" y2="40" stroke={darkMode ? "#222" : "#f0f0f0"} strokeWidth="1" />
                  <line x1="0" y1="100" x2="800" y2="100" stroke={darkMode ? "#222" : "#f0f0f0"} strokeWidth="1" />
                  <line x1="0" y1="160" x2="800" y2="160" stroke={darkMode ? "#222" : "#f0f0f0"} strokeWidth="1" />
                  <line x1="0" y1="220" x2="800" y2="220" stroke={darkMode ? "#222" : "#f0f0f0"} strokeWidth="1" />

                  {/* Gradient Area */}
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.4"/>
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Area fill path */}
                  <path
                    d="M 50 200 Q 150 140 250 180 T 450 80 T 650 100 T 750 60 L 750 220 L 50 220 Z"
                    fill="url(#chartGrad)"
                  />

                  {/* Spline Path */}
                  <path
                    d="M 50 200 Q 150 140 250 180 T 450 80 T 650 100 T 750 60"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Intersecting dots */}
                  <circle cx="50" cy="200" r="5" fill="#3b82f6" />
                  <circle cx="250" cy="180" r="5" fill="#3b82f6" />
                  <circle cx="450" cy="80" r="5" fill="#3b82f6" />
                  <circle cx="650" cy="100" r="5" fill="#3b82f6" />
                  <circle cx="750" cy="60" r="5" fill="#3b82f6" />
                </svg>

                {/* X-Axis labels */}
                <div className="absolute bottom-1 left-0 right-0 flex justify-between text-[10px] text-neutral-500 px-10 font-bold uppercase tracking-wider">
                  <span>May 2026</span>
                  <span>June 2026</span>
                  <span>July 2026 (Live)</span>
                </div>
              </div>
            </div>

            {/* Split row: Low stock alerts & Recent orders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Low stock alerts panel */}
              <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-neutral-800/40">
                  <h3 className="text-xs uppercase tracking-wider font-black text-amber-500 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> Low Stock Warning Alerts
                  </h3>
                  <span className="bg-amber-500/10 text-amber-500 text-[10px] px-2 py-0.5 rounded-md font-bold">
                    {lowStockProducts.length} devices flag
                  </span>
                </div>

                {lowStockProducts.length === 0 ? (
                  <div className="text-center py-8 text-xs text-neutral-500">
                    ✅ All inventory levels fully optimized! No low stock alerts.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {lowStockProducts.map((p) => (
                      <div
                        key={p.id}
                        className={`p-3 rounded-2xl flex items-center justify-between border ${
                          darkMode ? 'bg-neutral-950/40 border-neutral-800' : 'bg-gray-50 border-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img src={p.image} className="w-10 h-10 object-contain bg-neutral-900 p-1 rounded-lg" alt="" referrerPolicy="no-referrer" />
                          <div>
                            <h4 className="text-xs font-black truncate max-w-[150px]">{p.name}</h4>
                            <span className="text-[10px] text-red-500 font-bold block mt-0.5">Only {p.stock} units remaining</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleRestockProduct(p.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] px-3.5 py-2 rounded-xl transition-all"
                        >
                          Quick Restock
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Status indicators summary */}
              <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
                <div className="mb-4 pb-3 border-b border-neutral-800/40">
                  <h3 className="text-xs uppercase tracking-wider font-black">Transaction Pipeline Distribution</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Unprocessed (New)', val: orderStatsDistribution.pending, color: 'text-amber-500 bg-amber-500/10' },
                    { label: 'Active Processing', val: orderStatsDistribution.processing, color: 'text-indigo-500 bg-indigo-500/10' },
                    { label: 'In Transit', val: orderStatsDistribution.shipped, color: 'text-sky-500 bg-sky-500/10' },
                    { label: 'Completed', val: orderStatsDistribution.delivered, color: 'text-emerald-500 bg-emerald-500/10' },
                    { label: 'Cancelled Transactions', val: orderStatsDistribution.cancelled, color: 'text-neutral-500 bg-neutral-500/10' },
                  ].map((stat, idx) => (
                    <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-neutral-950/40 border-neutral-800' : 'bg-gray-50 border-gray-100'}`}>
                      <span className="text-[9px] text-neutral-500 font-black uppercase block tracking-wider leading-none mb-2">{stat.label}</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-display font-black">{stat.val}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${stat.color}`}>Status</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Recent Orders Overview */}
            <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-neutral-800/40">
                <h3 className="text-xs uppercase tracking-wider font-black">Recent Transactions Activity Log</h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-black text-blue-500 hover:text-blue-400 uppercase tracking-wider flex items-center gap-1"
                >
                  View All Orders <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-neutral-500 uppercase text-[9px] font-black border-b border-neutral-800">
                      <th className="pb-3">Order Code</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Total Payable</th>
                      <th className="pb-3">Payment</th>
                      <th className="pb-3">Fulfillment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/40 font-semibold">
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id} className="hover:bg-neutral-800/10">
                        <td className="py-3 text-blue-500 font-black">{o.id}</td>
                        <td className="py-3">{o.customer.name}</td>
                        <td className="py-3 text-[10px] text-neutral-400">
                          {new Date(o.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 text-white font-display font-bold">{formatVal(o.total)}</td>
                        <td className="py-3">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase ${
                            o.paymentStatus === 'paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                          }`}>
                            {o.paymentStatus}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase ${
                            o.orderStatus === 'delivered' ? 'bg-emerald-500/10 text-emerald-500' :
                            o.orderStatus === 'shipped' ? 'bg-blue-500/10 text-blue-500' :
                            o.orderStatus === 'processing' ? 'bg-indigo-500/10 text-indigo-500' :
                            o.orderStatus === 'cancelled' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'
                          }`}>
                            {o.orderStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==================== PRODUCTS TAB CONTENT ==================== */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Header tools bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-neutral-900/40 border border-neutral-800/40 p-4 rounded-3xl">
              
              {/* Search & Filters */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-500 pointer-events-none">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search by name, SKU..."
                    className="pl-9 pr-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <select
                  value={productCatFilter}
                  onChange={(e) => setProductCatFilter(e.target.value)}
                  className="px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  <option value="smartphones">Smartphones</option>
                  <option value="laptops">Laptops</option>
                  <option value="accessories">Accessories</option>
                  <option value="repairs">Repairs</option>
                </select>
              </div>

              {/* Add trigger */}
              <button
                onClick={() => openProductModal(null)}
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4" /> Add New Tech Product
              </button>
            </div>

            {/* Products Inventory Grid Table */}
            <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-neutral-500 uppercase text-[9px] font-black border-b border-neutral-800">
                      <th className="pb-3">Visual</th>
                      <th className="pb-3">SKU / Code</th>
                      <th className="pb-3">Product Name</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3">Price (Normal / Discount)</th>
                      <th className="pb-3">Stock Units</th>
                      <th className="pb-3">Flags</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/40 font-semibold">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-neutral-800/10">
                        <td className="py-3">
                          <img src={p.image} className="w-10 h-10 object-contain bg-neutral-950 p-1 rounded-lg border border-neutral-800" alt="" referrerPolicy="no-referrer" />
                        </td>
                        <td className="py-3 font-mono text-neutral-400">{p.SKU}</td>
                        <td className="py-3">
                          <div className="font-bold text-white text-xs">{p.name}</div>
                          <div className="text-[10px] text-neutral-500 font-medium">{p.brand}</div>
                        </td>
                        <td className="py-3 uppercase text-[10px] text-blue-400 font-bold">{p.category}</td>
                        <td className="py-3">
                          <div className="text-white font-bold">{formatVal(p.price)}</div>
                          {p.discountPrice ? (
                            <div className="text-emerald-500 text-[10px] font-bold">Disc: {formatVal(p.discountPrice)}</div>
                          ) : null}
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${p.stock < 5 ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
                            <span className={p.stock < 5 ? 'text-red-400 font-black' : 'text-neutral-300'}>{p.stock} pcs</span>
                          </div>
                        </td>
                        <td className="py-3">
                          <div className="flex flex-wrap gap-1">
                            {p.isFeatured && <span className="bg-blue-600/10 text-blue-500 border border-blue-500/10 text-[8px] font-black uppercase px-1 rounded">Home</span>}
                            {p.isHot && <span className="bg-red-600/10 text-red-500 border border-red-500/10 text-[8px] font-black uppercase px-1 rounded">Hot</span>}
                            {p.isNew && <span className="bg-emerald-600/10 text-emerald-500 border border-emerald-500/10 text-[8px] font-black uppercase px-1 rounded">New</span>}
                          </div>
                        </td>
                        <td className="py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openProductModal(p)}
                              className="p-2 bg-blue-600/15 text-blue-500 hover:bg-blue-600 hover:text-white rounded-lg transition-colors"
                              title="Edit specifications"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 bg-red-600/15 text-red-500 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
                              title="Delete tech product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==================== COLLECTIONS TAB CONTENT ==================== */}
        {activeTab === 'collections' && (() => {
          const filteredCollections = collections.filter(
            (c) =>
              c.name.toLowerCase().includes(collectionSearch.toLowerCase()) ||
              (c.description || '').toLowerCase().includes(collectionSearch.toLowerCase())
          );
          const allSelected =
            filteredCollections.length > 0 &&
            filteredCollections.every((c) => selectedCollectionIds.includes(c.id));

          return (
            <div className="space-y-6 animate-fadeIn">
              {/* Header tools */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-neutral-900/50 border border-neutral-800/60 p-5 rounded-3xl">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
                    <FolderTree className="w-4 h-4 text-blue-500" /> Collections & Featured Catalogs Hub
                  </h2>
                  <p className="text-xs text-neutral-400 font-medium mt-1">
                    Group products into homepage clusters, promotional deals, brand hubs, or featured collections.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowTemplatesPanel(!showTemplatesPanel)}
                    className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 font-black text-xs uppercase tracking-wider px-4 py-3 rounded-xl flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    {showTemplatesPanel ? 'Hide Quick Templates' : 'Quick Templates'}
                  </button>
                  <button
                    onClick={() => openCollectionModal(null)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Create Custom Collection
                  </button>
                </div>
              </div>

              {/* Quick-Create Templates for Featured Collections */}
              {showTemplatesPanel && (
                <div className={`p-6 border rounded-3xl space-y-4 transition-all ${
                  darkMode ? 'bg-gradient-to-br from-neutral-900 via-neutral-900/90 to-neutral-950 border-amber-500/20' : 'bg-gradient-to-br from-amber-50/50 via-white to-amber-50/30 border-amber-200'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800/60 pb-3">
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-400" /> Quick-Create Featured Collection Templates
                      </h3>
                      <p className="text-[11px] text-neutral-400 mt-0.5 font-medium">
                        Click any template card below to instantly generate a pre-populated, high-converting featured collection for your homepage.
                      </p>
                    </div>
                    <button
                      onClick={handleQuickCreateAllTemplates}
                      className="bg-amber-500 hover:bg-amber-600 text-charcoal font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-md shrink-0 cursor-pointer transition-all"
                    >
                      <Zap className="w-4 h-4 fill-charcoal" /> Quick-Apply All 6 Templates
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FEATURED_COLLECTION_TEMPLATES.map((tpl) => {
                      const matchedCount = products.filter(tpl.matchFn).length;
                      const alreadyExists = collections.some(
                        (c) => c.name.toLowerCase() === tpl.name.toLowerCase()
                      );

                      return (
                        <div
                          key={tpl.id}
                          className={`p-4 rounded-2xl border flex flex-col justify-between transition-all group hover:border-amber-500/40 ${
                            darkMode ? 'bg-neutral-950/60 border-neutral-800/80' : 'bg-white border-gray-200 shadow-sm'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                {tpl.badge}
                              </span>
                              {alreadyExists && (
                                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded flex items-center gap-1">
                                  <Check className="w-3 h-3" /> Created
                                </span>
                              )}
                            </div>

                            <h4 className="text-xs font-black text-white group-hover:text-amber-400 transition-colors uppercase tracking-wider">
                              {tpl.name}
                            </h4>

                            <p className="text-[11px] text-neutral-400 leading-snug line-clamp-2">
                              {tpl.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-neutral-800/40 flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold text-neutral-500">
                              {matchedCount} matching {matchedCount === 1 ? 'item' : 'items'}
                            </span>
                            <button
                              onClick={() => handleQuickCreateTemplate(tpl)}
                              className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                                alreadyExists
                                  ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
                                  : 'bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-neutral-950 border border-amber-500/30'
                              }`}
                            >
                              <Plus className="w-3 h-3" />
                              {alreadyExists ? 'Sync Products' : 'Quick Create'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bulk Actions Control Toolbar */}
              <div className={`p-4 border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-200'
              }`}>
                {/* Search Bar & Select All */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative min-w-[220px]">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-500 pointer-events-none">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={collectionSearch}
                      onChange={(e) => setCollectionSearch(e.target.value)}
                      placeholder="Search collections..."
                      className="pl-9 pr-4 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                    />
                  </div>

                  <button
                    onClick={() => handleSelectAllCollections(filteredCollections)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer ${
                      allSelected
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    {allSelected ? <CheckSquare className="w-4 h-4 text-white" /> : <Square className="w-4 h-4 text-neutral-400" />}
                    {allSelected ? 'Deselect All' : `Select All (${filteredCollections.length})`}
                  </button>

                  <span className="text-xs text-neutral-500 font-bold hidden sm:inline">
                    Showing {filteredCollections.length} of {collections.length} collection(s)
                  </span>
                </div>

                {/* Bulk Actions Menu (visible when items selected) */}
                {selectedCollectionIds.length > 0 && (
                  <div className="flex items-center gap-2 bg-blue-600/10 border border-blue-500/30 px-3 py-1.5 rounded-xl animate-fadeIn">
                    <span className="text-xs font-black text-blue-400 uppercase tracking-wider mr-1">
                      {selectedCollectionIds.length} Selected:
                    </span>

                    <button
                      onClick={() => handleBulkPublishCollections(true)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                      title="Set as Featured on Home for selected collections"
                    >
                      <Globe className="w-3.5 h-3.5" /> Publish to Home
                    </button>

                    <button
                      onClick={() => handleBulkPublishCollections(false)}
                      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                      title="Hide from Home for selected collections"
                    >
                      <EyeOff className="w-3.5 h-3.5" /> Unpublish
                    </button>

                    <button
                      onClick={handleBulkDeleteCollections}
                      className="bg-red-600 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                      title="Delete all selected collections"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Bulk Delete
                    </button>

                    <button
                      onClick={() => setSelectedCollectionIds([])}
                      className="text-neutral-400 hover:text-white text-xs p-1 ml-1 cursor-pointer"
                      title="Clear Selection"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Collections Grid list */}
              {filteredCollections.length === 0 ? (
                <div className={`text-center py-12 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800 text-neutral-400' : 'bg-white border-gray-200 text-gray-500'}`}>
                  <FolderTree className="w-12 h-12 mx-auto text-neutral-600 mb-3" />
                  <h3 className="text-sm font-black uppercase tracking-wider">No collections found</h3>
                  <p className="text-xs text-neutral-500 mt-1">Try adjusting your search filter or create a new collection template above.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCollections.map((col) => {
                    const isSelected = selectedCollectionIds.includes(col.id);

                    return (
                      <div
                        key={col.id}
                        className={`p-6 border rounded-3xl flex flex-col justify-between transition-all relative ${
                          isSelected
                            ? 'border-blue-500 ring-2 ring-blue-500/30 shadow-lg shadow-blue-500/10'
                            : ''
                        } ${
                          darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100 shadow-sm'
                        }`}
                      >
                        <div className="space-y-3">
                          {/* Selection Checkbox & Header status */}
                          <div className="flex items-center justify-between gap-2 border-b border-neutral-800/40 pb-3">
                            <button
                              onClick={() => handleToggleSelectCollection(col.id)}
                              className="flex items-center gap-2 cursor-pointer group"
                            >
                              <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                                isSelected ? 'bg-blue-600 text-white' : 'border border-neutral-700 bg-neutral-950 group-hover:border-blue-500'
                              }`}>
                                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </div>
                              <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400">
                                Select
                              </span>
                            </button>

                            <button
                              onClick={() => handleToggleFeaturedOnHomeSingle(col.id)}
                              className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
                                col.isFeaturedOnHome
                                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/30 hover:bg-blue-500/20'
                                  : 'bg-neutral-950 text-neutral-500 border-neutral-800 hover:text-neutral-300'
                              }`}
                              title="Click to toggle homepage visibility"
                            >
                              <Globe className={`w-3 h-3 ${col.isFeaturedOnHome ? 'text-blue-400' : 'text-neutral-600'}`} />
                              {col.isFeaturedOnHome ? 'Featured on Home' : 'Hidden from Home'}
                            </button>
                          </div>

                          <div className="pt-1">
                            <h3 className="text-sm font-black uppercase tracking-wider text-blue-400">{col.name}</h3>
                            <p className="text-xs text-neutral-400 font-medium line-clamp-2 leading-relaxed mt-1">
                              {col.description || 'No custom catalog description provided.'}
                            </p>
                          </div>

                          <div className="pt-2">
                            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-wider">
                              Indexed Products ({col.productIds.length})
                            </span>
                            <div className="flex items-center gap-1.5 mt-2 flex-wrap max-h-24 overflow-y-auto pr-1">
                              {col.productIds.length === 0 ? (
                                <span className="text-[10px] text-neutral-600 italic">No products added yet</span>
                              ) : (
                                col.productIds.map((pId) => {
                                  const p = products.find((pr) => pr.id === pId);
                                  return p ? (
                                    <span key={pId} className="text-[9px] bg-neutral-950 text-neutral-300 border border-neutral-800 px-2 py-0.5 rounded-md font-bold truncate max-w-[130px]">
                                      {p.name}
                                    </span>
                                  ) : null;
                                })
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Actions footer row */}
                        <div className="mt-6 pt-4 border-t border-neutral-800/50 flex items-center justify-between">
                          <span className="text-[10px] font-bold text-neutral-500">
                            {col.productIds.length} {col.productIds.length === 1 ? 'Product' : 'Products'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => openCollectionModal(col)}
                              className="text-xs font-bold text-blue-400 hover:text-blue-300 px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl transition-all cursor-pointer"
                            >
                              Modify Details
                            </button>
                            <button
                              onClick={() => handleDeleteCollection(col.id)}
                              className="text-xs font-bold text-red-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                              title="Delete collection"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}

        {/* ==================== ORDERS TAB CONTENT ==================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Filters Bar */}
            <div className="flex flex-wrap gap-2 pb-3 border-b border-neutral-800/40">
              {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setOrderStatusFilter(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    orderStatusFilter === tab
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  {tab} ({orders.filter((o) => tab === 'all' || o.orderStatus === tab).length})
                </button>
              ))}
            </div>

            {/* Table layout of orders */}
            <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-neutral-500 uppercase text-[9px] font-black border-b border-neutral-800">
                      <th className="pb-3">Order Code</th>
                      <th className="pb-3">Customer Name</th>
                      <th className="pb-3">Items Index</th>
                      <th className="pb-3">Paid Amount</th>
                      <th className="pb-3">Settlement</th>
                      <th className="pb-3">Fulfillment Status</th>
                      <th className="pb-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/40 font-semibold">
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-neutral-800/10">
                        <td className="py-4 text-blue-500 font-black">{o.id}</td>
                        <td className="py-4">
                          <div className="font-bold text-white text-xs">{o.customer.name}</div>
                          <div className="text-[10px] text-neutral-500 font-medium">{o.customer.phone}</div>
                        </td>
                        <td className="py-4 text-[11px] text-neutral-300">
                          <span className="truncate max-w-[150px] block">
                            {o.items.map((it) => `${it.product.name} (x${it.quantity})`).join(', ')}
                          </span>
                        </td>
                        <td className="py-4 text-white font-display font-bold">{formatVal(o.total)}</td>
                        <td className="py-4">
                          <select
                            value={o.paymentStatus}
                            onChange={(e) => handleUpdateOrderPaymentStatus(o.id, e.target.value as any)}
                            className="bg-neutral-950 border border-neutral-800 rounded-lg text-[10px] font-bold text-white uppercase px-2 py-1"
                          >
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="failed">Failed</option>
                          </select>
                        </td>
                        <td className="py-4">
                          <select
                            value={o.orderStatus}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value as any)}
                            className={`border rounded-lg text-[10px] font-bold uppercase px-2 py-1 ${
                              o.orderStatus === 'delivered' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                              o.orderStatus === 'shipped' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' :
                              o.orderStatus === 'cancelled' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            onClick={() => setSelectedOrderDetails(o)}
                            className="text-xs font-black text-blue-500 hover:text-blue-400 bg-blue-500/10 border border-blue-500/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5 ml-auto"
                          >
                            <Eye className="w-3.5 h-3.5" /> Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==================== CUSTOMERS TAB CONTENT ==================== */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Filter tool */}
            <div className="flex items-center gap-3 bg-neutral-900/40 border border-neutral-800/40 p-4 rounded-3xl">
              <span className="text-neutral-500 text-xs"><Search className="w-4 h-4" /></span>
              <input
                type="text"
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                placeholder="Search customers by name, phone, email..."
                className="bg-transparent border-0 text-xs text-white focus:outline-none w-full font-medium"
              />
            </div>

            {/* Customers table view */}
            <div className={`p-6 border rounded-3xl ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-neutral-500 uppercase text-[9px] font-black border-b border-neutral-800">
                      <th className="pb-3">Customer Profile</th>
                      <th className="pb-3">Contact Email</th>
                      <th className="pb-3">Delivery Address Location</th>
                      <th className="pb-3">Lifetime Spending</th>
                      <th className="pb-3 text-center">Transactions count</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Control Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/40 font-semibold">
                    {filteredCustomers.map((c) => (
                      <tr key={c.id} className="hover:bg-neutral-800/10">
                        <td className="py-4">
                          <div className="font-bold text-white text-xs">{c.name}</div>
                          <div className="text-[10px] text-neutral-400 font-medium">{c.phone}</div>
                        </td>
                        <td className="py-4 text-neutral-300 font-mono text-[11px]">{c.email}</td>
                        <td className="py-4 text-neutral-400">{c.address}</td>
                        <td className="py-4 text-white font-display font-bold">{formatVal(c.totalSpent)}</td>
                        <td className="py-4 text-center text-neutral-200">{c.ordersCount} orders</td>
                        <td className="py-4">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase ${
                            c.status === 'active' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10' : 'bg-red-500/10 text-red-500 border border-red-500/10'
                          }`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            onClick={() => handleToggleCustomerStatus(c.id)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                              c.status === 'active'
                                ? 'bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white'
                                : 'bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white'
                            }`}
                          >
                            {c.status === 'active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==================== SETTINGS TAB CONTENT ==================== */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-fadeIn">
            <form onSubmit={handleSaveSettings} className={`p-8 border rounded-3xl space-y-6 ${darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-gray-100'}`}>
              <div className="border-b border-neutral-800 pb-3">
                <h3 className="text-sm font-black uppercase tracking-wider">Configure General Storefront variables</h3>
                <p className="text-[10px] text-neutral-500 mt-0.5">Edit contact indices, currencies, shipping rates, and social configurations.</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Store Brand Name</label>
                  <input
                    type="text"
                    value={setStoreName}
                    onChange={(e) => setSetStoreName(e.target.value)}
                    className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Logo Text Label</label>
                  <input
                    type="text"
                    value={setLogoText}
                    onChange={(e) => setSetLogoText(e.target.value)}
                    className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Support Phone Contact</label>
                  <input
                    type="text"
                    value={setPhone}
                    onChange={(e) => setSetPhone(e.target.value)}
                    className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Support Email Address</label>
                  <input
                    type="email"
                    value={setEmail}
                    onChange={(e) => setSetEmail(e.target.value)}
                    className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Showroom Location Address</label>
                <input
                  type="text"
                  value={setAddress}
                  onChange={(e) => setSetAddress(e.target.value)}
                  className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Currency Symbol</label>
                  <input
                    type="text"
                    value={setCurrency}
                    onChange={(e) => setSetCurrency(e.target.value)}
                    className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white text-center font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Shipping flat rate ({setCurrency})</label>
                  <input
                    type="number"
                    value={setShipping}
                    onChange={(e) => setSetShipping(Number(e.target.value))}
                    className="block w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4 space-y-4">
                <span className="text-[10px] font-black text-neutral-400 uppercase tracking-wider block">Social Media Handles</span>
                
                <div className="space-y-3">
                  <input
                    type="text"
                    value={setFb}
                    onChange={(e) => setSetFb(e.target.value)}
                    placeholder="Facebook link"
                    className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white"
                  />
                  <input
                    type="text"
                    value={setTw}
                    onChange={(e) => setSetTw(e.target.value)}
                    placeholder="Twitter link"
                    className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white"
                  />
                  <input
                    type="text"
                    value={setInsta}
                    onChange={(e) => setSetInsta(e.target.value)}
                    placeholder="Instagram link"
                    className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all"
                >
                  Save Store Configurations
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

      {/* ==================== PRODUCT FORM ADD/EDIT MODAL ==================== */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto font-sans text-neutral-100">
            
            <button
              onClick={() => setIsProductModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-white rounded-full bg-neutral-950"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-black uppercase tracking-wider mb-6">
              {editingProduct ? 'Modify Active Specifications' : 'Register New Device into Catalog'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-6 text-xs">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Product Name</label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="iPhone 17 Pro Ultra"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Category assignment</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as any)}
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="smartphones">Smartphones</option>
                    <option value="laptops">Laptops</option>
                    <option value="accessories">Accessories</option>
                    <option value="repairs">Repairs</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Brand</label>
                  <input
                    type="text"
                    value={prodBrand}
                    onChange={(e) => setProdBrand(e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Apple, Samsung, HP..."
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">SKU Code (Auto-generated)</label>
                  <input
                    type="text"
                    required
                    value={prodSKU}
                    onChange={(e) => setProdSKU(e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Description</label>
                <textarea
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  rows={3}
                  className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Provide luxury overview details..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Base Price ({settings?.currency || 'GH₵'})</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Discount Price (Optional)</label>
                  <input
                    type="number"
                    value={prodDiscountPrice}
                    onChange={(e) => setProdDiscountPrice(e.target.value)}
                    placeholder="No discount"
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Available Stock Units</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={prodStock}
                    onChange={(e) => setProdStock(Number(e.target.value))}
                    className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-6 p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase tracking-wider text-[9px] text-neutral-400">
                  <input
                    type="checkbox"
                    checked={prodFeatured}
                    onChange={(e) => setProdFeatured(e.target.checked)}
                    className="rounded border-neutral-800 text-blue-600 focus:ring-blue-500"
                  />
                  Featured Product
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase tracking-wider text-[9px] text-neutral-400">
                  <input
                    type="checkbox"
                    checked={prodIsNew}
                    onChange={(e) => setProdIsNew(e.target.checked)}
                    className="rounded border-neutral-800 text-blue-600 focus:ring-blue-500"
                  />
                  Mark as "New" Arrival
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase tracking-wider text-[9px] text-neutral-400">
                  <input
                    type="checkbox"
                    checked={prodIsHot}
                    onChange={(e) => setProdIsHot(e.target.checked)}
                    className="rounded border-neutral-800 text-blue-600 focus:ring-blue-500"
                  />
                  Mark as "Hot" item
                </label>
              </div>

              {/* Collections Checklist */}
              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Assign to Collections</label>
                <div className="flex flex-wrap gap-2">
                  {collections.map((col) => {
                    const isChecked = selectedCollections.includes(col.id);
                    return (
                      <button
                        type="button"
                        key={col.id}
                        onClick={() => {
                          setSelectedCollections((prev) =>
                            isChecked ? prev.filter((id) => id !== col.id) : [...prev, col.id]
                          );
                        }}
                        className={`px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase border tracking-wider transition-all ${
                          isChecked
                            ? 'bg-blue-600/20 border-blue-600 text-blue-400'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {col.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visual Asset Uploader */}
              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Device Images</label>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {prodImageFiles.map((url, index) => (
                    <div key={index} className="relative aspect-square bg-neutral-950 border border-neutral-800 rounded-xl p-2 flex items-center justify-center overflow-hidden group">
                      <img src={url} className="max-h-full max-w-full object-contain" alt="" referrerPolicy="no-referrer" />
                      <button
                        type="button"
                        onClick={() => setProdImageFiles((prev) => prev.filter((_, i) => i !== index))}
                        className="absolute top-1.5 right-1.5 p-1 bg-red-600 hover:bg-red-700 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}

                  <label className="aspect-square bg-neutral-950 hover:bg-neutral-800/50 border border-dashed border-neutral-800 rounded-xl flex flex-col items-center justify-center cursor-pointer p-4 text-center transition-colors">
                    {isUploading ? (
                      <span className="text-[10px] font-black text-blue-400">Processing...</span>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 text-neutral-500 mb-1" />
                        <span className="text-[9px] font-black text-neutral-500 uppercase tracking-wider">Upload / Compress</span>
                      </>
                    )}
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={isUploading}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center gap-2">
                  <span className="text-base leading-none">🧠</span>
                  <p className="text-[10px] text-neutral-500 leading-relaxed font-semibold">
                    Upload validates image parameters, compresses pixels client-side using canvas mechanics to ensure lightweight storage, and secures active local URLs.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all"
                >
                  Save to Catalog
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ==================== COLLECTION FORM ADD/EDIT MODAL ==================== */}
      {isCollectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto font-sans text-neutral-100">
            
            <button
              onClick={() => setIsCollectionModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-white rounded-full bg-neutral-950"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-black uppercase tracking-wider mb-6">
              {editingCollection ? 'Modify Collection Catalog' : 'Initialize New Catalog Cluster'}
            </h3>

            <form onSubmit={handleSaveCollection} className="space-y-6 text-xs">
              
              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Collection Name</label>
                <input
                  type="text"
                  required
                  value={colName}
                  onChange={(e) => setColName(e.target.value)}
                  className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  placeholder="e.g. Back-to-School Tech Deals"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Catalog Description</label>
                <textarea
                  value={colDesc}
                  onChange={(e) => setColDesc(e.target.value)}
                  rows={2}
                  className="block w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white"
                  placeholder="Brief descriptive marketing hook..."
                />
              </div>

              <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase tracking-wider text-[9px] text-neutral-400">
                  <input
                    type="checkbox"
                    checked={colFeaturedHome}
                    onChange={(e) => setColFeaturedHome(e.target.checked)}
                    className="rounded border-neutral-800 text-blue-600 focus:ring-blue-500"
                  />
                  Featured homepage collection grid display
                </label>
              </div>

              {/* Add products to collection */}
              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Select Products to Include</label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {products.map((p) => {
                    const isIncluded = colProductIds.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        onClick={() => handleToggleProductInCollection(p.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          isIncluded
                            ? 'bg-blue-600/10 border-blue-600 text-blue-400'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-500 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <img src={p.image} className="w-6 h-6 object-contain bg-neutral-900 p-0.5 rounded" alt="" referrerPolicy="no-referrer" />
                          <span className="font-bold">{p.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500">{p.SKU}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setIsCollectionModalOpen(false)}
                  className="bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl animate-bounce"
                >
                  Save Collection
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ==================== INDIVIDUAL ORDER DETAIL MODAL POPUP ==================== */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-xl bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto text-xs font-sans text-neutral-100">
            
            <button
              onClick={() => setSelectedOrderDetails(null)}
              className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-white rounded-full bg-neutral-950"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="border-b border-neutral-800 pb-4 mb-6">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest block mb-1">Transaction Information Sheet</span>
              <h3 className="text-lg font-display font-black text-white uppercase tracking-tight">Order reference: {selectedOrderDetails.id}</h3>
              <p className="text-neutral-500 mt-1 font-semibold">Registered: {new Date(selectedOrderDetails.createdAt).toLocaleString()}</p>
            </div>

            {/* Customer coordinates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-neutral-950 rounded-2xl border border-neutral-800 mb-6">
              <div>
                <span className="text-[9px] text-neutral-500 font-black uppercase tracking-wider">Receiver Information</span>
                <h4 className="text-sm font-black text-white mt-1 leading-none">{selectedOrderDetails.customer.name}</h4>
                <p className="text-neutral-400 font-semibold mt-2">{selectedOrderDetails.customer.phone}</p>
                <p className="text-neutral-400 font-semibold font-mono mt-1 text-[11px]">{selectedOrderDetails.customer.email}</p>
              </div>

              <div>
                <span className="text-[9px] text-neutral-500 font-black uppercase tracking-wider">Delivery Destination</span>
                <p className="text-neutral-300 font-bold mt-1 leading-relaxed">{selectedOrderDetails.customer.address}</p>
              </div>
            </div>

            {/* Purchased device line items */}
            <div className="space-y-3 mb-6">
              <span className="text-[9px] text-neutral-500 font-black uppercase tracking-wider block">Line Items Index</span>
              
              <div className="divide-y divide-neutral-800/60 bg-neutral-950 p-4 rounded-2xl border border-neutral-800">
                {selectedOrderDetails.items.map((it, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between font-semibold">
                    <div className="flex items-center gap-3">
                      <img src={it.product.image} className="w-8 h-8 object-contain bg-neutral-900 p-0.5 rounded" alt="" referrerPolicy="no-referrer" />
                      <div>
                        <h5 className="font-bold text-white text-xs leading-tight">{it.product.name}</h5>
                        {it.selectedStorage || it.selectedColor ? (
                          <span className="text-[9px] text-neutral-500 block mt-0.5">
                            {it.selectedStorage ? `Storage: ${it.selectedStorage}` : ''}
                            {it.selectedColor ? ` | Color: ${it.selectedColor}` : ''}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-neutral-400 text-xs block font-bold">Qty: {it.quantity}</span>
                      <span className="text-blue-500 font-display font-black text-xs block mt-0.5">{formatVal(it.product.price * it.quantity)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment & pricing calculations */}
            <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 space-y-2 mb-6">
              <div className="flex justify-between font-bold text-neutral-400">
                <span>Subtotal Items</span>
                <span>{formatVal(selectedOrderDetails.total - selectedOrderDetails.shippingFee)}</span>
              </div>
              <div className="flex justify-between font-bold text-neutral-400">
                <span>Shipping Delivery Fee</span>
                <span>{formatVal(selectedOrderDetails.shippingFee)}</span>
              </div>
              <div className="flex justify-between text-white font-display font-black text-sm pt-2 border-t border-neutral-800">
                <span>Total Settled Payable</span>
                <span className="text-blue-500">{formatVal(selectedOrderDetails.total)}</span>
              </div>
            </div>

            {/* Change Statuses inside detail popup */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Fulfillment</label>
                <select
                  value={selectedOrderDetails.orderStatus}
                  onChange={(e) => handleUpdateOrderStatus(selectedOrderDetails.id, e.target.value as any)}
                  className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl font-bold uppercase text-[10px] text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-wider mb-2">Payment Status</label>
                <select
                  value={selectedOrderDetails.paymentStatus}
                  onChange={(e) => handleUpdateOrderPaymentStatus(selectedOrderDetails.id, e.target.value as any)}
                  className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl font-bold uppercase text-[10px] text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-neutral-800 mt-6">
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
