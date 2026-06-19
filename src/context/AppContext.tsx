import React, { createContext, useContext, useState, useEffect } from 'react';
import { PERFUMES, type Perfume } from '../data/perfumes';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: number;
  quantity: number;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  isPinned: boolean;
  review?: string;
  location?: string;
  fragrance?: string;
}

export interface PerfumeExtended extends Perfume {
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out Of Stock' | 'Coming Soon';
  badge: 'Luxury Pick' | 'Best Seller' | 'New Arrival' | 'Limited Edition' | 'Exclusive' | '';
  isHidden: boolean;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  size: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  items: OrderItem[];
  total: number;
  status: 'Order Received' | 'Packed' | 'Processing' | 'Dispatched' | 'Out For Delivery' | 'Delivered' | 'Cancelled';
  paymentStatus: 'Pending' | 'Paid' | 'Refunded' | 'Failed';
  date: string;
  address?: string;
}

export interface Collection {
  id: string;
  name: string;
  filterValue: 'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury';
  image: string;
  tagline: string;
  description: string;
}

export interface Announcement {
  id: string;
  type: 'New Launch' | 'Exclusive Collection' | 'Luxury Drop' | 'Seasonal Collection';
  message: string;
  isActive: boolean;
}

export interface BrandStoryData {
  title: string;
  subtitle: string;
  description: string;
  mainQuote: string;
  author: string;
  image1: string;
  image2: string;
}

export interface WhyChooseCard {
  title: string;
  description: string;
}

export interface ContactInfoData {
  phone: string;
  email: string;
  address: string;
  hours: string;
}

export interface FooterContentData {
  aboutText: string;
}

export interface SocialMediaData {
  whatsappUrl: string;
  whatsappEnabled: boolean;
  instagramUrl: string;
  instagramEnabled: boolean;
  youtubeUrl: string;
  youtubeEnabled: boolean;
}

export interface HomepageContent {
  brandStory: BrandStoryData;
  whyChoose: {
    tagline: string;
    title: string;
    description: string;
    cards: WhyChooseCard[];
  };
  reviewsHeader: {
    tagline: string;
    title: string;
    description: string;
  };
  contactInfo: ContactInfoData;
  footerContent: FooterContentData;
  socialMedia?: SocialMediaData;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: { id: string; name: string; price: number; size: number; image: string }, quantity: number) => void;
  removeFromCart: (id: string, size: number) => void;
  updateQuantity: (id: string, size: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  
  reviews: Review[];
  addReview: (review: { name: string; rating: number; text: string }) => void;
  approveReview: (id: string) => void;
  rejectReview: (id: string) => void;
  deleteReview: (id: string) => void;
  togglePinReview: (id: string) => void;
  
  currentRoute: string;
  navigateTo: (route: string) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Admin access state
  isAdmin: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;

  // Product CRUD state
  products: PerfumeExtended[];
  addProduct: (product: Omit<PerfumeExtended, 'id' | 'rating'>) => void;
  updateProduct: (id: string, product: Partial<PerfumeExtended>) => void;
  deleteProduct: (id: string) => void;

  // Orders state
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'date'>) => string;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updatePaymentStatus: (orderId: string, status: Order['paymentStatus']) => void;

  // Collections state
  collections: Collection[];
  addCollection: (collection: Omit<Collection, 'id'>) => void;
  updateCollection: (id: string, collection: Partial<Collection>) => void;
  deleteCollection: (id: string) => void;

  // Announcements state
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  updateAnnouncement: (id: string, announcement: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;

  // Editable Homepage Content
  homepageContent: HomepageContent;
  updateHomepageContent: (content: Partial<HomepageContent>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aria Montgomery',
    rating: 5,
    text: 'Seran Mystique has become my absolute signature. It lasts over 12 hours on my skin and I get compliments constantly. It feels so premium and distinct.',
    date: '2026-05-12',
    status: 'approved',
    isPinned: true
  },
  {
    id: 'r2',
    name: 'Marcus Sterling',
    rating: 5,
    text: 'The Cambodian oud in Oud Imperiale is warm, rich, and sophisticated. Highly recommend for evening events. It has a beautiful depth that generic scents cannot match.',
    date: '2026-06-02',
    status: 'approved',
    isPinned: false
  },
  {
    id: 'r3',
    name: 'Elena Rostova',
    rating: 4,
    text: 'A gorgeous, soft floral scent with a rich dry down. The packaging and bottle are pure art. Truly fits a luxury lifestyle.',
    date: '2026-06-15',
    status: 'approved',
    isPinned: false
  }
];

const INITIAL_PRODUCTS: PerfumeExtended[] = PERFUMES.map(p => ({
  ...p,
  stock: p.bestSeller ? 5 : 20,
  status: p.bestSeller ? 'Low Stock' : 'In Stock',
  badge: p.isFeatured ? 'Luxury Pick' : (p.bestSeller ? 'Best Seller' : (p.isLatest ? 'New Arrival' : '')),
  isHidden: false
}));

const INITIAL_COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    name: "Men's Collection",
    filterValue: 'Men',
    image: '/men_perfume.png',
    tagline: 'Distinctive, raw sophistication',
    description: 'Designed for the modern gentleman, blending raw masculine power with refined sophistication. Earthy vetiver, warm cedarwood, and crisp citrus notes.'
  },
  {
    id: 'c2',
    name: "Women's Collection",
    filterValue: 'Women',
    image: '/women_perfume.png',
    tagline: 'Delicate floral and rich amber trails',
    description: 'Intoxicating floral bouquets capturing the sensuality of Parisian nights. Built around core notes of precious tuberose, jasmine grandiflorum, and white musk.'
  },
  {
    id: 'c3',
    name: "Unisex Collection",
    filterValue: 'Unisex',
    image: '/signature_perfume.png',
    tagline: 'Universal sensory balance',
    description: 'Harmonious blends suitable for any presence. A refreshing Mediterranean breeze mixed with sun-drenched orange blossoms and sea salt.'
  },
  {
    id: 'c4',
    name: "Oud Collection",
    filterValue: 'Oud',
    image: '/oud_perfume.png',
    tagline: 'Royal middle-eastern liquid gold',
    description: 'A majestic scent of rare Cambodian oud wrapped in rich leather and saffron. Pairings of spicy saffron, lavender, and warm amber.'
  },
  {
    id: 'c5',
    name: "Luxury Collection",
    filterValue: 'Luxury',
    image: '/signature_perfume.png',
    tagline: 'Highly concentrated artistic blends',
    description: 'Vibrant Italian bergamot, Mysore sandalwood, exotic cardamom, and dry vetiver. Highly concentrated artistic creations representing pure olfactory art.'
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'SERAN-84920',
    customerName: 'Aria Montgomery',
    customerEmail: 'aria@example.com',
    customerPhone: '+1 555-894-3920',
    items: [
      {
        id: '2',
        name: 'Seran Mystique',
        price: 14000,
        size: 50,
        quantity: 1,
        image: '/signature_perfume.png'
      },
      {
        id: '1',
        name: 'Oud Imperiale',
        price: 12500,
        size: 30,
        quantity: 1,
        image: '/oud_perfume.png'
      }
    ],
    total: 26500,
    status: 'Delivered',
    paymentStatus: 'Paid',
    date: '2026-06-10',
    address: '450 Park Avenue, Apt 12B, New York, NY 10022'
  },
  {
    id: 'SERAN-52391',
    customerName: 'Marcus Sterling',
    customerEmail: 'marcus@example.com',
    customerPhone: '+44 20 7946 0912',
    items: [
      {
        id: '2',
        name: 'Seran Mystique',
        price: 14000,
        size: 100,
        quantity: 1,
        image: '/signature_perfume.png'
      }
    ],
    total: 14000,
    status: 'Processing',
    paymentStatus: 'Paid',
    date: '2026-06-16',
    address: 'Claridge\'s, Brook St, London W1K 4HR, UK'
  },
  {
    id: 'SERAN-10482',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@example.com',
    customerPhone: '+7 903 123-45-67',
    items: [
      {
        id: '3',
        name: 'Nuit Blanche',
        price: 9800,
        size: 50,
        quantity: 1,
        image: '/women_perfume.png'
      }
    ],
    total: 9800,
    status: 'Order Received',
    paymentStatus: 'Pending',
    date: '2026-06-17',
    address: 'Tverskaya St, 12, Moscow, Russia 125009'
  }
];

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    type: 'New Launch',
    message: 'Introducing Aura d\'Or: A warm golden aura of Madagascar Vanilla and Damask Rose. Experience it now.',
    isActive: true
  },
  {
    id: 'a2',
    type: 'Exclusive Collection',
    message: 'The Royal Oud Collection: Handcrafted with rare Cambodian Oud wood. Extremely limited quantities.',
    isActive: true
  }
];

const INITIAL_HOMEPAGE_CONTENT: HomepageContent = {
  brandStory: {
    title: "THE LEGEND OF NEXORESHA SERAN",
    subtitle: "Crafting liquid emotions since 2012",
    description: "Born in the historic alleys of Paris, Nexoresha Seran was founded with a singular, uncompromising vision: to create perfumes that transcend time. We source rare, natural raw materials worldwide—from Cambodian Oud wood to Bulgarian damask rose essences. Each bottle is a hand-crafted work of art, designed to define presence, elegance, and identity.",
    mainQuote: "A fragrance is the most intense form of memory. It is the unspoken signature of your presence.",
    author: "Nexoresha Seran, Founder",
    image1: "/signature_perfume.png",
    image2: "/oud_perfume.png"
  },
  whyChoose: {
    tagline: "THE SERAN DIFFERENCE",
    title: "Why Choose Seran",
    description: "Crafting presence and luxury through rigorous artisanal standards.",
    cards: [
      {
        title: "Premium Ingredients",
        description: "We source rare, natural raw materials worldwide—from Cambodian Oud wood to Bulgarian damask rose essences."
      },
      {
        title: "Long Lasting Performance",
        description: "With high oil concentrations (Extrait de Parfum), our scents linger elegantly on skin for over 12 hours."
      },
      {
        title: "Luxury Packaging",
        description: "Each bottle rests inside a hand-crafted soft-linen box lined with silk fabric, secured by wax seals."
      },
      {
        title: "Worldwide Delivery",
        description: "Our secure temperature-controlled white-glove shipping delivers your fragrances anywhere globally."
      }
    ]
  },
  reviewsHeader: {
    tagline: "TESTIMONIALS",
    title: "What Our Customers Say",
    description: "Read authentic reviews from our distinguished collectors around the globe."
  },
  contactInfo: {
    phone: "+33 1 42 68 53 00 (Immediate replies)",
    email: "concierge@nexoreshaseran.com",
    address: "Nexoresha Seran Flagship, 12 Rue de la Paix, Paris, France 75002",
    hours: "Monday – Saturday: 10:00 AM – 8:00 PM CET | Sunday: Closed / Appointments Only"
  },
  footerContent: {
    aboutText: "A premium, luxury fragrance boutique focused on designing signature oud collections and bespoke perfumes that define presence, elegance, and identity."
  },
  socialMedia: {
    whatsappUrl: "https://wa.me/33142685300",
    whatsappEnabled: true,
    instagramUrl: "https://instagram.com/nexoreshaseran",
    instagramEnabled: true,
    youtubeUrl: "https://youtube.com/c/nexoreshaseran",
    youtubeEnabled: true
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation Routing State
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const path = window.location.pathname;
    return (path === '/products' || path === '/admin') ? path : '/';
  });

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('seran_cart');
    return stored ? JSON.parse(stored) : [];
  });
  const [isCartOpen, setCartOpen] = useState(false);

  // Wishlist State
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = localStorage.getItem('seran_wishlist');
    return stored ? JSON.parse(stored) : [];
  });

  // Reviews State
  const [reviews, setReviews] = useState<Review[]>(() => {
    const stored = localStorage.getItem('seran_reviews');
    return stored ? JSON.parse(stored) : INITIAL_REVIEWS;
  });

  // Global Search
  const [searchQuery, setSearchQuery] = useState('');

  // Admin access state
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('seran_is_admin') === 'true';
  });

  // Products CRUD State
  const [products, setProducts] = useState<PerfumeExtended[]>(() => {
    const stored = localStorage.getItem('seran_products');
    return stored ? JSON.parse(stored) : INITIAL_PRODUCTS;
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('seran_orders');
    return stored ? JSON.parse(stored) : INITIAL_ORDERS;
  });

  // Collections State
  const [collections, setCollections] = useState<Collection[]>(() => {
    const stored = localStorage.getItem('seran_collections');
    return stored ? JSON.parse(stored) : INITIAL_COLLECTIONS;
  });

  // Announcements State
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const stored = localStorage.getItem('seran_announcements');
    return stored ? JSON.parse(stored) : INITIAL_ANNOUNCEMENTS;
  });

  // Editable Homepage Content State
  const [homepageContent, setHomepageContent] = useState<HomepageContent>(() => {
    const stored = localStorage.getItem('seran_homepage_content');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (!parsed.socialMedia) {
        parsed.socialMedia = {
          whatsappUrl: "https://wa.me/33142685300",
          whatsappEnabled: true,
          instagramUrl: "https://instagram.com/nexoreshaseran",
          instagramEnabled: true,
          youtubeUrl: "https://youtube.com/c/nexoreshaseran",
          youtubeEnabled: true
        };
      }
      return parsed;
    }
    return INITIAL_HOMEPAGE_CONTENT;
  });

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('seran_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('seran_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('seran_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('seran_is_admin', String(isAdmin));
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('seran_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('seran_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('seran_collections', JSON.stringify(collections));
  }, [collections]);

  useEffect(() => {
    localStorage.setItem('seran_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('seran_homepage_content', JSON.stringify(homepageContent));
  }, [homepageContent]);

  // Routing synchronization with browser URL
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentRoute((path === '/products' || path === '/admin') ? path : '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: string) => {
    const target = (route === '/products' || route === '/admin') ? route : '/';
    setCurrentRoute(target);
    window.history.pushState({}, '', target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const addToCart = (
    item: { id: string; name: string; price: number; size: number; image: string },
    quantity: number
  ) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (i) => i.id === item.id && i.size === item.size
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prevCart, { ...item, quantity }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id: string, size: number) => {
    setCart((prevCart) => prevCart.filter((i) => !(i.id === id && i.size === size)));
  };

  const updateQuantity = (id: string, size: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((i) => (i.id === id && i.size === size ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Wishlist operations
  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isInWishlist = (id: string) => wishlist.includes(id);

  // Reviews operations
  const addReview = (review: { name: string; rating: number; text: string }) => {
    const newReview: Review = {
      id: 'r_' + Date.now(),
      name: review.name,
      rating: review.rating,
      text: review.text,
      date: new Date().toISOString().split('T')[0],
      status: 'approved', // Immediately approved to show in the carousel
      isPinned: false
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const approveReview = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' } : r))
    );
  };

  const rejectReview = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r))
    );
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const togglePinReview = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isPinned: !r.isPinned } : r))
    );
  };

  // Admin access handlers
  const loginAdmin = (email: string, password: string): boolean => {
    if (email === 'admin@nexoresha.com' && password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    if (currentRoute === '/admin') {
      navigateTo('/');
    }
  };

  // Product CRUD Handlers
  const addProduct = (product: Omit<PerfumeExtended, 'id' | 'rating'>) => {
    const newProduct: PerfumeExtended = {
      ...product,
      id: String(Date.now()),
      rating: 5.0
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id: string, updatedFields: Partial<PerfumeExtended>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Order Handlers
  const createOrder = (orderData: Omit<Order, 'id' | 'date'>): string => {
    const orderId = 'SERAN-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: new Date().toISOString().split('T')[0]
    };
    setOrders((prev) => [newOrder, ...prev]);
    return orderId;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const updatePaymentStatus = (orderId: string, paymentStatus: Order['paymentStatus']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, paymentStatus } : o))
    );
  };

  // Collections CRUD Handlers
  const addCollection = (colData: Omit<Collection, 'id'>) => {
    const newCollection: Collection = {
      ...colData,
      id: 'c_' + Date.now()
    };
    setCollections((prev) => [...prev, newCollection]);
  };

  const updateCollection = (id: string, updatedFields: Partial<Collection>) => {
    setCollections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
  };

  const deleteCollection = (id: string) => {
    setCollections((prev) => prev.filter((c) => c.id !== id));
  };

  // Announcements Handlers
  const addAnnouncement = (announceData: Omit<Announcement, 'id'>) => {
    const newAnnounce: Announcement = {
      ...announceData,
      id: 'a_' + Date.now()
    };
    setAnnouncements((prev) => [...prev, newAnnounce]);
  };

  const updateAnnouncement = (id: string, updatedFields: Partial<Announcement>) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updatedFields } : a))
    );
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  // Homepage Content Handlers
  const updateHomepageContent = (updatedContent: Partial<HomepageContent>) => {
    setHomepageContent((prev) => ({
      ...prev,
      ...updatedContent
    }));
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setCartOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        reviews,
        addReview,
        approveReview,
        rejectReview,
        deleteReview,
        togglePinReview,
        currentRoute,
        navigateTo,
        searchQuery,
        setSearchQuery,
        isAdmin,
        loginAdmin,
        logoutAdmin,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        orders,
        createOrder,
        updateOrderStatus,
        updatePaymentStatus,
        collections,
        addCollection,
        updateCollection,
        deleteCollection,
        announcements,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        homepageContent,
        updateHomepageContent
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

