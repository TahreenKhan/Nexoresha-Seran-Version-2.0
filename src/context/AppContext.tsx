import React, { createContext, useContext, useState, useEffect } from 'react';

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
  
  currentRoute: string;
  navigateTo: (route: string) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aria Montgomery',
    rating: 5,
    text: 'Seran Mystique has become my absolute signature. It lasts over 12 hours on my skin and I get compliments constantly. It feels so premium and distinct.',
    date: '2026-05-12'
  },
  {
    id: 'r2',
    name: 'Marcus Sterling',
    rating: 5,
    text: 'The Cambodian oud in Oud Imperiale is warm, rich, and sophisticated. Highly recommend for evening events. It has a beautiful depth that generic scents cannot match.',
    date: '2026-06-02'
  },
  {
    id: 'r3',
    name: 'Elena Rostova',
    rating: 4,
    text: 'A gorgeous, soft floral scent with a rich dry down. The packaging and bottle are pure art. Truly fits a luxury lifestyle.',
    date: '2026-06-15'
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation Routing State
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const path = window.location.pathname;
    return path === '/products' ? '/products' : '/';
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

  // Routing synchronization with browser URL
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentRoute(path === '/products' ? '/products' : '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: string) => {
    const target = route === '/products' ? '/products' : '/';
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
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [newReview, ...prev]);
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
        currentRoute,
        navigateTo,
        searchQuery,
        setSearchQuery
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
