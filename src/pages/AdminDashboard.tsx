import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useApp, type PerfumeExtended, type Order, type Announcement } from '../context/AppContext';
import { 
  TrendingUp, Package, ShoppingCart, Star, Plus, Edit2, Trash2, Eye, EyeOff, X, 
  Settings, Volume2, Layers, ChevronRight, Pin, LogOut, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'overview' | 'products' | 'orders' | 'collections' | 'reviews' | 'announcements' | 'settings';

// Animated CountUp Helper Component using requestAnimationFrame and easeOutCubic decay
const CountUp: React.FC<{ to: number; prefix?: string; suffix?: string; duration?: number }> = ({ to, prefix = '', suffix = '', duration = 1200 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(easeProgress * to));
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [to, duration]);

  return <>{prefix}{count.toLocaleString('en-IN')}{suffix}</>;
};

// Generic Custom React Dropdown for luxury status selection
interface StatusDropdownProps<T extends string> {
  currentStatus: T;
  onStatusChange: (status: T) => void;
  options: T[];
  getStyles: (status: T) => { bg: string; color: string; border: string };
}

function StatusDropdown<T extends string>({
  currentStatus,
  onStatusChange,
  options,
  getStyles
}: StatusDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, bottom: 0, left: 0, width: 0, openUpward: false });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const st = getStyles(currentStatus);

  const updateCoords = () => {
    if (dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const heightOfDropdown = 220;
      const openUpward = spaceBelow < heightOfDropdown && rect.top > heightOfDropdown;

      setCoords({
        top: rect.bottom + 8,
        bottom: window.innerHeight - rect.top + 8,
        left: rect.left,
        width: Math.max(rect.width, 170),
        openUpward
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      updateCoords();
      window.addEventListener('scroll', updateCoords, true);
      window.addEventListener('resize', updateCoords);
    }
    return () => {
      window.removeEventListener('scroll', updateCoords, true);
      window.removeEventListener('resize', updateCoords);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef} style={{ display: 'inline-block' }}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '0.5rem 1.15rem',
          fontSize: '0.72rem',
          fontWeight: 600,
          borderRadius: '30px',
          border: st.border,
          backgroundColor: st.bg,
          color: st.color,
          cursor: 'pointer',
          outline: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
          boxShadow: isOpen ? '0 0 10px rgba(180, 138, 90, 0.15)' : 'none'
        }}
        className="luxury-status-trigger"
      >
        <span>{currentStatus}</span>
        <span style={{ 
          fontSize: '0.5rem', 
          transition: 'transform 0.3s ease', 
          transform: isOpen ? 'rotate(180deg)' : 'none',
          display: 'inline-block'
        }}>▼</span>
      </button>

      {isOpen && createPortal(
        <>
          {/* Transparent click-outside backdrop */}
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 99998,
              backgroundColor: 'transparent'
            }}
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: coords.openUpward ? -8 : 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: coords.openUpward ? -8 : 8, scale: 0.95 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: coords.openUpward ? 'auto' : coords.top,
              bottom: coords.openUpward ? coords.bottom : 'auto',
              left: coords.left,
              width: coords.width,
              zIndex: 99999,
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '0.4rem',
              minWidth: '170px',
              boxShadow: '0 10px 25px rgba(47, 41, 35, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.2rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {options.map((opt) => {
              const optSt = getStyles(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onStatusChange(opt);
                    setIsOpen(false);
                  }}
                  style={{
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: currentStatus === opt ? 'rgba(180, 138, 90, 0.05)' : 'transparent',
                    color: currentStatus === opt ? 'var(--accent-color)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                    e.currentTarget.style.color = 'var(--accent-color)';
                  }}
                  onMouseLeave={(e) => {
                    if (currentStatus !== opt) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }
                  }}
                >
                  <span>{opt}</span>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: optSt.color
                  }} />
                </button>
              );
            })}
          </motion.div>
        </>,
        document.body
      )}
    </div>
  );
}

const DEFAULTS = {
  brandStory: {
    title: "THE LEGEND OF NEXORESHA SERAN",
    subtitle: "Crafting liquid emotions since 2012",
    description: "Born in the historic alleys of Paris, Nexoresha Seran was founded with a uncompromising vision: to create perfumes that transcend time. We source rare, natural raw materials worldwide—from Cambodian Oud wood to Bulgarian damask rose essences. Each bottle is a hand-crafted work of art, designed to define presence, elegance, and identity.",
    mainQuote: "A fragrance is the most intense form of memory. It is the unspoken signature of your presence.",
    author: "Nexoresha Seran, Founder",
    image1: "/signature_perfume.png",
    image2: "/oud_perfume.png"
  },
  contactInfo: {
    phone: "+33 1 42 68 53 00 (Immediate replies)",
    email: "concierge@nexoreshaseran.com",
    address: "Nexoresha Seran Flagship, 12 Rue de la Paix, Paris, France 75002",
    hours: "Monday – Saturday: 10:00 AM – 8:00 PM CET | Sunday: Closed / Appointments Only"
  },
  storeTax: 18,
  delivery: {
    courierPartner: "Maison Express Logistics",
    dispatchDuration: "24 - 48 Hours"
  },
  notifications: {
    orderEmail: true,
    lowStock: true,
    whatsApp: false
  },
  appearance: {
    font: 'Montserrat',
    accent: 'Warm Champagne',
    motion: 'Slow & Cinematic'
  },
  footer: {
    aboutText: "A premium, luxury fragrance boutique focused on designing signature oud collections and bespoke perfumes that define presence, elegance, and identity."
  },
  social: {
    whatsappUrl: "https://wa.me/33142685300",
    whatsappEnabled: true,
    instagramUrl: "https://instagram.com/nexoreshaseran",
    instagramEnabled: true,
    youtubeUrl: "https://youtube.com/c/nexoreshaseran",
    youtubeEnabled: true
  }
};

export const AdminDashboard: React.FC = () => {
  const {
    products, addProduct, updateProduct, deleteProduct,
    orders, updateOrderStatus, updatePaymentStatus,
    collections, addCollection, updateCollection, deleteCollection,
    announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement,
    reviews, approveReview, rejectReview, deleteReview, togglePinReview,
    homepageContent, updateHomepageContent, logoutAdmin
  } = useApp();

  // Secure Delete/Reject Confirmation Modal State
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);
  const [confirmTitle, setConfirmTitle] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [confirmItemName, setConfirmItemName] = useState('');

  const triggerConfirmation = (title: string, message: string, itemName: string, action: () => void) => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmItemName(itemName);
    setConfirmAction(() => action);
    setConfirmOpen(true);
  };



  // Save Settings Confirmation Modal State
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false);

  const renderSettingLabelWithReset = (label: string, onReset: () => void) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
      <label style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.8rem', fontWeight: 500 }}>{label}</label>
      <button
        type="button"
        onClick={onReset}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--accent-color)',
          fontSize: '0.65rem',
          cursor: 'pointer',
          padding: 0,
          textDecoration: 'underline',
          opacity: 0.8,
          fontFamily: 'var(--font-sans)',
          transition: 'opacity 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
      >
        Reset to Default
      </button>
    </div>
  );

  // Controlled states for previously static Settings fields
  const [storeTax, setStoreTax] = useState<number>(() => {
    const cached = localStorage.getItem('seran_settings_store_tax');
    return cached ? Number(cached) : DEFAULTS.storeTax;
  });
  const [courierPartner, setCourierPartner] = useState<string>(() => {
    const cached = localStorage.getItem('seran_settings_courier_partner');
    return cached ? cached : DEFAULTS.delivery.courierPartner;
  });
  const [dispatchDuration, setDispatchDuration] = useState<string>(() => {
    const cached = localStorage.getItem('seran_settings_dispatch_duration');
    return cached ? cached : DEFAULTS.delivery.dispatchDuration;
  });

  // Custom Category State for Announcements
  const [customAnnCategory, setCustomAnnCategory] = useState('');

  const [collectionDrafts, setCollectionDrafts] = useState<Record<string, { name: string; tagline: string; description: string }>>({});
  const [updatingCollectionId, setUpdatingCollectionId] = useState<string | null>(null);
  const [successCollectionId, setSuccessCollectionId] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals / Forms States
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<PerfumeExtended | null>(null);
  
  // Product Form State
  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState(10000);
  const [pCategory, setPCategory] = useState<'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury'>('Men');
  const [pStock, setPStock] = useState(15);
  const [pStatus, setPStatus] = useState<PerfumeExtended['status']>('In Stock');
  const [pBadge, setPBadge] = useState<PerfumeExtended['badge']>('');
  const [pDescription, setPDescription] = useState('');
  const [pLongDesc, setPLongDesc] = useState('');
  const [pImage, setPImage] = useState('/signature_perfume.png');
  const [pTopNotes, setPTopNotes] = useState('');
  const [pHeartNotes, setPHeartNotes] = useState('');
  const [pBaseNotes, setPBaseNotes] = useState('');
  const [pNotes, setPNotes] = useState<string>('Woody, Floral');

  // Custom Image Upload Refs/States
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Settings State
  const [brandStoryForm, setBrandStoryForm] = useState({ ...homepageContent.brandStory });
  const [whyChooseForm] = useState({ ...homepageContent.whyChoose });
  const [reviewsHeaderForm] = useState({ ...homepageContent.reviewsHeader });
  const [contactInfoForm, setContactInfoForm] = useState({ ...homepageContent.contactInfo });
  const [footerContentForm, setFooterContentForm] = useState({ ...homepageContent.footerContent });

  const defaultSocial = homepageContent.socialMedia || {
    whatsappUrl: "https://wa.me/33142685300",
    whatsappEnabled: true,
    instagramUrl: "https://instagram.com/nexoreshaseran",
    instagramEnabled: true,
    youtubeUrl: "https://youtube.com/c/nexoreshaseran",
    youtubeEnabled: true
  };
  const [socialMediaForm, setSocialMediaForm] = useState({ ...defaultSocial });

  // Mock Settings States
  const [notifOrderEmail, setNotifOrderEmail] = useState(true);
  const [notifLowStock, setNotifLowStock] = useState(true);
  const [notifWhatsApp, setNotifWhatsApp] = useState(false);

  const [appearanceFont, setAppearanceFont] = useState('Montserrat');
  const [appearanceAccent, setAppearanceAccent] = useState('Warm Champagne');
  const [appearanceMotion, setAppearanceMotion] = useState('Slow & Cinematic');

  // Load mock settings on mount
  useEffect(() => {
    const cachedNotifs = localStorage.getItem('seran_settings_notifications');
    if (cachedNotifs) {
      const parsed = JSON.parse(cachedNotifs);
      setNotifOrderEmail(parsed.orderEmail ?? true);
      setNotifLowStock(parsed.lowStock ?? true);
      setNotifWhatsApp(parsed.whatsApp ?? false);
    }
    const cachedAppearance = localStorage.getItem('seran_settings_appearance');
    if (cachedAppearance) {
      const parsed = JSON.parse(cachedAppearance);
      setAppearanceFont(parsed.font ?? 'Montserrat');
      setAppearanceAccent(parsed.accent ?? 'Warm Champagne');
      setAppearanceMotion(parsed.motion ?? 'Slow & Cinematic');
    }
  }, []);

  // Announcement Form State
  const [newAnnType, setNewAnnType] = useState<Announcement['type']>('New Launch');
  const [newAnnMsg, setNewAnnMsg] = useState('');

  // Announcement Edit States
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [editAnnMsg, setEditAnnMsg] = useState('');
  const [editAnnType, setEditAnnType] = useState<string>('New Launch');
  const [editCustomAnnCategory, setEditCustomAnnCategory] = useState('');

  const startEditingAnnouncement = (ann: Announcement) => {
    setEditingAnnId(ann.id);
    setEditAnnMsg(ann.message);
    const standardCategories = ['New Launch', 'Exclusive Collection', 'Luxury Drop', 'Seasonal Collection'];
    if (standardCategories.includes(ann.type)) {
      setEditAnnType(ann.type);
      setEditCustomAnnCategory('');
    } else {
      setEditAnnType('Custom');
      setEditCustomAnnCategory(ann.type);
    }
  };

  const handleSaveAnnouncementEdit = async (id: string) => {
    if (!editAnnMsg.trim()) return;
    const finalType = editAnnType === 'Custom' ? (editCustomAnnCategory.trim() || 'Custom') : editAnnType;
    try {
      await updateAnnouncement(id, {
        type: finalType,
        message: editAnnMsg
      });
      setEditingAnnId(null);
    } catch (err: any) {
      alert(`Failed to update announcement: ${err.message}`);
    }
  };

  // Collection Form State
  const [cName, setCName] = useState('');
  const [cFilter, setCFilter] = useState<'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury'>('Men');
  const [cTagline, setCTagline] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cImage, setCImage] = useState<string>('');
  const [cImageError, setCImageError] = useState<string | null>(null);
  const [isDraggingCollection, setIsDraggingCollection] = useState(false);
  const collectionFileInputRef = useRef<HTMLInputElement>(null);

  const handleCollectionImageFile = (file: File) => {
    const validFormats = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validFormats.includes(file.type)) {
      setCImageError('We only accept JPG, PNG, and WEBP formats for our visual presentation.');
      setCImage('');
      return;
    }
    if (file.size > 5242880) {
      setCImageError('The image size exceeds our 5MB limit. Please provide a lighter asset.');
      setCImage('');
      return;
    }
    setCImageError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setCImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Interactive Chart Tooltip State
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; label: string; value: number } | null>(null);

  const openAddProductModal = () => {
    setEditingProduct(null);
    setPName('');
    setPPrice(10000);
    setPCategory('Men');
    setPStock(15);
    setPStatus('In Stock');
    setPBadge('');
    setPDescription('');
    setPLongDesc('');
    setPImage('/signature_perfume.png');
    setPTopNotes('Bergamot, Grapefruit');
    setPHeartNotes('Cedarwood, Jasmine');
    setPBaseNotes('Sandalwood, Amber');
    setPNotes('Woody, Fresh');
    setProductModalOpen(true);
  };

  const openEditProductModal = (product: PerfumeExtended) => {
    setEditingProduct(product);
    setPName(product.name);
    setPPrice(product.price);
    setPCategory(product.category);
    setPStock(product.stock || 0);
    setPStatus(product.status || 'In Stock');
    setPBadge(product.badge || '');
    setPDescription(product.description || '');
    setPLongDesc(product.longDescription || '');
    setPImage(product.image);
    setPTopNotes(product.topNotes || '');
    setPHeartNotes(product.heartNotes || '');
    setPBaseNotes(product.baseNotes || '');
    setPNotes((product.notes || []).join(', '));
    setProductModalOpen(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedNotes = pNotes.split(',').map(n => n.trim()) as any[];
    const payload = {
      name: pName,
      price: Number(pPrice),
      category: pCategory,
      stock: Number(pStock),
      status: pStatus,
      badge: pBadge,
      description: pDescription,
      longDescription: pLongDesc || pDescription,
      image: pImage || '/signature_perfume.png',
      topNotes: pTopNotes,
      heartNotes: pHeartNotes,
      baseNotes: pBaseNotes,
      notes: formattedNotes,
      sizes: [30, 50, 100],
      isFeatured: pBadge === 'Luxury Pick',
      isLatest: pBadge === 'New Arrival',
      bestSeller: pBadge === 'Best Seller',
      isHidden: false
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
    }
    setProductModalOpen(false);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnMsg.trim()) return;
    const finalType = newAnnType === 'Custom' ? (customAnnCategory.trim() || 'Custom') : newAnnType;
    addAnnouncement({
      type: finalType,
      message: newAnnMsg,
      isActive: true
    });
    setNewAnnMsg('');
    setCustomAnnCategory('');
    setNewAnnType('New Launch');
  };

  const handleAddCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cDesc.trim() || !cImage) {
      setCImageError('All fields, including a collection image, are required.');
      return;
    }
    addCollection({
      name: cName,
      filterValue: cFilter,
      image: cImage,
      tagline: cTagline,
      description: cDesc
    });
    setCName('');
    setCTagline('');
    setCDesc('');
    setCImage('');
    setCImageError(null);
  };

  const saveSettings = () => {
    updateHomepageContent({
      brandStory: brandStoryForm,
      whyChoose: whyChooseForm,
      reviewsHeader: reviewsHeaderForm,
      contactInfo: contactInfoForm,
      footerContent: footerContentForm,
      socialMedia: socialMediaForm
    });
    
    // Save mock configuration properties
    localStorage.setItem('seran_settings_notifications', JSON.stringify({
      orderEmail: notifOrderEmail,
      lowStock: notifLowStock,
      whatsApp: notifWhatsApp
    }));
    localStorage.setItem('seran_settings_appearance', JSON.stringify({
      font: appearanceFont,
      accent: appearanceAccent,
      motion: appearanceMotion
    }));
    localStorage.setItem('seran_settings_store_tax', String(storeTax));
    localStorage.setItem('seran_settings_courier_partner', courierPartner);
    localStorage.setItem('seran_settings_dispatch_duration', dispatchDuration);

    setSaveConfirmOpen(false);
  };


  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleImageFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Textarea dynamic auto-resizer
  const autoResizeTextarea = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.target as HTMLTextAreaElement;
    target.style.height = 'auto';
    target.style.height = target.scrollHeight + 'px';
  };

  // Compute analytics
  const totalPaidRevenue = orders
    .filter(o => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + o.total, 0);
  const activeProductsCount = products.filter(p => !p.isHidden).length;
  const pendingReviewsCount = reviews.filter(r => r.status === 'pending').length;

  const getStatusStyles = (status: Order['status']) => {
    switch (status) {
      case 'Order Received':
        return { bg: 'rgba(110,98,86,0.06)', color: '#6E6256', border: '1px solid rgba(110,98,86,0.2)' };
      case 'Processing':
        return { bg: 'rgba(180,138,90,0.06)', color: '#B48A5A', border: '1px solid rgba(180,138,90,0.2)' };
      case 'Packed':
        return { bg: 'rgba(230,124,50,0.06)', color: '#E67C32', border: '1px solid rgba(230,124,50,0.2)' };
      case 'Dispatched':
        return { bg: 'rgba(3,155,229,0.06)', color: '#039BE5', border: '1px solid rgba(3,155,229,0.2)' };
      case 'Out For Delivery':
        return { bg: 'rgba(142,36,170,0.06)', color: '#8E24AA', border: '1px solid rgba(142,36,170,0.2)' };
      case 'Delivered':
        return { bg: 'rgba(46,125,50,0.06)', color: '#2E7D32', border: '1px solid rgba(46,125,50,0.2)' };
      default:
        return { bg: 'rgba(110,98,86,0.06)', color: '#6E6256', border: '1px solid rgba(110,98,86,0.2)' };
    }
  };

  const getPaymentStatusStyles = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'Paid':
        return { bg: 'rgba(46,125,50,0.06)', color: '#2E7D32', border: '1px solid rgba(46,125,50,0.2)' };
      case 'Pending':
        return { bg: 'rgba(180,138,90,0.06)', color: '#B48A5A', border: '1px solid rgba(180,138,90,0.2)' };
      case 'Refunded':
      case 'Failed':
        return { bg: 'rgba(211,47,47,0.06)', color: '#D32F2F', border: '1px solid rgba(211,47,47,0.2)' };
      default:
        return { bg: 'rgba(110,98,86,0.06)', color: '#6E6256', border: '1px solid rgba(110,98,86,0.2)' };
    }
  };

  return (
    <div style={{
      backgroundColor: 'var(--bg-color)',
      minHeight: '100vh',
      display: 'flex',
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-primary)'
    }}>
      {/* SIDEBAR */}
      <aside style={{
        width: '280px',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        padding: '2.5rem 1.5rem',
        position: 'sticky',
        top: '80px',
        height: 'calc(100vh - 80px)',
        zIndex: 10
      }} className={`admin-sidebar ${mobileMenuOpen ? 'admin-sidebar-open' : 'admin-sidebar-closed'}`}>
        <div style={{ marginBottom: '2.5rem', paddingLeft: '0.5rem' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--accent-color)', fontWeight: 600, textTransform: 'uppercase' }}>
            Maison CMS Studio
          </span>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem', color: 'var(--text-primary)' }}>
            Maison Control
          </h4>
        </div>

        {/* Tab Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {(['overview', 'products', 'orders', 'collections', 'reviews', 'announcements', 'settings'] as Tab[]).map((tab) => {
            let label = tab.charAt(0).toUpperCase() + tab.slice(1);
            if (tab === 'orders') label = 'Orders Management';
            const isActive = activeTab === tab;
            let Icon = TrendingUp;
            if (tab === 'products') Icon = Package;
            if (tab === 'orders') Icon = ShoppingCart;
            if (tab === 'collections') Icon = Layers;
            if (tab === 'reviews') Icon = Star;
            if (tab === 'announcements') Icon = Volume2;
            if (tab === 'settings') Icon = Settings;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  width: '100%',
                  padding: '0.85rem 1.25rem',
                  paddingLeft: isActive ? '1.5rem' : '1.25rem',
                  background: isActive ? 'linear-gradient(135deg, #2B211B 0%, #1A1411 100%)' : 'transparent',
                  border: 'none',
                  borderRadius: '30px',
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#FCF8F2' : 'var(--text-muted)',
                  textAlign: 'left',
                  boxShadow: isActive ? 'inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 8px 20px rgba(26, 20, 17, 0.12)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className={`admin-tab-btn ${isActive ? 'active' : ''}`}
              >
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    background: 'linear-gradient(to bottom, #D4B27A 0%, #8C6A3C 100%)',
                    borderRadius: '30px 0 0 30px'
                  }} />
                )}
                <Icon size={16} strokeWidth={1.5} style={{ 
                  transition: 'transform 0.3s ease', 
                  color: isActive ? '#D4B27A' : 'var(--text-muted)' 
                }} className="tab-btn-icon" />
                <span style={{ flex: 1 }}>{label}</span>
                {tab === 'reviews' && pendingReviewsCount > 0 && (
                  <span style={{
                    backgroundColor: 'var(--accent-color)',
                    color: '#FFFFFF',
                    fontSize: '0.6rem',
                    fontWeight: 600,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {pendingReviewsCount}
                  </span>
                )}
                <ChevronRight size={12} style={{ opacity: isActive ? 1 : 0, transition: 'all 0.3s ease', transform: isActive ? 'translateX(2px)' : 'none', color: '#D4B27A' }} />
              </button>
            );
          })}
        </nav>

        <button
          onClick={logoutAdmin}
          style={{
            marginTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            width: '100%',
            padding: '0.85rem 1.25rem',
            background: 'rgba(211, 47, 47, 0.05)',
            border: '1px solid rgba(211, 47, 47, 0.15)',
            borderRadius: '30px',
            cursor: 'pointer',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontWeight: 600,
            color: '#D32F2F',
            textAlign: 'left',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(211, 47, 47, 0.1)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(211, 47, 47, 0.05)';
            e.currentTarget.style.transform = 'none';
          }}
        >
          <LogOut size={16} strokeWidth={1.5} style={{ color: '#D32F2F' }} />
          <span>LOGOUT</span>
        </button>

        {/* Toggle Slider Handle (Only visible on mobile) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="admin-sidebar-toggle-handle"
          style={{
            position: 'absolute',
            top: '120px',
            right: '-75px',
            width: '75px',
            height: '36px',
            borderRadius: '0 20px 20px 0',
            backgroundColor: 'rgba(26, 20, 17, 0.96)',
            border: '1px solid rgba(199, 160, 108, 0.35)',
            borderLeft: 'none',
            display: 'none', // Managed by responsive CSS
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#E5C59B',
            boxShadow: '5px 0 15px rgba(0, 0, 0, 0.3)',
            zIndex: 10000,
            outline: 'none'
          }}
        >
          <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', paddingLeft: '4px' }}>
            NAV
          </span>
          <ChevronRight 
            size={12} 
            style={{ 
              transform: mobileMenuOpen ? 'rotate(180deg)' : 'none', 
              transition: 'transform 0.3s ease',
              marginLeft: '2px'
            }} 
          />
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="admin-main-content" style={{ flex: 1, padding: '3.5rem', overflowX: 'hidden' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  At A Glance
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Executive stats and sales summaries of Nexoresha Seran.</p>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="admin-stat-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {[
                { title: 'Total Revenue', value: totalPaidRevenue, prefix: '₹', suffix: '', desc: 'Paid transactions', icon: TrendingUp },
                { title: 'Active Essences', value: activeProductsCount, prefix: '', suffix: '', desc: 'Displaying in shop', icon: Package },
                { title: 'Customer Orders', value: orders.length, prefix: '', suffix: '', desc: 'Total transaction logs', icon: ShoppingCart },
                { title: 'Pending Reviews', value: pendingReviewsCount, prefix: '', suffix: '', desc: 'Awaiting curation', icon: Star }
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="luxury-stat-card"
                >
                  <div className="kpi-shimmer-strip" />
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.title}</span>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-primary)', marginTop: '0.5rem', fontWeight: 500 }}>
                      <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                    </h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{stat.desc}</p>
                  </div>
                  <div className="stat-icon-wrapper" style={{
                    color: 'var(--accent-color)',
                    padding: '0.65rem',
                    backgroundColor: 'rgba(252, 248, 242, 0.8)',
                    border: '1px solid rgba(199, 160, 108, 0.35)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    transition: 'all 0.3s ease'
                  }}>
                    <stat.icon size={20} strokeWidth={1.5} />
                  </div>
                </div>
              ))}
            </div>

            {/* Analytics Vector SVG Line Chart */}
            <div 
              style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                padding: '2.5rem',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                position: 'relative'
              }}
              className="chart-container-card"
            >
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Revenue Performance Trend
                </h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Calculated dynamically from paid logs over mock time periods.</p>
              </div>

              <div style={{ width: '100%', height: '220px', position: 'relative' }}>
                <svg width="100%" height="100%" viewBox="0 0 600 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#C7A06C" />
                      <stop offset="50%" stopColor="#E5C59B" />
                      <stop offset="100%" stopColor="#8C6A3C" />
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="5,5" />

                  {/* Gradient Area fill using cubic bezier */}
                  <path
                    d="M0,200 L0,150 C50,135 50,120 100,120 C150,120 150,160 200,160 C250,160 250,90 300,90 C350,90 350,110 400,110 C450,110 450,45 500,45 C550,45 550,60 600,60 L600,200 Z"
                    fill="url(#chartGrad)"
                  />

                  {/* Trend Line converted to cubic bezier path */}
                  <path
                    d="M0,150 C50,135 50,120 100,120 C150,120 150,160 200,160 C250,160 250,90 300,90 C350,90 350,110 400,110 C450,110 450,45 500,45 C550,45 550,60 600,60"
                    fill="none"
                    stroke="url(#strokeGrad)"
                    strokeWidth="2.5"
                    pathLength={1}
                    className="chart-trend-line"
                  />

                  {/* Nodes */}
                  {[
                    {x: 0, y: 150, label: 'Jan', value: 8000}, 
                    {x: 100, y: 120, label: 'Feb', value: 12000}, 
                    {x: 200, y: 160, label: 'Mar', value: 9500},
                    {x: 300, y: 90, label: 'Apr', value: 16000}, 
                    {x: 400, y: 110, label: 'May', value: 14500}, 
                    {x: 500, y: 45, label: 'Jun', value: 24000}, 
                    {x: 600, y: 60, label: 'Jul', value: 21500}
                  ].map((pt, idx) => {
                    const isHovered = hoveredPoint && hoveredPoint.label === pt.label;
                    return (
                      <g key={idx}>
                        {isHovered && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="11"
                            fill="none"
                            stroke="rgba(199, 160, 108, 0.6)"
                            strokeWidth="1.5"
                            className="node-breathing-outline"
                            style={{ pointerEvents: 'none', transformOrigin: `${pt.x}px ${pt.y}px` }}
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isHovered ? "6.5" : "4.5"}
                          fill={isHovered ? "var(--accent-color)" : "#FFFFFF"}
                          stroke={isHovered ? "#FFFFFF" : "var(--accent-color)"}
                          strokeWidth={isHovered ? "2" : "2"}
                          style={{
                            cursor: 'pointer',
                            transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                            transformOrigin: `${pt.x}px ${pt.y}px`,
                            filter: isHovered ? 'drop-shadow(0 0 5px rgba(180,138,90,0.65))' : 'none'
                          }}
                          className="chart-node-point"
                          onMouseEnter={() => setHoveredPoint(pt)}
                          onMouseLeave={() => setHoveredPoint(null)}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Live Tooltip styled as dark luxury card */}
                {hoveredPoint && (
                  <div style={{
                    position: 'absolute',
                    left: `calc(${(hoveredPoint.x / 600) * 100}% - 70px)`,
                    top: `${hoveredPoint.y - 85}px`,
                    width: '140px',
                    backgroundColor: '#1A1411',
                    border: '1px solid #C7A06C',
                    color: '#FCF8F2',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '10px',
                    fontSize: '0.72rem',
                    textAlign: 'left',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
                    pointerEvents: 'none',
                    zIndex: 10,
                    animation: 'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}>
                    {(() => {
                      const growthStats: Record<string, { pct: string; positive: boolean }> = {
                        Jan: { pct: '+12%', positive: true },
                        Feb: { pct: '+50%', positive: true },
                        Mar: { pct: '-20.8%', positive: false },
                        Apr: { pct: '+68.4%', positive: true },
                        May: { pct: '-9.3%', positive: false },
                        Jun: { pct: '+65.5%', positive: true },
                        Jul: { pct: '-10.4%', positive: false }
                      };
                      const growth = growthStats[hoveredPoint.label] || { pct: '+15%', positive: true };
                      return (
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(199, 160, 108, 0.2)', paddingBottom: '0.25rem', marginBottom: '0.35rem' }}>
                            <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>{hoveredPoint.label}</span>
                            <span style={{
                              fontSize: '0.65rem',
                              color: growth.positive ? '#81C784' : '#E57373',
                              fontWeight: 600
                            }}>
                              {growth.pct}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.65rem', color: '#B8A390' }}>Maison Revenue</div>
                          <div style={{ color: '#E5C59B', fontSize: '0.9rem', fontWeight: 600, marginTop: '0.1rem' }}>
                            ₹{hoveredPoint.value.toLocaleString('en-IN')}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.75rem'
                }}>
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun (Current)</span>
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div style={{
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              padding: '2.5rem',
              borderRadius: '8px'
            }}>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                Recent Orders Logs
              </h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.75rem 1rem' }}>Order ID</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Date</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Customer</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Payment</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                      <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id} style={{ borderBottom: '1px solid var(--border-color)' }} className="admin-table-row">
                        <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{o.id}</td>
                        <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{o.date}</td>
                        <td style={{ padding: '1rem', color: 'var(--text-primary)' }}>{o.customerName}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            backgroundColor: o.paymentStatus === 'Paid' ? 'rgba(46,125,50,0.05)' : 'rgba(180,138,90,0.05)',
                            color: o.paymentStatus === 'Paid' ? '#2E7D32' : 'var(--accent-color)',
                            padding: '0.15rem 0.5rem',
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            borderRadius: '4px'
                          }}>{o.paymentStatus}</span>
                        </td>
                        <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{o.status}</td>
                        <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600, color: 'var(--text-primary)' }}>₹{o.total.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {activeTab === 'products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Olfactory Products
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Add, edit, structure, hide and delete boutique essences.</p>
              </div>
              <button onClick={openAddProductModal} className="btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '0.75rem', gap: '0.5rem', display: 'inline-flex', alignItems: 'center', borderRadius: '30px' }}>
                <Plus size={16} /> ADD ESSENCE
              </button>
            </div>

            {/* Products Directory Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
              {products.map((p) => (
                <div
                  key={p.id}
                  style={{
                    opacity: p.isHidden ? 0.6 : 1
                  }}
                  className="editorial-product-card"
                >
                  {/* Product Image and Badge */}
                  <div style={{ position: 'relative', width: '100%', height: '200px', backgroundColor: '#FFFFFF', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(199, 160, 108, 0.15)' }}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem', transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }} className="product-card-img" />
                    {p.badge && (
                      <span style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        fontSize: '0.65rem',
                        backgroundColor: '#1A1411',
                        color: '#E5C59B',
                        border: '1px solid rgba(199, 160, 108, 0.3)',
                        padding: '0.25rem 0.6rem',
                        fontWeight: 600,
                        borderRadius: '20px',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase'
                      }}>{p.badge}</span>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{p.category}</span>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-primary)', marginTop: '0.25rem', fontWeight: 500 }}>{p.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '2.2rem' }}>
                      {p.description}
                    </p>
                  </div>

                  {/* Stock, Price, Status Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(199, 160, 108, 0.15)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                    <div>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>Price</span>
                      <span style={{ fontWeight: 600, color: 'var(--accent-color)' }}>₹{p.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>Stock: {p.stock}</span>
                      <span style={{
                        color: p.status === 'In Stock' ? '#2E7D32' : (p.status === 'Low Stock' ? 'var(--accent-color)' : '#D32F2F'),
                        fontWeight: 600,
                        fontSize: '0.7rem'
                      }}>{p.status}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="product-card-actions" style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', borderTop: '1px solid rgba(199, 160, 108, 0.1)', paddingTop: '0.75rem' }}>
                    <button
                      onClick={() => updateProduct(p.id, { isHidden: !p.isHidden })}
                      style={{
                        flex: 1,
                        background: 'rgba(252, 248, 242, 0.9)',
                        border: '1px solid rgba(199, 160, 108, 0.22)',
                        borderRadius: '30px',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                        fontSize: '0.7rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.25rem',
                        transition: 'all 0.2s'
                      }}
                      className="btn-primary"
                      title={p.isHidden ? 'Show product' : 'Hide product'}
                    >
                      {p.isHidden ? <EyeOff size={14} /> : <Eye size={14} />} {p.isHidden ? 'Show' : 'Hide'}
                    </button>
                    <button
                      onClick={() => openEditProductModal(p)}
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #2B211B 0%, #1A1411 100%)',
                        border: '1px solid rgba(199, 160, 108, 0.3)',
                        borderRadius: '30px',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        color: '#FCF8F2',
                        fontSize: '0.7rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.25rem',
                        transition: 'all 0.2s'
                      }}
                      className="btn-primary"
                      title="Edit Product"
                    >
                      <Edit2 size={14} /> Edit
                    </button>
                    <button
                      onClick={() => triggerConfirmation(
                        'Delete Product',
                        'Are you sure you want to permanently remove this boutique essence from the catalog?',
                        p.name,
                        () => deleteProduct(p.id)
                      )}
                      style={{
                        width: '36px',
                        height: '36px',
                        background: 'rgba(211, 47, 47, 0.05)',
                        border: '1px solid rgba(211, 47, 47, 0.2)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: '#D32F2F',
                        transition: 'all 0.2s'
                      }}
                      title="Delete Product"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Orders Management
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Manage the complete transaction lifecycle from payment verification to white-glove dispatch and delivery.</p>
              </div>
            </div>

            {/* Merged Financial Overview Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="stats-grid">
              <div style={{
                backgroundColor: 'rgba(252, 248, 242, 0.65)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(199, 160, 108, 0.22)',
                padding: '2rem',
                borderRadius: '22px',
                boxShadow: '0 10px 30px rgba(47, 41, 35, 0.04)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div className="kpi-shimmer-strip" />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Accumulated Revenue</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--accent-color)', marginTop: '0.5rem', fontWeight: 500 }}>
                  <CountUp to={totalPaidRevenue} prefix="₹" />
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Successfully captured checkout transactions</p>
              </div>

              <div style={{
                backgroundColor: 'rgba(252, 248, 242, 0.65)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(199, 160, 108, 0.22)',
                padding: '2rem',
                borderRadius: '22px',
                boxShadow: '0 10px 30px rgba(47, 41, 35, 0.04)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem'
              }}>
                <div className="kpi-shimmer-strip" />
                {(() => {
                  const paidCount = orders.filter(o => o.paymentStatus === 'Paid').length;
                  const totalCount = orders.length;
                  const successRatio = totalCount > 0 ? Math.round((paidCount / totalCount) * 100) : 100;
                  return (
                    <>
                      <div style={{ position: 'relative', width: '70px', height: '70px', flexShrink: 0 }}>
                        <svg width="70" height="70" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="rgba(199, 160, 108, 0.15)"
                            strokeWidth="3"
                          />
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#C7A06C"
                            strokeWidth="3"
                            strokeDasharray={`${successRatio}, 100`}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dasharray 1s ease-in-out' }}
                          />
                        </svg>
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)'
                        }}>
                          {successRatio}%
                        </div>
                      </div>
                      <div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>Success Ratio</span>
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--text-primary)', marginTop: '0.25rem', fontWeight: 500 }}>
                          Invoice Clearance
                        </h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                          {paidCount} of {totalCount} paid
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>

              <div style={{
                backgroundColor: 'rgba(252, 248, 242, 0.65)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(199, 160, 108, 0.22)',
                padding: '2rem',
                borderRadius: '22px',
                boxShadow: '0 10px 30px rgba(47, 41, 35, 0.04)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div className="kpi-shimmer-strip" />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending Invoices</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>
                  <CountUp to={orders.filter(o => o.paymentStatus === 'Pending').reduce((sum, o) => sum + o.total, 0)} prefix="₹" />
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Awaiting cash clearance / bank approval</p>
              </div>
            </div>

            {/* Unified Orders Management Dashboard List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {orders.map((o) => {
                const orderStages = ['Order Received', 'Processing', 'Packed', 'Dispatched', 'Out For Delivery', 'Delivered'];
                const currentIdx = orderStages.indexOf(o.status);
                const isExpanded = expandedOrderId === o.id;

                return (
                  <div
                    key={o.id}
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '16px',
                      padding: '1.5rem 2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem',
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                      boxShadow: isExpanded ? '0 10px 30px rgba(180, 138, 90, 0.08)' : 'none',
                      borderColor: isExpanded ? 'var(--accent-color)' : 'var(--border-color)'
                    }}
                    className="order-luxury-row"
                  >
                    {/* Header Row (Summary View) */}
                    <div 
                      className="admin-order-summary-grid"
                      style={{ 
                        display: 'grid', 
                        gridTemplateColumns: '1.2fr 1.3fr 2fr 1.2fr 1.3fr 1.5fr 1.5fr', 
                        alignItems: 'center', 
                        gap: '1.5rem',
                        cursor: 'pointer'
                      }}
                      onClick={() => setExpandedOrderId(isExpanded ? null : o.id)}
                    >
                      {/* Order ID */}
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Order ID</span>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{o.id}</span>
                      </div>

                      {/* Date */}
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Order Date</span>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{o.date}</span>
                      </div>

                      {/* Customer Name */}
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Customer</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{o.customerName}</span>
                      </div>

                      {/* Total Amount */}
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Total Amount</span>
                        <span style={{ fontWeight: 600, color: 'var(--accent-color)', fontSize: '0.95rem', marginTop: '0.25rem' }}>₹{o.total.toLocaleString('en-IN')}</span>
                      </div>

                      {/* Payment Status */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Payment Status</span>
                        <span style={{
                          backgroundColor: o.paymentStatus === 'Paid' ? 'rgba(46,125,50,0.06)' : (o.paymentStatus === 'Pending' ? 'rgba(180,138,90,0.06)' : 'rgba(211,47,47,0.06)'),
                          color: o.paymentStatus === 'Paid' ? '#2E7D32' : (o.paymentStatus === 'Pending' ? 'var(--accent-color)' : '#D32F2F'),
                          padding: '0.25rem 0.6rem',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          borderRadius: '20px',
                          border: o.paymentStatus === 'Paid' ? '1px solid rgba(46,125,50,0.2)' : (o.paymentStatus === 'Pending' ? '1px solid rgba(180,138,90,0.2)' : '1px solid rgba(211,47,47,0.2)')
                        }}>{o.paymentStatus}</span>
                      </div>

                      {/* Order Status */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Order Status</span>
                        <span style={{
                          backgroundColor: getStatusStyles(o.status).bg,
                          color: getStatusStyles(o.status).color,
                          padding: '0.25rem 0.6rem',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          borderRadius: '20px',
                          border: getStatusStyles(o.status).border
                        }}>{o.status}</span>
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedOrderId(isExpanded ? null : o.id);
                          }}
                          style={{
                            background: 'none',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.7rem',
                            fontWeight: 500,
                            borderRadius: '30px',
                            cursor: 'pointer',
                            transition: 'all 0.25s ease'
                          }}
                        >
                          {isExpanded ? 'Hide Details' : 'View Details'}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Order Details Panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                          animate={{ 
                            opacity: 1, 
                            height: 'auto',
                            transitionEnd: { overflow: 'visible' }
                          }}
                          exit={{ 
                            opacity: 0, 
                            height: 0,
                            overflow: 'hidden'
                          }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          style={{
                            overflow: 'hidden',
                            borderTop: '1px solid rgba(199, 160, 108, 0.15)',
                            paddingTop: '1.5rem',
                            marginTop: '0.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem'
                          }}
                        >
                          <div className="admin-order-details-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5rem' }}>
                            {/* Invoice Breakdown */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                              <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', margin: 0 }}>
                                Private Invoice breakdown
                              </h5>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {o.items.map((item, idx) => (
                                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                      <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'contain', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: '#FFFFFF', padding: '2px' }} />
                                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</span>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.size}ml Flacon</span>
                                      </div>
                                    </div>
                                    <span style={{ color: 'var(--text-muted)' }}>
                                      {item.quantity} × ₹{item.price.toLocaleString('en-IN')} = <strong style={{ color: 'var(--text-primary)' }}>₹{(item.quantity * item.price).toLocaleString('en-IN')}</strong>
                                    </span>
                                  </div>
                                ))}
                              </div>
                              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                                  <span>Subtotal</span>
                                  <span>₹{Math.round(o.total / 1.18).toLocaleString('en-IN')}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                                  <span>Maison Tax / VAT (18%)</span>
                                  <span>₹{Math.round(o.total - (o.total / 1.18)).toLocaleString('en-IN')}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                                  <span>Grand Total</span>
                                  <span style={{ color: 'var(--accent-color)' }}>₹{o.total.toLocaleString('en-IN')}</span>
                                </div>
                              </div>
                            </div>

                            {/* Customer, Payment & Order controls */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                              {/* Customer Contact Info */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', margin: 0 }}>
                                  Collector details
                                </h5>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                  <div><strong style={{ color: 'var(--text-muted)' }}>Name:</strong> {o.customerName}</div>
                                  <div><strong style={{ color: 'var(--text-muted)' }}>Email:</strong> {o.customerEmail}</div>
                                  {o.customerPhone && <div><strong style={{ color: 'var(--text-muted)' }}>Phone:</strong> {o.customerPhone}</div>}
                                  {o.address && (
                                    <div style={{ marginTop: '0.25rem', lineHeight: '1.4' }}>
                                      <strong style={{ color: 'var(--text-muted)' }}>Shipping Address:</strong><br />
                                      <span style={{ color: 'var(--text-primary)' }}>{o.address}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Transaction info & status edit */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', margin: 0 }}>
                                  Transaction Ledger
                                </h5>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                                  <div>
                                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Payment Method</span>
                                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Maison Private Card</span>
                                  </div>
                                  <div>
                                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Transaction ID</span>
                                    <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'monospace' }}>TXN-{o.id.replace('SERAN-', '')}-PAY</span>
                                  </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                  {/* Update Payment Status */}
                                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>Payment Status</span>
                                    <StatusDropdown
                                      currentStatus={o.paymentStatus}
                                      onStatusChange={(status) => updatePaymentStatus(o.id, status as any)}
                                      options={['Pending', 'Paid', 'Refunded', 'Failed']}
                                      getStyles={getPaymentStatusStyles}
                                    />
                                  </div>

                                  {/* Update Order Status */}
                                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>Order Milestone</span>
                                    <StatusDropdown
                                      currentStatus={o.status}
                                      onStatusChange={(status) => updateOrderStatus(o.id, status)}
                                      options={['Order Received', 'Processing', 'Packed', 'Dispatched', 'Out For Delivery', 'Delivered', 'Cancelled']}
                                      getStyles={getStatusStyles}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Shipping timeline tracker */}
                          <div style={{ borderTop: '1px solid rgba(199, 160, 108, 0.15)', paddingTop: '1.25rem', marginTop: '0.5rem' }}>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', display: 'block', marginBottom: '1.25rem', textAlign: 'center' }}>
                              Shipping & Delivery Tracker Timeline
                            </span>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', padding: '0 2rem' }}>
                              <div style={{
                                position: 'absolute',
                                left: '3rem',
                                right: '3rem',
                                top: '10px',
                                height: '2px',
                                backgroundColor: 'rgba(199, 160, 108, 0.15)',
                                zIndex: 1
                              }} />
                              
                              {currentIdx >= 0 && (
                                <div style={{
                                  position: 'absolute',
                                  left: '3rem',
                                  width: `calc(${(currentIdx / (orderStages.length - 1)) * 100}% - ${(currentIdx / (orderStages.length - 1)) * 6}rem)`,
                                  top: '10px',
                                  height: '2px',
                                  background: 'linear-gradient(90deg, #C7A06C, #E5C59B)',
                                  zIndex: 1,
                                  transition: 'width 0.5s ease'
                                }} />
                              )}

                              {orderStages.map((stage, sIdx) => {
                                const isCompleted = sIdx <= currentIdx;
                                const isCurrent = sIdx === currentIdx;
                                return (
                                  <div key={stage} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                                    <button 
                                      type="button"
                                      onClick={() => updateOrderStatus(o.id, stage as any)}
                                      style={{
                                        width: '20px',
                                        height: '20px',
                                        borderRadius: '50%',
                                        backgroundColor: isCurrent ? '#1A1411' : (isCompleted ? '#C7A06C' : '#FFFFFF'),
                                        border: isCurrent ? '2px solid #C7A06C' : (isCompleted ? 'none' : '2px solid rgba(199, 160, 108, 0.3)'),
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: isCurrent ? '0 0 10px rgba(199, 160, 108, 0.4)' : 'none',
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer',
                                        padding: 0
                                      }}
                                    >
                                      {isCompleted && !isCurrent ? (
                                        <span style={{ color: '#FFFFFF', fontSize: '0.65rem', fontWeight: 600 }}>✓</span>
                                      ) : (
                                        <div style={{
                                          width: '6px',
                                          height: '6px',
                                          borderRadius: '50%',
                                          backgroundColor: isCurrent ? '#C7A06C' : 'rgba(199, 160, 108, 0.3)'
                                        }} />
                                      )}
                                    </button>
                                    <span style={{
                                      fontSize: '0.65rem',
                                      fontWeight: isCurrent ? 600 : 500,
                                      color: isCurrent ? 'var(--text-primary)' : 'var(--text-muted)',
                                      marginTop: '0.5rem',
                                      whiteSpace: 'nowrap'
                                    }}>{stage}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: COLLECTIONS */}
        {activeTab === 'collections' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                Collection Management
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Edit collections, taglines and descriptions displayed on front-end catalog page.</p>
            </div>

            {/* Collections list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {collections.map((col) => {
                const draft = collectionDrafts[col.id] || { name: col.name, tagline: col.tagline, description: col.description };
                return (
                <div
                  key={col.id}
                  style={{
                    backgroundColor: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    padding: '2.25rem',
                    borderRadius: '8px',
                    display: 'flex',
                    gap: '2.5rem',
                    alignItems: 'flex-start',
                    transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="luxury-collection-card"
                >
                  <div className="collection-img-wrap" style={{ overflow: 'hidden', borderRadius: '8px', border: '2px solid var(--accent-color)', padding: '3px', backgroundColor: '#FFFFFF', flexShrink: 0 }}>
                    <img src={col.image} alt={col.name} style={{ width: '110px', height: '110px', objectFit: 'cover', borderRadius: '4px', transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }} />
                  </div>
                  <div className="collection-info-wrap" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div>
                        <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Collection Name</label>
                        <input
                          type="text"
                          value={draft.name}
                          onChange={(e) => {
                            setCollectionDrafts(prev => ({ ...prev, [col.id]: { ...draft, name: e.target.value } }));
                          }}
                          className="luxury-input"
                          style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Tagline</label>
                        <input
                          type="text"
                          value={draft.tagline}
                          onChange={(e) => {
                            setCollectionDrafts(prev => ({ ...prev, [col.id]: { ...draft, tagline: e.target.value } }));
                          }}
                          className="luxury-input"
                          style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }}
                        />
                      </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Description</label>
                      <textarea
                        rows={2}
                        value={draft.description}
                        onChange={(e) => {
                          setCollectionDrafts(prev => ({ ...prev, [col.id]: { ...draft, description: e.target.value } }));
                        }}
                        onInput={autoResizeTextarea}
                        className="luxury-input"
                        style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: '#FFFFFF', overflow: 'hidden', borderRadius: '4px' }}
                      />

                    </div>
                    <button
                      type="button"
                      disabled={updatingCollectionId === col.id}
                      onClick={async () => {
                        setUpdatingCollectionId(col.id);
                        try {
                          await updateCollection(col.id, draft);
                          setSuccessCollectionId(col.id);
                          setTimeout(() => {
                            setSuccessCollectionId(null);
                          }, 2000);
                        } catch (err: any) {
                          alert(`Failed to update collection: ${err.message || 'Unknown database policy check error. Please make sure you are logged in as admin via Google.'}`);
                        } finally {
                          setUpdatingCollectionId(null);
                        }
                      }}
                      onMouseEnter={(e) => {
                        if (updatingCollectionId !== col.id && successCollectionId !== col.id) {
                          e.currentTarget.style.backgroundColor = '#C49A6C';
                          e.currentTarget.style.transform = 'translateY(-1px)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (updatingCollectionId !== col.id && successCollectionId !== col.id) {
                          e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                          e.currentTarget.style.transform = 'none';
                        }
                      }}
                      style={{
                        padding: '0.6rem 1.25rem',
                        backgroundColor: successCollectionId === col.id 
                          ? '#2E7D32' 
                          : (updatingCollectionId === col.id ? '#6E6256' : 'var(--accent-color)'),
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: updatingCollectionId === col.id ? 'not-allowed' : 'pointer',
                        marginTop: '0.5rem',
                        alignSelf: 'flex-start',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transform: (updatingCollectionId === col.id) ? 'scale(0.98)' : 'none',
                        boxShadow: successCollectionId === col.id 
                          ? '0 4px 12px rgba(46, 125, 50, 0.2)' 
                          : '0 4px 12px rgba(180, 138, 90, 0.15)'
                      }}
                    >
                      {updatingCollectionId === col.id ? 'SAVING...' : (successCollectionId === col.id ? 'UPDATED ✓' : 'UPDATE COLLECTION')}
                    </button>
                  </div>
                  <button
                    onClick={() => triggerConfirmation(
                      'Delete Collection',
                      'Are you sure you want to permanently remove this collection? Products mapped to this collection will remain but the collection layout itself will be deleted.',
                      col.name,
                      () => deleteCollection(col.id)
                    )}
                    style={{
                      background: 'none',
                      border: '1px solid var(--border-color)',
                      padding: '0.65rem',
                      cursor: 'pointer',
                      color: '#D32F2F',
                      alignSelf: 'center',
                      borderRadius: '4px',
                      transition: 'all 0.25s ease'
                    }}
                    className="collection-delete-btn"
                    title="Delete Collection"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );})}

              {/* Add Collection form box */}
              <div className="admin-card-responsive" style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px dashed var(--accent-color)',
                padding: '2.5rem',
                borderRadius: '8px'
              }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                  Create New Collection
                </h4>
                <form onSubmit={handleAddCollection} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Collection Image Upload */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Collection Image *</label>
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDragEnter={(e) => { e.preventDefault(); setIsDraggingCollection(true); }}
                      onDragLeave={(e) => { e.preventDefault(); setIsDraggingCollection(false); }}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDraggingCollection(false);
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleCollectionImageFile(e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => collectionFileInputRef.current?.click()}
                      style={{
                        border: isDraggingCollection ? '2px dashed var(--accent-color)' : '2px dashed rgba(180, 138, 90, 0.35)',
                        borderRadius: '16px',
                        backgroundColor: isDraggingCollection ? 'rgba(180, 138, 90, 0.05)' : 'rgba(255, 255, 255, 0.45)',
                        padding: '2.5rem 1.5rem',
                        textAlign: 'center',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '160px',
                        transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.01)'
                      }}
                      className="collection-image-upload-zone"
                    >
                      <input 
                        type="file" 
                        ref={collectionFileInputRef} 
                        style={{ display: 'none' }} 
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleCollectionImageFile(e.target.files[0]);
                          }
                        }}
                      />

                      {cImage ? (
                        <div className="admin-upload-preview" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', width: '100%', pointerEvents: 'none' }}>
                          <img 
                            src={cImage} 
                            alt="Collection Preview" 
                            style={{ 
                              width: '100px', 
                              height: '100px', 
                              objectFit: 'cover', 
                              borderRadius: '8px', 
                              border: '1px solid var(--accent-color)', 
                              padding: '2px', 
                              backgroundColor: '#FFFFFF',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                            }} 
                          />
                          <div className="admin-upload-preview-text" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.4rem', pointerEvents: 'auto' }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-color)' }}>Visual Asset Ready</span>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); collectionFileInputRef.current?.click(); }}
                                style={{ background: 'none', border: 'none', borderBottom: '1px solid var(--accent-color)', color: 'var(--accent-color)', padding: 0, fontSize: '0.7rem', cursor: 'pointer', fontWeight: 600 }}
                              >
                                Replace Image
                              </button>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setCImage(''); setCImageError(null); }}
                                style={{ background: 'none', border: 'none', borderBottom: '1px solid #D32F2F', color: '#D32F2F', padding: 0, fontSize: '0.7rem', cursor: 'pointer', fontWeight: 600 }}
                              >
                                Remove Image
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', pointerEvents: 'none' }}>
                          <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--accent-color)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.3s ease' }} className="upload-svg">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="17 8 12 3 7 8"/>
                            <line x1="12" y1="3" x2="12" y2="15"/>
                          </svg>
                          <div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block' }}>
                              Drop image here or click to upload
                            </span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.25rem' }}>
                              Supported formats: JPG, PNG, WEBP (Max 5MB)
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <AnimatePresence>
                      {cImageError && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          style={{
                            color: '#D32F2F',
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            backgroundColor: 'rgba(211, 47, 47, 0.04)',
                            border: '1px solid rgba(211, 47, 47, 0.15)',
                            padding: '0.5rem 1rem',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginTop: '0.25rem'
                          }}
                        >
                          <span>⚠️</span> {cImageError}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="admin-grid-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Collection Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Amber Gold"
                        value={cName}
                        onChange={(e) => setCName(e.target.value)}
                        required
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Filter Mapping</label>
                      <select
                        value={cFilter}
                        onChange={(e) => setCFilter(e.target.value as any)}
                        style={{ width: '100%', padding: '0.875rem', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      >
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Unisex">Unisex</option>
                        <option value="Oud">Oud</option>
                        <option value="Luxury">Luxury</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Tagline</label>
                      <input
                        type="text"
                        placeholder="e.g. Rare vanilla warmth"
                        value={cTagline}
                        onChange={(e) => setCTagline(e.target.value)}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Description</label>
                    <textarea
                      rows={2}
                      placeholder="Write a luxury editorial brand introduction for this collection..."
                      value={cDesc}
                      onChange={(e) => setCDesc(e.target.value)}
                      onInput={autoResizeTextarea}
                      required
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF', overflow: 'hidden' }}
                      className="luxury-input"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn-primary" 
                    disabled={!cName.trim() || !cDesc.trim() || !cImage}
                    style={{ 
                      padding: '0.8rem 2.5rem', 
                      alignSelf: 'flex-start', 
                      fontSize: '0.75rem', 
                      borderRadius: '30px',
                      opacity: (!cName.trim() || !cDesc.trim() || !cImage) ? 0.5 : 1,
                      cursor: (!cName.trim() || !cDesc.trim() || !cImage) ? 'not-allowed' : 'pointer'
                    }}
                  >
                    CREATE COLLECTION
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: REVIEWS */}
        {activeTab === 'reviews' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Review Curation
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Approve new submissions, pin highlighted reviews to show first, and delete spam.</p>
              </div>
            </div>

            {/* Reviews Ratings Breakdown & Sentiment Stats */}
            <div className="admin-grid-2-skewed admin-card-responsive" style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr',
              gap: '2.5rem',
              backgroundColor: 'rgba(252, 248, 242, 0.65)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(199, 160, 108, 0.22)',
              borderRadius: '22px',
              padding: '2.5rem',
              boxShadow: '0 10px 30px rgba(47, 41, 35, 0.04)'
            }}>
              {/* Star Breakdown */}
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                  Bespoke Rating Breakdown
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = reviews.filter(r => r.rating === stars).length;
                    const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    return (
                      <div key={stars} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.75rem', width: '50px', color: 'var(--text-muted)', fontWeight: 500 }}>{stars} Star</span>
                        <div style={{ flex: 1, height: '6px', backgroundColor: 'rgba(199, 160, 108, 0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', backgroundColor: 'var(--accent-color)', borderRadius: '3px', transition: 'width 0.6s ease' }} />
                        </div>
                        <span style={{ fontSize: '0.75rem', width: '30px', textAlign: 'right', color: 'var(--text-primary)', fontWeight: 600 }}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sentiment & Overview */}
              <div className="admin-reviews-sentiment-col" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '1px solid rgba(199, 160, 108, 0.15)', paddingLeft: '2.5rem' }}>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                    Sentiment Quality
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--accent-color)', fontFamily: 'var(--font-serif)' }}>
                      {(reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)).toFixed(1)}
                    </span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ 5.0</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Calculated from {reviews.length} customer feedback entries.
                  </p>
                </div>
                
                <div style={{ borderTop: '1px solid rgba(199, 160, 108, 0.15)', paddingTop: '1rem', marginTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Approval Rate</span>
                    <span style={{ fontWeight: 600, color: '#2E7D32' }}>
                      {Math.round((reviews.filter(r => r.status === 'approved').length / (reviews.length || 1)) * 100)}%
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Sentiment Score</span>
                    <span style={{ fontWeight: 600, color: 'var(--accent-color)' }}>Positive (94%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews Cards Grid with layout shifting transitions */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
              <AnimatePresence mode="popLayout">
                {reviews.map((rev) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    key={rev.id}
                    className="luxury-review-card"
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                      padding: '2rem',
                      borderRadius: '8px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem',
                      position: 'relative',
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                      borderTop: rev.isPinned ? '3px solid var(--accent-color)' : '1px solid var(--border-color)'
                    }}
                  >
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 500, color: 'var(--text-primary)' }}>{rev.name}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                      </div>
                      
                      {/* Rating Stars with Staggered scale hover animation */}
                      <div style={{ display: 'flex', gap: '2px' }} className="review-stars-wrap">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            size={13} 
                            fill={i < rev.rating ? "var(--accent-color)" : "none"} 
                            stroke={i < rev.rating ? "none" : "var(--border-color)"} 
                          />
                        ))}
                      </div>
                    </div>

                    {/* Testimonial Quote */}
                    <p style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: '0.95rem',
                      lineHeight: '1.65',
                      color: 'var(--text-primary)',
                      flex: 1
                    }}>
                      "{rev.text || rev.review || ''}"
                    </p>

                    {/* Status Pill & Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                      <span style={{
                        backgroundColor: rev.status === 'approved' ? 'rgba(46,125,50,0.06)' : (rev.status === 'rejected' ? 'rgba(211,47,47,0.06)' : 'rgba(180,138,90,0.06)'),
                        color: rev.status === 'approved' ? '#2E7D32' : (rev.status === 'rejected' ? '#D32F2F' : 'var(--accent-color)'),
                        padding: '0.25rem 0.65rem',
                        borderRadius: '20px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        {rev.status}
                      </span>

                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        {rev.status === 'pending' && (
                          <>
                            <button
                              onClick={() => approveReview(rev.id)}
                              className="btn-curate-approve"
                              style={{
                                padding: '0.35rem 0.75rem',
                                fontSize: '0.7rem',
                                cursor: 'pointer',
                                borderRadius: '4px',
                                transition: 'all 0.2s ease',
                                border: '1px solid var(--accent-color)',
                                backgroundColor: 'transparent',
                                color: 'var(--accent-color)',
                                fontWeight: 600
                              }}
                            >
                              APPROVE
                            </button>
                            <button
                              onClick={() => triggerConfirmation(
                                'Reject Review',
                                'Are you sure you want to reject this customer review? Rejected reviews are permanently deleted from the database.',
                                `Review by ${rev.name}`,
                                () => rejectReview(rev.id)
                              )}
                              className="btn-curate-reject"
                              style={{
                                padding: '0.35rem 0.75rem',
                                fontSize: '0.7rem',
                                cursor: 'pointer',
                                borderRadius: '4px',
                                transition: 'all 0.2s ease',
                                border: '1px solid #D32F2F',
                                backgroundColor: 'transparent',
                                color: '#D32F2F',
                                fontWeight: 600
                              }}
                            >
                              REJECT
                            </button>
                          </>
                        )}
                        {rev.status === 'approved' && (
                          <button
                            onClick={() => togglePinReview(rev.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: rev.isPinned ? 'var(--accent-color)' : 'var(--text-muted)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              transition: 'color 0.2s ease'
                            }}
                            title={rev.isPinned ? 'Unpin Review' : 'Pin Review'}
                          >
                            <Pin size={14} style={{ transform: 'rotate(45deg)' }} fill={rev.isPinned ? 'var(--accent-color)' : 'none'} />
                            <span style={{ fontSize: '0.7rem', fontWeight: 600 }}>{rev.isPinned ? 'PINNED' : 'PIN'}</span>
                          </button>
                        )}
                        <button
                          onClick={() => triggerConfirmation(
                            'Delete Review',
                            'Are you sure you want to permanently delete this review?',
                            `Review by ${rev.name}`,
                            () => deleteReview(rev.id)
                          )}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                          className="btn-review-delete"
                          title="Delete Review"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TAB 7: ANNOUNCEMENTS */}
        {activeTab === 'announcements' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Announcements Studio
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Manage top bar notification cycles, launch banners, and limited alerts.</p>
              </div>
            </div>

            {/* List Banners */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Composer and Live Preview side by side */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2.5rem', alignItems: 'stretch' }}>
                {/* Form to create */}
                <div style={{ backgroundColor: 'var(--card-bg)', border: '1px dashed var(--accent-color)', padding: '2.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                    Maison Announcement Composer
                  </h4>
                  <form onSubmit={handleAddAnnouncement} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ color: 'var(--text-muted)' }}>Banner Category</label>
                      <select
                        value={newAnnType}
                        onChange={(e) => setNewAnnType(e.target.value)}
                        style={{ width: '100%', padding: '0.875rem', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      >
                        <option value="New Launch">New Launch</option>
                        <option value="Exclusive Collection">Exclusive Collection</option>
                        <option value="Luxury Drop">Luxury Drop</option>
                        <option value="Seasonal Collection">Seasonal Collection</option>
                        <option value="Custom">Custom Category...</option>
                      </select>
                      {newAnnType === 'Custom' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                          <label style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Custom Category Label</label>
                          <input
                            type="text"
                            placeholder="e.g. Special Offer"
                            value={customAnnCategory}
                            onChange={(e) => setCustomAnnCategory(e.target.value)}
                            required
                            style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                            className="luxury-input"
                          />
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ color: 'var(--text-muted)' }}>Notification Message</label>
                      <input
                        type="text"
                        placeholder="e.g. Exclusive collection drop details..."
                        value={newAnnMsg}
                        onChange={(e) => setNewAnnMsg(e.target.value)}
                        required
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                    <button type="submit" className="btn-primary btn-publish-ann" style={{ padding: '0.9rem 2.5rem', fontSize: '0.75rem', alignSelf: 'flex-start', borderRadius: '30px' }}>
                      PUBLISH BANNER
                    </button>
                  </form>
                </div>

                {/* Live Preview Panel */}
                <div className="admin-card-responsive" style={{
                  backgroundColor: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  padding: '2.5rem',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div>
                    <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--accent-color)', fontWeight: 600, textTransform: 'uppercase' }}>
                      Concierge Live Desk
                    </span>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem', color: 'var(--text-primary)' }}>
                      Announcement Preview
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      Real-time visualization of the storefront notification bar.
                    </p>
                  </div>

                  <div style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-color)',
                    padding: '0.85rem',
                    textAlign: 'center',
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    boxShadow: '0 4px 12px rgba(47,41,35,0.1)',
                    borderRadius: '4px'
                  }}>
                    <span style={{
                      backgroundColor: 'var(--accent-color)',
                      color: '#FFFFFF',
                      fontSize: '0.6rem',
                      padding: '0.15rem 0.45rem',
                      fontWeight: 600,
                      borderRadius: '2px'
                    }}>
                      {newAnnType === 'Custom' ? (customAnnCategory || 'Custom') : newAnnType}
                    </span>
                    <span>{newAnnMsg || 'Write notification message...'}</span>
                  </div>

                  <div style={{ fontSize: '0.7rem', color: 'var(--accent-color)', fontStyle: 'italic', textAlign: 'center' }}>
                    * Banners show at the very top of all shop pages.
                  </div>
                </div>
              </div>

              {/* Banners List */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                  Active Announcements List
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {announcements.map((ann) => (
                    <div
                      key={ann.id}
                      style={{
                        border: '1px solid var(--border-color)',
                        padding: '1.25rem 1.5rem',
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: ann.isActive ? 'rgba(255,255,255,0.45)' : 'transparent',
                        opacity: ann.isActive ? 1 : 0.6,
                        transition: 'all 0.3s ease'
                      }}
                      className="luxury-announcement-card"
                    >
                      {editingAnnId === ann.id ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1, marginRight: '1.5rem' }}>
                          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', width: '100%' }}>
                            <div style={{ flex: '1 1 180px' }}>
                              <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Category</label>
                              <select
                                value={editAnnType}
                                onChange={(e) => setEditAnnType(e.target.value)}
                                style={{ width: '100%', padding: '0.4rem 0.6rem', borderRadius: '4px', backgroundColor: '#FFFFFF', fontSize: '0.75rem' }}
                                className="luxury-input"
                              >
                                <option value="New Launch">New Launch</option>
                                <option value="Exclusive Collection">Exclusive Collection</option>
                                <option value="Luxury Drop">Luxury Drop</option>
                                <option value="Seasonal Collection">Seasonal Collection</option>
                                <option value="Custom">Custom Category...</option>
                              </select>
                            </div>
                            {editAnnType === 'Custom' && (
                              <div style={{ flex: '1 1 180px' }}>
                                <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Custom Label</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Flash Sale"
                                  value={editCustomAnnCategory}
                                  onChange={(e) => setEditCustomAnnCategory(e.target.value)}
                                  style={{ width: '100%', padding: '0.4rem 0.6rem', borderRadius: '4px', backgroundColor: '#FFFFFF', fontSize: '0.75rem' }}
                                  className="luxury-input"
                                />
                              </div>
                            )}
                          </div>
                          <div>
                            <label style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Message</label>
                            <input
                              type="text"
                              value={editAnnMsg}
                              onChange={(e) => setEditAnnMsg(e.target.value)}
                              style={{ width: '100%', padding: '0.4rem 0.6rem', borderRadius: '4px', backgroundColor: '#FFFFFF', fontSize: '0.75rem' }}
                              className="luxury-input"
                            />
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                              <span style={{
                                backgroundColor: 'var(--bg-secondary)',
                                color: 'var(--accent-color)',
                                fontSize: '0.65rem',
                                fontWeight: 600,
                                padding: '0.25rem 0.5rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                borderRadius: '4px'
                              }}>
                                {ann.type}
                              </span>
                              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                                June 18, 2026
                              </span>
                              <span style={{
                                backgroundColor: ann.isActive ? 'rgba(46,125,50,0.06)' : 'rgba(110,98,86,0.06)',
                                color: ann.isActive ? '#2E7D32' : 'var(--text-muted)',
                                fontSize: '0.65rem',
                                fontWeight: 600,
                                padding: '0.15rem 0.45rem',
                                borderRadius: '20px'
                              }}>
                                {ann.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)', marginTop: '0.25rem' }}>{ann.message}</span>
                          </div>
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexShrink: 0 }}>
                        {editingAnnId === ann.id ? (
                          <>
                            <button
                              onClick={() => handleSaveAnnouncementEdit(ann.id)}
                              style={{
                                backgroundColor: '#2E7D32',
                                border: 'none',
                                color: '#FFFFFF',
                                padding: '0.4rem 0.85rem',
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                borderRadius: '30px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.25rem',
                                transition: 'all 0.2s',
                                fontFamily: 'var(--font-sans)'
                              }}
                            >
                              <Check size={12} /> SAVE
                            </button>
                            <button
                              onClick={() => setEditingAnnId(null)}
                              style={{
                                backgroundColor: 'transparent',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-muted)',
                                padding: '0.4rem 0.85rem',
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                borderRadius: '30px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.25rem',
                                transition: 'all 0.2s',
                                fontFamily: 'var(--font-sans)'
                              }}
                            >
                              <X size={12} /> CANCEL
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => updateAnnouncement(ann.id, { isActive: !ann.isActive })}
                              style={{
                                backgroundColor: ann.isActive ? 'rgba(46,125,50,0.05)' : 'transparent',
                                border: `1px solid ${ann.isActive ? 'rgba(46,125,50,0.2)' : 'var(--border-color)'}`,
                                color: ann.isActive ? '#2E7D32' : 'var(--text-muted)',
                                padding: '0.35rem 0.75rem',
                                fontSize: '0.75rem',
                                borderRadius: '30px',
                                cursor: 'pointer',
                                transition: 'all 0.25s ease'
                              }}
                            >
                              {ann.isActive ? 'ACTIVE' : 'INACTIVE'}
                            </button>
                            <button
                              onClick={() => startEditingAnnouncement(ann)}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                              title="Edit Banner"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => triggerConfirmation(
                                'Delete Announcement Banner',
                                'Are you sure you want to permanently delete this announcement banner?',
                                ann.message,
                                () => deleteAnnouncement(ann.id)
                              )}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                              title="Delete Banner"
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: SETTINGS */}
        {activeTab === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Maison Brand Settings
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Modify copywriting across brand stories, concierge desks and testimonials.</p>
              </div>
              <button onClick={() => setSaveConfirmOpen(true)} className="btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.75rem', borderRadius: '30px' }}>
                SAVE BESPOKE COPY
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
              {/* SECTION: BRAND IDENTITY */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Brand Identity Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => setBrandStoryForm({ ...DEFAULTS.brandStory })}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      {renderSettingLabelWithReset('Story Title', () => setBrandStoryForm(prev => ({ ...prev, title: DEFAULTS.brandStory.title })))}
                      <input
                        type="text"
                        value={brandStoryForm.title}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, title: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      {renderSettingLabelWithReset('Story Subtitle', () => setBrandStoryForm(prev => ({ ...prev, subtitle: DEFAULTS.brandStory.subtitle })))}
                      <input
                        type="text"
                        value={brandStoryForm.subtitle}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, subtitle: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Main Narrative Text', () => setBrandStoryForm(prev => ({ ...prev, description: DEFAULTS.brandStory.description })))}
                    <textarea
                      rows={4}
                      value={brandStoryForm.description}
                      onChange={(e) => setBrandStoryForm({ ...brandStoryForm, description: e.target.value })}
                      onInput={autoResizeTextarea}
                      style={{ width: '100%', overflow: 'hidden', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                  <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
                    <div>
                      {renderSettingLabelWithReset('Highlighted Quote Text', () => setBrandStoryForm(prev => ({ ...prev, mainQuote: DEFAULTS.brandStory.mainQuote })))}
                      <input
                        type="text"
                        value={brandStoryForm.mainQuote}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, mainQuote: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      {renderSettingLabelWithReset('Quote Author Signature', () => setBrandStoryForm(prev => ({ ...prev, author: DEFAULTS.brandStory.author })))}
                      <input
                        type="text"
                        value={brandStoryForm.author}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, author: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION: STORE SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Store Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setContactInfoForm({ ...DEFAULTS.contactInfo });
                      setStoreTax(DEFAULTS.storeTax);
                    }}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.25rem' }}>
                  <div>
                    {renderSettingLabelWithReset('Concierge WhatsApp / Phone', () => setContactInfoForm(prev => ({ ...prev, phone: DEFAULTS.contactInfo.phone })))}
                    <input
                      type="text"
                      value={contactInfoForm.phone}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, phone: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Concierge Email', () => setContactInfoForm(prev => ({ ...prev, email: DEFAULTS.contactInfo.email })))}
                    <input
                      type="email"
                      value={contactInfoForm.email}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, email: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                </div>
                <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    {renderSettingLabelWithReset('Concierge Flagship Address', () => setContactInfoForm(prev => ({ ...prev, address: DEFAULTS.contactInfo.address })))}
                    <input
                      type="text"
                      value={contactInfoForm.address}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, address: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Working Hours', () => setContactInfoForm(prev => ({ ...prev, hours: DEFAULTS.contactInfo.hours })))}
                    <input
                      type="text"
                      value={contactInfoForm.hours}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, hours: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                </div>
                <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.25rem' }}>
                  <div>
                    {renderSettingLabelWithReset('Store Tax / VAT rate (%)', () => setStoreTax(DEFAULTS.storeTax))}
                    <input 
                      type="number" 
                      value={storeTax} 
                      onChange={(e) => setStoreTax(Number(e.target.value))}
                      className="luxury-input" 
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }} 
                    />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem', fontWeight: 500, marginBottom: '0.35rem' }}>Default Currency</label>
                    <input type="text" defaultValue="INR (₹)" disabled className="luxury-input" style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF', opacity: 0.6 }} />
                  </div>
                </div>
              </div>

              {/* SECTION: DELIVERY SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Delivery Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setCourierPartner(DEFAULTS.delivery.courierPartner);
                      setDispatchDuration(DEFAULTS.delivery.dispatchDuration);
                    }}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    {renderSettingLabelWithReset('Default Courier Partner', () => setCourierPartner(DEFAULTS.delivery.courierPartner))}
                    <input 
                      type="text" 
                      value={courierPartner} 
                      onChange={(e) => setCourierPartner(e.target.value)}
                      className="luxury-input" 
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }} 
                    />
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Estimated Dispatch Duration', () => setDispatchDuration(DEFAULTS.delivery.dispatchDuration))}
                    <input 
                      type="text" 
                      value={dispatchDuration} 
                      onChange={(e) => setDispatchDuration(e.target.value)}
                      className="luxury-input" 
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }} 
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: NOTIFICATION SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Notification Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOrderEmail(DEFAULTS.notifications.orderEmail);
                      setNotifLowStock(DEFAULTS.notifications.lowStock);
                      setNotifWhatsApp(DEFAULTS.notifications.whatsApp);
                    }}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    {renderSettingLabelWithReset('Order Confirmation Email Status', () => setNotifOrderEmail(DEFAULTS.notifications.orderEmail))}
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={notifOrderEmail}
                        onChange={(e) => setNotifOrderEmail(e.target.checked)}
                        style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                      />
                      Order Confirmation Emails (Dispatch logs automated)
                    </label>
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Low Stock Alert Status', () => setNotifLowStock(DEFAULTS.notifications.lowStock))}
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={notifLowStock}
                        onChange={(e) => setNotifLowStock(e.target.checked)}
                        style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                      />
                      Low Stock Alerts (Automated pings when stock under 5 units)
                    </label>
                  </div>
                  <div>
                    {renderSettingLabelWithReset('WhatsApp Concierge Service Status', () => setNotifWhatsApp(DEFAULTS.notifications.whatsApp))}
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={notifWhatsApp}
                        onChange={(e) => setNotifWhatsApp(e.target.checked)}
                        style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                      />
                      WhatsApp Concierge Desk Integration (Push alerts direct to mobile)
                    </label>
                  </div>
                </div>
              </div>

              {/* SECTION: APPEARANCE SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Appearance Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setAppearanceFont(DEFAULTS.appearance.font);
                      setAppearanceAccent(DEFAULTS.appearance.accent);
                      setAppearanceMotion(DEFAULTS.appearance.motion);
                    }}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div className="admin-grid-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    {renderSettingLabelWithReset('Primary Typography Font', () => setAppearanceFont(DEFAULTS.appearance.font))}
                    <select 
                      value={appearanceFont} 
                      onChange={(e) => setAppearanceFont(e.target.value)} 
                      style={{ width: '100%', padding: '0.875rem', borderRadius: '4px', backgroundColor: '#FFFFFF' }} 
                      className="luxury-input"
                    >
                      <option value="Montserrat">Montserrat (Standard Sans)</option>
                      <option value="Cormorant Garamond">Cormorant Garamond (Editorial Serif)</option>
                      <option value="Cinzel">Cinzel (Classic Roman)</option>
                    </select>
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Accent Tint Hue', () => setAppearanceAccent(DEFAULTS.appearance.accent))}
                    <select 
                      value={appearanceAccent} 
                      onChange={(e) => setAppearanceAccent(e.target.value)} 
                      style={{ width: '100%', padding: '0.875rem', borderRadius: '4px', backgroundColor: '#FFFFFF' }} 
                      className="luxury-input"
                    >
                      <option value="Warm Champagne">Warm Champagne Gold</option>
                      <option value="Imperial Bronze">Imperial Bronze Gold</option>
                      <option value="Soft Amber">Soft Gold Amber</option>
                    </select>
                  </div>
                  <div>
                    {renderSettingLabelWithReset('Maison Animation Curve', () => setAppearanceMotion(DEFAULTS.appearance.motion))}
                    <select 
                      value={appearanceMotion} 
                      onChange={(e) => setAppearanceMotion(e.target.value)} 
                      style={{ width: '100%', padding: '0.875rem', borderRadius: '4px', backgroundColor: '#FFFFFF' }} 
                      className="luxury-input"
                    >
                      <option value="Slow & Cinematic">Slow & Cinematic (0.4s bezier)</option>
                      <option value="Instant & Clean">Instant & Snappy (0.2s ease)</option>
                      <option value="Standard Luxury">Standard Luxury (0.3s cubic)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION: FOOTER COPYWRITING */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Footer Copywriting Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => setFooterContentForm({ aboutText: DEFAULTS.footer.aboutText })}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div>
                  {renderSettingLabelWithReset('Maison About Info Text', () => setFooterContentForm({ aboutText: DEFAULTS.footer.aboutText }))}
                  <textarea
                    rows={2}
                    value={footerContentForm.aboutText}
                    onChange={(e) => setFooterContentForm({ ...footerContentForm, aboutText: e.target.value })}
                    onInput={autoResizeTextarea}
                    style={{ width: '100%', overflow: 'hidden', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                    className="luxury-input"
                  />
                </div>
              </div>

              {/* SECTION: SOCIAL MEDIA SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', margin: 0 }}>
                    Social Media Settings
                  </h4>
                  <button
                    type="button"
                    onClick={() => setSocialMediaForm({ ...DEFAULTS.social })}
                    style={{
                      padding: '0.35rem 0.75rem',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(180, 138, 90, 0.05)',
                      border: '1px solid rgba(199, 160, 108, 0.25)',
                      color: 'var(--accent-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-sans)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(180, 138, 90, 0.05)';
                      e.currentTarget.style.color = 'var(--accent-color)';
                    }}
                  >
                    RESET SECTION
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* WhatsApp */}
                  <div className="admin-grid-2-skewed" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'center' }}>
                    <div>
                      {renderSettingLabelWithReset('WhatsApp URL', () => setSocialMediaForm(prev => ({ ...prev, whatsappUrl: DEFAULTS.social.whatsappUrl })))}
                      <input
                        type="text"
                        value={socialMediaForm.whatsappUrl}
                        onChange={(e) => setSocialMediaForm({ ...socialMediaForm, whatsappUrl: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                        placeholder="e.g. https://wa.me/..."
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1.25rem' }}>
                      {renderSettingLabelWithReset('WhatsApp Visibility', () => setSocialMediaForm(prev => ({ ...prev, whatsappEnabled: DEFAULTS.social.whatsappEnabled })))}
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer', marginBottom: 0 }}>
                        <input 
                          type="checkbox" 
                          checked={socialMediaForm.whatsappEnabled}
                          onChange={(e) => setSocialMediaForm({ ...socialMediaForm, whatsappEnabled: e.target.checked })}
                          style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                        />
                        WhatsApp Icon Visible
                      </label>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="admin-grid-2-skewed" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'center' }}>
                    <div>
                      {renderSettingLabelWithReset('Instagram URL', () => setSocialMediaForm(prev => ({ ...prev, instagramUrl: DEFAULTS.social.instagramUrl })))}
                      <input
                        type="text"
                        value={socialMediaForm.instagramUrl}
                        onChange={(e) => setSocialMediaForm({ ...socialMediaForm, instagramUrl: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                        placeholder="e.g. https://instagram.com/..."
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1.25rem' }}>
                      {renderSettingLabelWithReset('Instagram Visibility', () => setSocialMediaForm(prev => ({ ...prev, instagramEnabled: DEFAULTS.social.instagramEnabled })))}
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer', marginBottom: 0 }}>
                        <input 
                          type="checkbox" 
                          checked={socialMediaForm.instagramEnabled}
                          onChange={(e) => setSocialMediaForm({ ...socialMediaForm, instagramEnabled: e.target.checked })}
                          style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                        />
                        Instagram Icon Visible
                      </label>
                    </div>
                  </div>

                  {/* YouTube */}
                  <div className="admin-grid-2-skewed" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'center' }}>
                    <div>
                      {renderSettingLabelWithReset('YouTube URL', () => setSocialMediaForm(prev => ({ ...prev, youtubeUrl: DEFAULTS.social.youtubeUrl })))}
                      <input
                        type="text"
                        value={socialMediaForm.youtubeUrl}
                        onChange={(e) => setSocialMediaForm({ ...socialMediaForm, youtubeUrl: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                        placeholder="e.g. https://youtube.com/..."
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1.25rem' }}>
                      {renderSettingLabelWithReset('YouTube Visibility', () => setSocialMediaForm(prev => ({ ...prev, youtubeEnabled: DEFAULTS.social.youtubeEnabled })))}
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer', marginBottom: 0 }}>
                        <input 
                          type="checkbox" 
                          checked={socialMediaForm.youtubeEnabled}
                          onChange={(e) => setSocialMediaForm({ ...socialMediaForm, youtubeEnabled: e.target.checked })}
                          style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                        />
                        YouTube Icon Visible
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* OVERLAY MODAL: ADD / EDIT PRODUCT */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(47,41,35,0.4)',
            backdropFilter: 'blur(8px)',
            zIndex: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}>
            {/* Backdrop click to close */}
            <div onClick={() => setProductModalOpen(false)} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--accent-color)',
                padding: '3rem 2.5rem',
                width: '100%',
                maxWidth: '700px',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: '0 20px 50px rgba(47,41,35,0.15)',
                position: 'relative',
                borderRadius: '8px'
              }}
            >
              <button
                onClick={() => setProductModalOpen(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.25em', color: 'var(--accent-color)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Olfactory Inventory
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem', color: 'var(--text-primary)' }}>
                  {editingProduct ? 'Modify Boutique Essence' : 'Introduce New Essence'}
                </h3>
              </div>

              <form onSubmit={handleProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Image Upload Zone */}
                <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Bottle Image Presentation</label>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                    {/* Preset selection */}
                    <div>
                      <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Select Preset</label>
                      <select 
                        value={pImage.startsWith('data:') ? '' : pImage} 
                        onChange={(e) => {
                          if (e.target.value) setPImage(e.target.value);
                        }} 
                        style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '4px' }}
                        className="luxury-input"
                      >
                        <option value="">-- Custom Uploaded Image --</option>
                        <option value="/signature_perfume.png">Signature (Gold)</option>
                        <option value="/men_perfume.png">Sauvage (Dark Silver)</option>
                        <option value="/women_perfume.png">Nuit Blanche (Rose Gold)</option>
                        <option value="/oud_perfume.png">Imperiale (Deep Brown)</option>
                      </select>
                    </div>

                    {/* Image Preview / Drag Uploader */}
                    <div 
                      onDragOver={onDragOver}
                      onDragEnter={onDragEnter}
                      onDragLeave={onDragLeave}
                      onDrop={onDrop}
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        border: isDragging ? '2px dashed var(--accent-color)' : '1px dashed var(--accent-color)',
                        borderRadius: '4px',
                        backgroundColor: isDragging ? 'rgba(180, 138, 90, 0.04)' : 'var(--bg-color)',
                        padding: '1rem',
                        textAlign: 'center',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '120px',
                        transition: 'all 0.3s ease'
                      }}
                      className="image-upload-zone"
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        style={{ display: 'none' }} 
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleImageFile(e.target.files[0]);
                          }
                        }}
                      />
                      
                      {pImage ? (
                        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                          <img 
                            src={pImage} 
                            alt="Preview" 
                            style={{ height: '70px', width: 'auto', objectFit: 'contain', border: '1px solid var(--border-color)', padding: '2px', backgroundColor: '#FFFFFF', borderRadius: '4px' }} 
                          />
                          <div style={{ textAlign: 'left' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-color)', display: 'block' }}>Image Loaded</span>
                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                              <span 
                                style={{ fontSize: '0.65rem', textDecoration: 'underline', color: 'var(--accent-color)', cursor: 'pointer' }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  fileInputRef.current?.click();
                                }}
                              >
                                Replace
                              </span>
                              <span 
                                style={{ fontSize: '0.65rem', textDecoration: 'underline', color: '#D32F2F', cursor: 'pointer' }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPImage('');
                                }}
                              >
                                Remove
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block' }}>Drag & drop image here</span>
                          <span style={{ fontSize: '0.65rem', color: 'var(--accent-color)', textDecoration: 'underline', marginTop: '0.25rem', display: 'block' }}>or click to browse files</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.25rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Essence Name</label>
                    <input type="text" value={pName} onChange={(e) => setPName(e.target.value)} required style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Base Price (₹ for 30ml)</label>
                    <input type="number" value={pPrice} onChange={(e) => setPPrice(Number(e.target.value))} required style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Category Mapping</label>
                    <select value={pCategory} onChange={(e) => setPCategory(e.target.value as any)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input">
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Unisex">Unisex</option>
                      <option value="Oud">Oud</option>
                      <option value="Luxury">Luxury</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Stock Count</label>
                    <input type="number" value={pStock} onChange={(e) => setPStock(Number(e.target.value))} required style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Inventory Status</label>
                    <select value={pStatus} onChange={(e) => setPStatus(e.target.value as any)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input">
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out Of Stock">Out Of Stock</option>
                      <option value="Coming Soon">Coming Soon</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ color: 'var(--text-muted)' }}>Dynamic Ribbon Badge</label>
                  <select value={pBadge} onChange={(e) => setPBadge(e.target.value as any)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input">
                    <option value="">No Badge</option>
                    <option value="Luxury Pick">Luxury Pick</option>
                    <option value="Best Seller">Best Seller</option>
                    <option value="New Arrival">New Arrival</option>
                    <option value="Limited Edition">Limited Edition</option>
                    <option value="Exclusive">Exclusive</option>
                  </select>
                </div>

                <div>
                  <label style={{ color: 'var(--text-muted)' }}>Brief Scent Description</label>
                  <input type="text" value={pDescription} onChange={(e) => setPDescription(e.target.value)} required style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                </div>

                <div>
                  <label style={{ color: 'var(--text-muted)' }}>Long Narrative Description</label>
                  <textarea rows={3} value={pLongDesc} onChange={(e) => setPLongDesc(e.target.value)} onInput={autoResizeTextarea} style={{ width: '100%', backgroundColor: '#FFFFFF', overflow: 'hidden', borderRadius: '4px' }} className="luxury-input" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Top Scent Notes</label>
                    <input type="text" value={pTopNotes} onChange={(e) => setPTopNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Heart Scent Notes</label>
                    <input type="text" value={pHeartNotes} onChange={(e) => setPHeartNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Base Scent Notes</label>
                    <input type="text" value={pBaseNotes} onChange={(e) => setPBaseNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                  </div>
                </div>

                <div>
                  <label style={{ color: 'var(--text-muted)' }}>Scent Families (comma separated list)</label>
                  <input type="text" value={pNotes} onChange={(e) => setPNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '4px' }} className="luxury-input" />
                </div>

                <div className="admin-modal-buttons" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button type="submit" className="btn-primary" style={{ flex: 1, padding: '1rem', borderRadius: '30px' }}>
                    {editingProduct ? 'SAVE AMENDMENTS' : 'PUBLISH ESSENCE'}
                  </button>
                  <button type="button" onClick={() => setProductModalOpen(false)} className="btn-secondary" style={{ flex: 1, padding: '1rem', borderRadius: '30px' }}>
                    CANCEL
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECURE DELETE/REJECT CONFIRMATION MODAL */}
      <AnimatePresence>
        {confirmOpen && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(26, 20, 17, 0.65)',
            backdropFilter: 'blur(12px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'rgba(26, 20, 17, 0.96)',
                border: '1px solid rgba(199, 160, 108, 0.35)',
                padding: '2.5rem 2.25rem',
                width: '100%',
                maxWidth: '460px',
                textAlign: 'center',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                position: 'relative',
                color: '#FCF8F2'
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'rgba(211, 47, 47, 0.1)',
                border: '1px solid rgba(211, 47, 47, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: '#E57373'
              }}>
                <Trash2 size={24} strokeWidth={1.5} />
              </div>

              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.45rem',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                marginBottom: '0.75rem',
                color: '#FCF8F2'
              }}>
                {confirmTitle}
              </h3>
              
              <p style={{
                fontSize: '0.85rem',
                color: '#B8A390',
                lineHeight: '1.65',
                marginBottom: '1.75rem'
              }}>
                {confirmMessage}
                {confirmItemName && (
                  <span style={{ display: 'block', marginTop: '0.5rem', color: '#E5C59B', fontWeight: 600, fontStyle: 'italic' }}>
                    "{confirmItemName}"
                  </span>
                )}
              </p>

              <div style={{ display: 'flex', gap: '1.15rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (confirmAction) confirmAction();
                    setConfirmOpen(false);
                  }}
                  style={{
                    flex: 1,
                    padding: '0.85rem',
                    borderRadius: '30px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(211, 47, 47, 0.25)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(211, 47, 47, 0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(211, 47, 47, 0.25)';
                  }}
                >
                  CONFIRM ACTION
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  style={{
                    flex: 1,
                    padding: '0.85rem',
                    borderRadius: '30px',
                    border: '1px solid rgba(199, 160, 108, 0.35)',
                    background: 'transparent',
                    color: '#B8A390',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(199, 160, 108, 0.6)';
                    e.currentTarget.style.color = '#FCF8F2';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(199, 160, 108, 0.35)';
                    e.currentTarget.style.color = '#B8A390';
                  }}
                >
                  CANCEL
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>



      {/* SAVE SETTINGS CONFIRMATION MODAL */}
      <AnimatePresence>
        {saveConfirmOpen && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(26, 20, 17, 0.65)',
            backdropFilter: 'blur(12px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'rgba(26, 20, 17, 0.96)',
                border: '1px solid rgba(199, 160, 108, 0.35)',
                padding: '2.5rem 2.25rem',
                width: '100%',
                maxWidth: '460px',
                textAlign: 'center',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                position: 'relative',
                color: '#FCF8F2'
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'rgba(199, 160, 108, 0.1)',
                border: '1px solid rgba(199, 160, 108, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: '#C7A06C'
              }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                  style={{ display: 'flex' }}
                >
                  <Settings size={24} strokeWidth={1.5} />
                </motion.div>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.45rem',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                marginBottom: '0.75rem',
                color: '#FCF8F2'
              }}>
                Confirm Settings Save
              </h3>
              
              <p style={{
                fontSize: '0.85rem',
                color: '#B8A390',
                lineHeight: '1.65',
                marginBottom: '1.75rem'
              }}>
                Are you sure you want to save the new copywriting, notifications, and appearance configurations? These updates will reflect live on the website.
              </p>

              <div style={{ display: 'flex', gap: '1.15rem' }}>
                <button
                  type="button"
                  onClick={saveSettings}
                  style={{
                    flex: 1,
                    padding: '0.85rem',
                    borderRadius: '30px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #C7A06C 0%, #9B7C52 100%)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(199, 160, 108, 0.25)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(199, 160, 108, 0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(199, 160, 108, 0.25)';
                  }}
                >
                  SAVE CHANGES
                </button>
                <button
                  type="button"
                  onClick={() => setSaveConfirmOpen(false)}
                  style={{
                    flex: 1,
                    padding: '0.85rem',
                    borderRadius: '30px',
                    border: '1px solid rgba(199, 160, 108, 0.35)',
                    background: 'transparent',
                    color: '#B8A390',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(199, 160, 108, 0.6)';
                    e.currentTarget.style.color = '#FCF8F2';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(199, 160, 108, 0.35)';
                    e.currentTarget.style.color = '#B8A390';
                  }}
                >
                  DISMISS
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile view click-outside backdrop */}
      {mobileMenuOpen && (
        <div 
          className="admin-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 9998,
            display: 'none'
          }}
        />
      )}

      {/* Luxury Style Override declarations */}
      <style>{`
        @media (max-width: 768px) {
          .admin-sidebar {
            position: fixed !important;
            top: 80px !important;
            bottom: 0 !important;
            height: calc(100vh - 80px) !important;
            z-index: 9999 !important;
            transition: left 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
            display: flex !important;
          }
          .admin-sidebar-closed {
            left: -280px !important;
          }
          .admin-sidebar-open {
            left: 0 !important;
          }
          .admin-sidebar-toggle-handle {
            display: flex !important;
          }
          .admin-mobile-backdrop {
            display: block !important;
          }
          .admin-main-content {
            padding: 1.5rem !important;
          }
          .admin-stat-cards {
            grid-template-columns: 1fr !important;
          }
          .admin-grid-2,
          .admin-grid-2-skewed,
          .admin-grid-3,
          .admin-grid-social {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
          .admin-order-summary-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1rem !important;
          }
          .admin-order-summary-grid > div:last-child {
            grid-column: span 2 !important;
            justify-content: flex-start !important;
            margin-top: 0.5rem !important;
          }
          .admin-order-details-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .admin-order-status-actions {
            flex-direction: column !important;
            gap: 1rem !important;
          }
          .luxury-collection-card {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1.5rem !important;
            padding: 1.5rem !important;
          }
          .collection-info-wrap {
            width: 100% !important;
          }
          .admin-upload-preview {
            flex-direction: column !important;
            gap: 1rem !important;
            text-align: center !important;
          }
          .admin-upload-preview-text {
            align-items: center !important;
            text-align: center !important;
          }
          .luxury-announcement-card {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 1rem !important;
            padding: 1.25rem !important;
          }
          .admin-reviews-sentiment-col {
            border-left: none !important;
            padding-left: 0 !important;
            margin-top: 1.5rem !important;
          }
          .admin-card-responsive,
          .luxury-settings-block {
            padding: 1.5rem !important;
          }
          .luxury-review-card {
            padding: 1.25rem !important;
          }
          .admin-product-modal {
            padding: 1.5rem 1.25rem !important;
            max-height: 95vh !important;
          }
          .admin-modal-buttons {
            flex-direction: column !important;
            gap: 0.75rem !important;
          }
          .admin-modal-buttons button {
            width: 100% !important;
            margin-left: 0 !important;
          }
          .admin-header-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1rem !important;
          }
          .admin-header-row h2 {
            font-size: 1.8rem !important;
          }
          .admin-header-row p {
            font-size: 0.8rem !important;
          }
          .admin-header-row button {
            width: 100% !important;
            justify-content: center !important;
            margin-top: 0.5rem !important;
          }
          h2 {
            font-size: 1.8rem !important;
          }
          .luxury-stat-card {
            padding: 1.25rem !important;
            border-radius: 16px !important;
          }
          .editorial-product-card {
            padding: 1rem !important;
            gap: 1rem !important;
          }
          .product-card-actions {
            flex-wrap: wrap !important;
            gap: 0.5rem !important;
          }
          .product-card-actions button {
            font-size: 0.65rem !important;
          }
        }

        .admin-sidebar button {
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1) !important;
          border-left: 0px solid transparent !important;
        }
        .admin-sidebar button:hover {
          background-color: rgba(180, 138, 90, 0.04) !important;
          color: var(--accent-color) !important;
          transform: translateX(4px);
        }
        .admin-sidebar button.active {
          box-shadow: inset 0 0 0 1px rgba(199, 160, 108, 0.25), 0 8px 20px rgba(26, 20, 17, 0.15) !important;
        }
        .admin-sidebar button:hover .tab-btn-icon {
          transform: scale(1.1) rotate(5deg) !important;
          color: var(--accent-color) !important;
        }

        .kpi-shimmer-strip {
          position: absolute;
          top: 0;
          left: 0;
          height: 3px;
          width: 100%;
          background: linear-gradient(90deg, transparent 0%, #c7a06c 50%, transparent 100%);
          background-size: 200% 100%;
          animation: kpiShimmerSweep 3s infinite linear;
        }
        @keyframes kpiShimmerSweep {
          0% { background-position: -150% 0; }
          100% { background-position: 150% 0; }
        }

        .luxury-stat-card {
          background-color: rgba(252, 248, 242, 0.65);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22);
          padding: 1.75rem;
          border-radius: 22px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          box-shadow: 0 10px 30px rgba(47, 41, 35, 0.04);
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
          position: relative;
          overflow: hidden;
        }
        .luxury-stat-card:hover {
          transform: translateY(-6px) !important;
          box-shadow: 0 20px 40px rgba(47, 41, 35, 0.08) !important;
          border-color: rgba(199, 160, 108, 0.45) !important;
        }
        .luxury-stat-card:hover .stat-icon-wrapper {
          animation: iconPulse 1.2s infinite ease-in-out;
          border-color: rgba(199, 160, 108, 0.8) !important;
          box-shadow: 0 0 12px rgba(199, 160, 108, 0.3);
        }
        @keyframes iconPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        .node-breathing-outline {
          animation: nodePulseBreathing 2s infinite ease-in-out;
        }
        @keyframes nodePulseBreathing {
          0% { transform: scale(0.85); opacity: 0.8; }
          50% { transform: scale(1.4); opacity: 0.2; }
          100% { transform: scale(0.85); opacity: 0.8; }
        }

        .editorial-product-card {
          background-color: rgba(252, 248, 242, 0.65);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22);
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .editorial-product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(47, 41, 35, 0.08);
          border-color: rgba(199, 160, 108, 0.45);
        }
        .editorial-product-card:hover .product-card-img {
          transform: scale(1.05);
        }

        .chart-container-card {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 22px !important;
          box-shadow: 0 10px 30px rgba(47, 41, 35, 0.04) !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .chart-container-card:hover {
          box-shadow: 0 12px 30px rgba(47, 41, 35, 0.06) !important;
        }

        .chart-trend-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: drawChartLine 2.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes drawChartLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        .admin-table-row {
          transition: all 0.25s ease !important;
        }
        .admin-table-row:hover {
          background-color: rgba(252, 248, 242, 0.85) !important;
          box-shadow: inset 0 0 0 1px rgba(180, 138, 90, 0.1), 0 4px 12px rgba(47, 41, 35, 0.02) !important;
        }

        .order-luxury-row {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 16px !important;
          padding: 1.75rem 2rem 2.25rem !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .order-luxury-row:hover {
          transform: translateX(6px) !important;
          border-left: 4px solid var(--accent-color) !important;
          box-shadow: 0 12px 30px rgba(47,41,35,0.05) !important;
          background-color: rgba(252, 248, 242, 0.8) !important;
        }

        .payment-luxury-row {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 16px !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .payment-luxury-row:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 30px rgba(47,41,35,0.05) !important;
          border-color: var(--accent-color) !important;
          background-color: rgba(252, 248, 242, 0.8) !important;
        }

        .luxury-collection-card {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 16px !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .luxury-collection-card:hover {
          transform: translateY(-6px) !important;
          box-shadow: 0 15px 35px rgba(47, 41, 35, 0.05) !important;
          border-color: var(--accent-color) !important;
          background-color: rgba(252, 248, 242, 0.8) !important;
        }
        .luxury-collection-card:hover .collection-img-wrap img {
          transform: scale(1.05) !important;
        }
        .collection-delete-btn:hover {
          background-color: #D32F2F !important;
          color: #FFFFFF !important;
          border-color: #D32F2F !important;
        }

        .luxury-review-card {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 16px !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .luxury-review-card:hover {
          border-color: var(--accent-color) !important;
          background-color: rgba(252, 248, 242, 0.8) !important;
        }

        .luxury-input {
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1) !important;
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          background-color: rgba(255, 255, 255, 0.45) !important;
          backdrop-filter: blur(5px) !important;
          outline: none !important;
          border-radius: 8px !important;
        }
        .luxury-input:focus {
          border-color: var(--accent-color) !important;
          box-shadow: 0 0 0 3px rgba(199, 160, 108, 0.25) !important;
          background-color: #FFFFFF !important;
        }

        .luxury-settings-block {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 16px !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
          box-shadow: var(--shadow-subtle) !important;
        }
        .luxury-settings-block:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 30px rgba(47, 41, 35, 0.04) !important;
          border-color: var(--accent-color) !important;
          background-color: rgba(252, 248, 242, 0.8) !important;
        }

        .luxury-announcement-card {
          background-color: rgba(252, 248, 242, 0.65) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(199, 160, 108, 0.22) !important;
          border-radius: 16px !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .luxury-announcement-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 30px rgba(47, 41, 35, 0.04) !important;
          border-color: var(--accent-color) !important;
          background-color: rgba(252, 248, 242, 0.8) !important;
        }

        .btn-publish-ann {
          position: relative;
          overflow: hidden;
        }
        .btn-publish-ann::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
          transform: skewX(-25deg);
          transition: none;
        }
        .btn-publish-ann:hover::after {
          left: 150%;
          transition: all 0.6s ease;
        }

        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .btn-primary::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
          transform: skewX(-25deg);
          transition: none;
        }
        .btn-primary:hover::after {
          left: 150%;
          transition: all 0.6s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
