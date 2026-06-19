import React, { createContext, useContext, useState, useEffect } from 'react';
import { PERFUMES, type Perfume } from '../data/perfumes';
import { supabase, isSupabaseConfigured } from '../supabaseClient';

export interface UserProfile {
  email: string;
  name?: string;
  avatarUrl?: string;
  phone?: string;
  address?: string;
  city?: string;
  zipCode?: string;
  password?: string;
}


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
  type: string;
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
  addReview: (review: { name: string; rating: number; text: string }) => Promise<void>;
  approveReview: (id: string) => Promise<void>;
  rejectReview: (id: string) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  togglePinReview: (id: string) => Promise<void>;
  
  currentRoute: string;
  navigateTo: (route: string) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  isLoginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  updateUserProfile: (profileData: Partial<UserProfile>) => void;
  loginMember: (email: string, name: string) => void;
  registerUser: (email: string, password: string, name: string, phone: string) => Promise<boolean>;
  loginUser: (email: string, password: string) => Promise<boolean>;
  verifyOtpCode: (email: string, token: string) => Promise<boolean>;
  resendOtpCode: (email: string) => Promise<boolean>;


  // Admin access state
  isAdmin: boolean;
  user: UserProfile | null;
  loginAdmin: (email: string, password: string) => Promise<boolean>;
  logoutAdmin: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetProductsToDefault: () => Promise<void>;
  resetCollectionsToDefault: () => Promise<void>;

  // Product CRUD state
  products: PerfumeExtended[];
  addProduct: (product: Omit<PerfumeExtended, 'id' | 'rating'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<PerfumeExtended>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;

  // Orders state
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'date'>) => string;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updatePaymentStatus: (orderId: string, status: Order['paymentStatus']) => void;

  // Collections state
  collections: Collection[];
  addCollection: (collection: Omit<Collection, 'id'>) => Promise<void>;
  updateCollection: (id: string, collection: Partial<Collection>) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;

  // Announcements state
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => Promise<void>;
  updateAnnouncement: (id: string, announcement: Partial<Announcement>) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;

  // Editable Homepage Content
  homepageContent: HomepageContent;
  updateHomepageContent: (content: Partial<HomepageContent>) => Promise<void>;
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

  // Login Modal state
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  // Admin access state
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('seran_is_admin') === 'true';
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('seran_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<UserProfile[]>(() => {
    const stored = localStorage.getItem('seran_registered_users');
    return stored ? JSON.parse(stored) : [];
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

  // Load initial data from Supabase if configured
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    const loadData = async () => {
      try {
        const [
          { data: pData },
          { data: cData },
          { data: aData },
          { data: rData },
          { data: hData }
        ] = await Promise.all([
          supabase.from('products').select('*').order('createdAt', { ascending: false }),
          supabase.from('collections').select('*'),
          supabase.from('announcements').select('*'),
          supabase.from('reviews').select('*').order('createdAt', { ascending: false }),
          supabase.from('homepage_content').select('content').eq('id', 'main').maybeSingle()
        ]);

        if (pData) setProducts(pData as PerfumeExtended[]);
        if (cData) setCollections(cData as Collection[]);
        if (aData) setAnnouncements(aData as Announcement[]);
        if (rData) setReviews(rData as Review[]);
        if (hData?.content) setHomepageContent(hData.content as HomepageContent);
      } catch (err) {
        console.error('Error loading data from Supabase:', err);
      }
    };

    loadData();
  }, []);

  // Listen to Supabase Auth Changes
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      const u = session?.user;
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@nexoresha.com';
      if (u) {
        setUser({
          email: u.email || '',
          name: u.user_metadata?.full_name || u.user_metadata?.name || 'Valued Collector',
          avatarUrl: u.user_metadata?.avatar_url || u.user_metadata?.picture,
          phone: u.user_metadata?.phone || u.phone || '',
          address: u.user_metadata?.address || '',
          city: u.user_metadata?.city || '',
          zipCode: u.user_metadata?.zipCode || ''
        });
        if (u.email === adminEmail) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      }
      // Do not clear the state here when session is null. This preserves local admin override logic on refresh.
    });

    // Listen to changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const u = session?.user;
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@nexoresha.com';
      if (u) {
        setUser({
          email: u.email || '',
          name: u.user_metadata?.full_name || u.user_metadata?.name || 'Valued Collector',
          avatarUrl: u.user_metadata?.avatar_url || u.user_metadata?.picture,
          phone: u.user_metadata?.phone || u.phone || '',
          address: u.user_metadata?.address || '',
          city: u.user_metadata?.city || '',
          zipCode: u.user_metadata?.zipCode || ''
        });
        if (u.email === adminEmail) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } else if (event === 'SIGNED_OUT') {
        // Only wipe user state on explicit SIGNED_OUT event
        setUser(null);
        setIsAdmin(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Sync user state to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('seran_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('seran_user');
    }
  }, [user]);

  // Sync state to localStorage (always runs as fallback/local cache)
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
      setCurrentRoute((path === '/products' || path === '/admin' || path === '/profile') ? path : '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: string) => {
    const target = (route === '/products' || route === '/admin' || route === '/profile') ? route : '/';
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
  const addReview = async (review: { name: string; rating: number; text: string }) => {
    const newReview: Review = {
      id: 'r_' + Date.now(),
      name: review.name,
      rating: review.rating,
      text: review.text,
      date: new Date().toISOString().split('T')[0],
      status: 'pending', // Default to pending for admin approval
      isPinned: false
    };
    setReviews((prev) => [newReview, ...prev]);

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('reviews').insert([newReview]);
      if (error) console.error('Error inserting review:', error);
    }
  };

  const approveReview = async (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' } : r))
    );

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('reviews').update({ status: 'approved' }).eq('id', id);
      if (error) console.error('Error approving review:', error);
    }
  };

  const rejectReview = async (id: string) => {
    await deleteReview(id);
  };

  const deleteReview = async (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('reviews').delete().eq('id', id);
      if (error) console.error('Error deleting review:', error);
    }
  };

  const togglePinReview = async (id: string) => {
    let newPinnedVal = false;
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          newPinnedVal = !r.isPinned;
          return { ...r, isPinned: newPinnedVal };
        }
        return r;
      })
    );

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('reviews').update({ isPinned: newPinnedVal }).eq('id', id);
      if (error) console.error('Error pinning review:', error);
    }
  };

  // Admin access handlers
  const loginAdmin = async (email: string, password: string): Promise<boolean> => {
    // Check local admin credentials override first (so admin credentials managed from .env work)
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@nexoresha.com';
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';
    if (email === adminEmail && password === adminPassword) {
      setIsAdmin(true);
      setUser({
        email: adminEmail,
        name: 'Maison Admin'
      });
      return true;
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) {
        console.error('Login error:', error.message);
        return false;
      }
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@nexoresha.com';
      if (data.user && data.user.email === adminEmail) {
        setIsAdmin(true);
        return true;
      } else {
        // Authenticated but not an admin, sign out
        await supabase.auth.signOut();
        return false;
      }
    }
    return false;
  };

  const logoutAdmin = async () => {
    setIsAdmin(false);
    setUser(null);
    localStorage.removeItem('seran_user');
    localStorage.setItem('seran_is_admin', 'false');
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    if (currentRoute === '/admin') {
      navigateTo('/');
    }
  };

  const loginWithGoogle = async () => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) {
        console.error('Google OAuth sign-in error:', error.message);
      }
    } else {
      // Offline fallback: login a mock user with a Google account profile photo from Unsplash
      setIsAdmin(false);
      setUser({
        email: 'collector@gmail.com',
        name: 'Maison Collector (Google)',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        phone: '+91 98765 43210',
        address: '12 Rue de la Paix',
        city: 'Paris',
        zipCode: '75002'
      });
    }
  };

  const resetProductsToDefault = async () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.setItem('seran_products', JSON.stringify(INITIAL_PRODUCTS));
    if (isSupabaseConfigured()) {
      try {
        await supabase.from('products').delete().neq('id', '');
        const { error } = await supabase.from('products').insert(INITIAL_PRODUCTS);
        if (error) throw error;
      } catch (err) {
        console.error('Error resetting products in Supabase:', err);
        throw err;
      }
    }
  };

  const resetCollectionsToDefault = async () => {
    setCollections(INITIAL_COLLECTIONS);
    localStorage.setItem('seran_collections', JSON.stringify(INITIAL_COLLECTIONS));
    if (isSupabaseConfigured()) {
      try {
        await supabase.from('collections').delete().neq('id', '');
        const { error } = await supabase.from('collections').insert(INITIAL_COLLECTIONS);
        if (error) throw error;
      } catch (err) {
        console.error('Error resetting collections in Supabase:', err);
        throw err;
      }
    }
  };

  // Product CRUD Handlers
  const addProduct = async (product: Omit<PerfumeExtended, 'id' | 'rating'>) => {
    const newProduct: PerfumeExtended = {
      ...product,
      id: String(Date.now()),
      rating: 5.0
    };
    setProducts((prev) => [newProduct, ...prev]);

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('products').insert([newProduct]);
      if (error) {
        console.error('Error inserting product:', error);
        throw error;
      }
    }
  };

  const updateProduct = async (id: string, updatedFields: Partial<PerfumeExtended>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('products').update(updatedFields).eq('id', id);
      if (error) {
        console.error('Error updating product:', error);
        throw error;
      }
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        console.error('Error deleting product:', error);
        throw error;
      }
    }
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
  const addCollection = async (colData: Omit<Collection, 'id'>) => {
    const newCollection: Collection = {
      ...colData,
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 11)
    };
    setCollections((prev) => [...prev, newCollection]);

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('collections').insert([newCollection]);
      if (error) {
        console.error('Error inserting collection:', error);
        throw error;
      }
    }
  };

  const updateCollection = async (id: string, updatedFields: Partial<Collection>) => {
    setCollections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('collections').update(updatedFields).eq('id', id);
      if (error) {
        console.error('Error updating collection:', error);
        throw error;
      }
    }
  };

  const deleteCollection = async (id: string) => {
    setCollections((prev) => prev.filter((c) => c.id !== id));

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('collections').delete().eq('id', id);
      if (error) {
        console.error('Error deleting collection:', error);
        throw error;
      }
    }
  };

  // Announcements Handlers
  const addAnnouncement = async (announceData: Omit<Announcement, 'id'>) => {
    const newAnnounce: Announcement = {
      ...announceData,
      id: 'a_' + Date.now()
    };
    setAnnouncements((prev) => [...prev, newAnnounce]);

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('announcements').insert([newAnnounce]);
      if (error) console.error('Error inserting announcement:', error);
    }
  };

  const updateAnnouncement = async (id: string, updatedFields: Partial<Announcement>) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updatedFields } : a))
    );

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('announcements').update(updatedFields).eq('id', id);
      if (error) console.error('Error updating announcement:', error);
    }
  };

  const deleteAnnouncement = async (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('announcements').delete().eq('id', id);
      if (error) console.error('Error deleting announcement:', error);
    }
  };

  // Homepage Content Handlers
  const updateHomepageContent = async (updatedContent: Partial<HomepageContent>) => {
    const nextContent = {
      ...homepageContent,
      ...updatedContent
    };
    setHomepageContent(nextContent);

    if (isSupabaseConfigured()) {
      const { error } = await supabase
        .from('homepage_content')
        .upsert({ id: 'main', content: nextContent });
      if (error) console.error('Error updating homepage content:', error);
    }
  };

  const updateUserProfile = (profileData: Partial<UserProfile>) => {
    setUser(prev => {
      if (!prev) return null;
      const updatedUser = { ...prev, ...profileData };
      
      // Update in registeredUsers list too
      const updatedList = registeredUsers.map(u => 
        u.email.toLowerCase() === prev.email.toLowerCase() ? { ...u, ...profileData } : u
      );
      setRegisteredUsers(updatedList);
      localStorage.setItem('seran_registered_users', JSON.stringify(updatedList));

      if (isSupabaseConfigured()) {
        const supabaseData: any = {};
        if (profileData.name !== undefined) supabaseData.full_name = profileData.name;
        if (profileData.phone !== undefined) supabaseData.phone = profileData.phone;
        if (profileData.address !== undefined) supabaseData.address = profileData.address;
        if (profileData.city !== undefined) supabaseData.city = profileData.city;
        if (profileData.zipCode !== undefined) supabaseData.zipCode = profileData.zipCode;

        supabase.auth.updateUser({
          data: supabaseData
        }).then(({ error }) => {
          if (error) console.error('Error updating user metadata in Supabase:', error);
        });
      }
      
      return updatedUser;
    });
  };

  const loginMember = (email: string, name: string) => {
    setIsAdmin(false);
    setUser({
      email,
      name: name || 'Valued Collector',
      phone: '',
      address: '',
      city: '',
      zipCode: ''
    });
  };

  const registerUser = async (email: string, password: string, name: string, phone: string): Promise<boolean> => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            phone: phone
          },
          emailRedirectTo: window.location.origin
        }
      });
      if (error) {
        console.error('Supabase Sign Up error:', error);
        let message = error.message;
        if (!message || message === '{}') {
          if (error.status === 500) {
            message = 'Supabase SMTP/Email service error: "Error sending confirmation email". Please configure SMTP in your Supabase Project Settings (Auth > Email Templates > Confirm signup) or verify SMTP credentials.';
          } else if (error.status === 429) {
            message = 'Signup limit exceeded. Supabase only allows 3 confirmation emails per hour on the default plan. Please wait or use a different email.';
          } else {
            message = `Registration failed (status: ${error.status || 'unknown'}).`;
          }
        }
        throw new Error(message);
      }
      return true;
    } else {
      // Offline mode check and registration (registration finishes on verifyOtpCode in offline mode)
      const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) return false;
      
      // We will perform the actual local storage save call inside verifyOtpCode or here depending on OTP flow.
      // In offline mode, the signup modal calls registerUser only after mock OTP matches.
      const newUser: UserProfile = {
        email,
        name,
        phone,
        password,
        address: '',
        city: '',
        zipCode: ''
      };
      
      const updatedList = [...registeredUsers, newUser];
      setRegisteredUsers(updatedList);
      localStorage.setItem('seran_registered_users', JSON.stringify(updatedList));
      
      setUser(newUser);
      setIsAdmin(false);
      return true;
    }
  };

  const verifyOtpCode = async (email: string, token: string): Promise<boolean> => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'signup'
      });
      if (error) {
        console.error('Supabase OTP verification error:', error);
        let message = error.message;
        if (!message || message === '{}') {
          message = 'Verification failed. The code might be incorrect or expired.';
        }
        throw new Error(message);
      }
      return !!data.user;
    }
    return true;
  };

  const resendOtpCode = async (email: string): Promise<boolean> => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: window.location.origin
        }
      });
      if (error) {
        console.error('Supabase OTP resend error:', error);
        let message = error.message;
        if (!message || message === '{}') {
          if (error.status === 429) {
            message = 'Resend rate limit exceeded. Please wait a while before requesting again.';
          } else {
            message = 'Failed to resend confirmation email.';
          }
        }
        throw new Error(message);
      }
      return true;
    }
    return true;
  };

  const loginUser = async (email: string, password: string): Promise<boolean> => {
    // 1. Check if Admin email & password match from environment
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@nexoresha.com';
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';
    
    if (email.toLowerCase() === adminEmail.toLowerCase() && password === adminPassword) {
      setIsAdmin(true);
      setUser({
        email: adminEmail,
        name: 'Maison Admin'
      });
      return true;
    }

    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        console.error('Supabase Login error:', error);
        let message = error.message;
        if (!message || message === '{}') {
          message = 'Invalid email or password.';
        }
        throw new Error(message);
      }
      return true;
    }

    // 2. Check if normal registered user
    const found = registeredUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      setIsAdmin(false);
      setUser(found);
      return true;
    }
    return false;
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
        isLoginModalOpen,
        setLoginModalOpen,
        updateUserProfile,
        loginMember,
        registerUser,
        loginUser,
        verifyOtpCode,
        resendOtpCode,

        isAdmin,
        user,
        loginAdmin,
        logoutAdmin,
        loginWithGoogle,
        resetProductsToDefault,
        resetCollectionsToDefault,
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

