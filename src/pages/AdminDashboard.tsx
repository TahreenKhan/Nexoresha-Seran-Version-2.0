import React, { useState, useEffect, useRef } from 'react';
import { useApp, type PerfumeExtended, type Order, type Announcement } from '../context/AppContext';
import { 
  TrendingUp, Package, ShoppingCart, Star, Plus, Edit2, Trash2, Eye, EyeOff, X, 
  Settings, Volume2, Layers, CreditCard, ChevronRight, Pin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'overview' | 'products' | 'orders' | 'payments' | 'collections' | 'reviews' | 'announcements' | 'settings';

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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const st = getStyles(currentStatus);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              top: '120%',
              left: 0,
              zIndex: 100,
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '0.4rem',
              minWidth: '170px',
              boxShadow: '0 10px 25px rgba(47, 41, 35, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.2rem'
            }}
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
        )}
      </AnimatePresence>
    </div>
  );
}

export const AdminDashboard: React.FC = () => {
  const {
    products, addProduct, updateProduct, deleteProduct,
    orders, updateOrderStatus, updatePaymentStatus,
    collections, addCollection, updateCollection, deleteCollection,
    announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement,
    reviews, approveReview, rejectReview, deleteReview, togglePinReview,
    homepageContent, updateHomepageContent
  } = useApp();

  const [activeTab, setActiveTab] = useState<Tab>('overview');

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
  const [savedCollectionId, setSavedCollectionId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Settings State
  const [brandStoryForm, setBrandStoryForm] = useState({ ...homepageContent.brandStory });
  const [whyChooseForm] = useState({ ...homepageContent.whyChoose });
  const [reviewsHeaderForm] = useState({ ...homepageContent.reviewsHeader });
  const [contactInfoForm, setContactInfoForm] = useState({ ...homepageContent.contactInfo });
  const [footerContentForm, setFooterContentForm] = useState({ ...homepageContent.footerContent });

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

  // Collection Form State
  const [cName, setCName] = useState('');
  const [cFilter, setCFilter] = useState<'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury'>('Men');
  const [cTagline, setCTagline] = useState('');
  const [cDesc, setCDesc] = useState('');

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
    addAnnouncement({
      type: newAnnType,
      message: newAnnMsg,
      isActive: true
    });
    setNewAnnMsg('');
  };

  const handleAddCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cDesc.trim()) return;
    addCollection({
      name: cName,
      filterValue: cFilter,
      image: cFilter === 'Men' ? '/men_perfume.png' : (cFilter === 'Women' ? '/women_perfume.png' : '/signature_perfume.png'),
      tagline: cTagline,
      description: cDesc
    });
    setCName('');
    setCTagline('');
    setCDesc('');
  };

  const saveSettings = () => {
    updateHomepageContent({
      brandStory: brandStoryForm,
      whyChoose: whyChooseForm,
      reviewsHeader: reviewsHeaderForm,
      contactInfo: contactInfoForm,
      footerContent: footerContentForm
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

    alert('Bespoke brand settings saved successfully.');
  };

  const showSavedIndicator = (id: string) => {
    setSavedCollectionId(id);
    setTimeout(() => {
      setSavedCollectionId(null);
    }, 1500);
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
      }} className="admin-sidebar">
        <div style={{ marginBottom: '2.5rem', paddingLeft: '0.5rem' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--accent-color)', fontWeight: 600, textTransform: 'uppercase' }}>
            Maison Management
          </span>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem', color: 'var(--text-primary)' }}>
            CMS Studio
          </h4>
        </div>

        {/* Tab Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {(['overview', 'products', 'orders', 'payments', 'collections', 'reviews', 'announcements', 'settings'] as Tab[]).map((tab) => {
            const label = tab.charAt(0).toUpperCase() + tab.slice(1);
            const isActive = activeTab === tab;
            let Icon = TrendingUp;
            if (tab === 'products') Icon = Package;
            if (tab === 'orders') Icon = ShoppingCart;
            if (tab === 'payments') Icon = CreditCard;
            if (tab === 'collections') Icon = Layers;
            if (tab === 'reviews') Icon = Star;
            if (tab === 'announcements') Icon = Volume2;
            if (tab === 'settings') Icon = Settings;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  width: '100%',
                  padding: '0.85rem 1rem',
                  paddingLeft: isActive ? '1.25rem' : '1rem',
                  backgroundColor: isActive ? 'rgba(180, 138, 90, 0.06)' : 'transparent',
                  border: 'none',
                  borderLeft: isActive ? '3px solid var(--accent-color)' : '0px solid transparent',
                  borderRadius: isActive ? '0 8px 8px 0' : '8px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--accent-color)' : 'var(--text-muted)',
                  textAlign: 'left',
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                className="admin-tab-btn"
              >
                <Icon size={16} strokeWidth={1.5} style={{ transition: 'transform 0.3s ease' }} className="tab-btn-icon" />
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
                <ChevronRight size={12} style={{ opacity: isActive ? 1 : 0, transition: 'all 0.3s ease', transform: isActive ? 'translateX(2px)' : 'none' }} />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, padding: '3.5rem', overflowX: 'hidden' }}>
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                At A Glance
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Executive stats and sales summaries of Nexoresha Seran.</p>
            </div>

            {/* Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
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
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.title}</span>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-primary)', marginTop: '0.5rem', fontWeight: 500 }}>
                      <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                    </h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{stat.desc}</p>
                  </div>
                  <div style={{ color: 'var(--accent-color)', padding: '0.5rem', backgroundColor: 'var(--bg-color)', borderRadius: '50%' }}>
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
                      <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="5,5" />

                  {/* Gradient Area */}
                  <path
                    d="M0,200 L0,150 L100,120 L200,160 L300,90 L400,110 L500,45 L600,60 L600,200 Z"
                    fill="url(#chartGrad)"
                  />

                  {/* Trend Line with pathLength draw effect */}
                  <path
                    d="M0,150 L100,120 L200,160 L300,90 L400,110 L500,45 L600,60"
                    fill="none"
                    stroke="var(--accent-color)"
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
                            fill="rgba(180, 138, 90, 0.15)"
                            stroke="rgba(180, 138, 90, 0.4)"
                            strokeWidth="1"
                            style={{ pointerEvents: 'none' }}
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

                {/* Live Tooltip */}
                {hoveredPoint && (
                  <div style={{
                    position: 'absolute',
                    left: `calc(${(hoveredPoint.x / 600) * 100}% - 50px)`,
                    top: `${hoveredPoint.y - 65}px`,
                    width: '100px',
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-color)',
                    padding: '0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    textAlign: 'center',
                    boxShadow: '0 8px 24px rgba(47,41,35,0.15)',
                    pointerEvents: 'none',
                    zIndex: 10,
                    animation: 'fadeIn 0.2s ease'
                  }}>
                    <div style={{ fontWeight: 600 }}>{hoveredPoint.label}</div>
                    <div style={{ color: 'var(--accent-color)', marginTop: '0.15rem', fontWeight: 600 }}>₹{hoveredPoint.value.toLocaleString('en-IN')}</div>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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

            {/* Products Directory Grid / Table */}
            <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.75rem 1rem' }}>Image</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Name</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Category</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Price (Base)</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Stock</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Featured</th>
                      <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', opacity: p.isHidden ? 0.6 : 1 }} className="admin-table-row">
                        <td style={{ padding: '1rem' }}>
                          <img src={p.image} alt={p.name} style={{ width: '45px', height: '45px', objectFit: 'cover', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
                        </td>
                        <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                          {p.name}
                          {p.badge && (
                            <span style={{
                              marginLeft: '0.5rem',
                              fontSize: '0.6rem',
                              backgroundColor: 'var(--bg-secondary)',
                              color: 'var(--accent-color)',
                              padding: '0.15rem 0.45rem',
                              fontWeight: 600,
                              borderRadius: '4px'
                            }}>{p.badge}</span>
                          )}
                        </td>
                        <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{p.category}</td>
                        <td style={{ padding: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>₹{p.price.toLocaleString('en-IN')}</td>
                        <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{p.stock}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            color: p.status === 'In Stock' ? '#2E7D32' : (p.status === 'Low Stock' ? 'var(--accent-color)' : '#D32F2F'),
                            fontWeight: 600,
                            fontSize: '0.75rem'
                          }}>{p.status}</span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ color: p.isFeatured ? 'var(--accent-color)' : 'var(--text-muted)', fontSize: '0.8rem' }}>
                            {p.isFeatured ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                            <button
                              onClick={() => updateProduct(p.id, { isHidden: !p.isHidden })}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                              title={p.isHidden ? 'Show product' : 'Hide product'}
                            >
                              {p.isHidden ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                            <button
                              onClick={() => openEditProductModal(p)}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-color)', transition: 'color 0.2s' }}
                              className="product-btn-edit"
                              title="Edit Product"
                            >
                              <Edit2 size={16} style={{ transition: 'transform 0.25s ease' }} />
                            </button>
                            <button
                              onClick={() => { if(confirm('Delete ' + p.name + '?')) deleteProduct(p.id); }}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D32F2F', transition: 'color 0.2s' }}
                              className="product-btn-delete"
                              title="Delete Product"
                            >
                              <Trash2 size={16} style={{ transition: 'transform 0.25s ease' }} />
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

        {/* TAB 3: ORDERS */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                Transaction Orders
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Track dispatch cycles, logistics steps and customer delivery timelines.</p>
            </div>

            {/* Horizontal stack of luxury order cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.map((o) => {
                return (
                  <div
                    key={o.id}
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '1.5rem 2rem',
                      display: 'grid',
                      gridTemplateColumns: '1.2fr 2.5fr 2.5fr 1.3fr 1.5fr',
                      alignItems: 'center',
                      gap: '1.5rem',
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                      borderLeft: '4px solid transparent'
                    }}
                    className="order-luxury-row"
                  >
                    {/* Order ID Reference */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>ID Reference</span>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{o.id}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{o.date}</span>
                    </div>

                    {/* Customer Profile Info */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Collector</span>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{o.customerName}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{o.customerEmail}</span>
                      {o.customerPhone && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{o.customerPhone}</span>}
                    </div>

                    {/* Cargo Items */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Essences</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                        {o.items.map((item, idx) => (
                          <span key={idx} style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                            • {item.name} ({item.size}ml) × {item.quantity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Subtotal */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Total Value</span>
                      <span style={{ fontWeight: 600, color: 'var(--accent-color)', fontSize: '1rem', marginTop: '0.25rem' }}>₹{o.total.toLocaleString('en-IN')}</span>
                    </div>

                    {/* Milestone Phase Dropdown selector */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Milestone Phase</span>
                      <StatusDropdown
                        currentStatus={o.status}
                        onStatusChange={(status) => updateOrderStatus(o.id, status)}
                        options={['Order Received', 'Processing', 'Packed', 'Dispatched', 'Out For Delivery', 'Delivered', 'Cancelled']}
                        getStyles={getStatusStyles}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: PAYMENTS */}
        {activeTab === 'payments' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                Payment Ledger
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Update customer invoice details and transaction statuses.</p>
            </div>

            {/* Financial Overview Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="stats-grid">
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Accumulated Revenue</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--accent-color)', marginTop: '0.5rem', fontWeight: 500 }}>
                  <CountUp to={totalPaidRevenue} prefix="₹" />
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Successfully captured checkout transactions</p>
              </div>
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending Invoices</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>
                  <CountUp to={orders.filter(o => o.paymentStatus === 'Pending').reduce((sum, o) => sum + o.total, 0)} prefix="₹" />
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Awaiting cash clearance / bank approval</p>
              </div>
            </div>

            {/* Payments Card Stack List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.map((o) => {
                return (
                  <div
                    key={o.id}
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '1.5rem 2rem',
                      display: 'grid',
                      gridTemplateColumns: '1.2fr 2fr 2.5fr 1.5fr 1.8fr',
                      alignItems: 'center',
                      gap: '1.5rem',
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                    className="payment-luxury-row"
                  >
                    {/* Reference ID */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Reference ID</span>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{o.id}</span>
                    </div>

                    {/* Date */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Date logged</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{o.date}</span>
                    </div>

                    {/* Customer */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Payer</span>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{o.customerName}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{o.customerEmail}</span>
                    </div>

                    {/* Value */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Amount</span>
                      <span style={{ fontWeight: 600, color: 'var(--accent-color)', fontSize: '0.95rem', marginTop: '0.25rem' }}>₹{o.total.toLocaleString('en-IN')}</span>
                    </div>

                    {/* Payment status select */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Invoice status</span>
                      <StatusDropdown
                        currentStatus={o.paymentStatus}
                        onStatusChange={(status) => updatePaymentStatus(o.id, status as any)}
                        options={['Pending', 'Paid', 'Refunded', 'Failed']}
                        getStyles={getPaymentStatusStyles}
                      />
                    </div>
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
              {collections.map((col) => (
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
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div>
                        <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Collection Name</label>
                        <input
                          type="text"
                          value={col.name}
                          onChange={(e) => {
                            updateCollection(col.id, { name: e.target.value });
                            showSavedIndicator(col.id);
                          }}
                          className="luxury-input"
                          style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: '#FFFFFF', borderRadius: '4px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Tagline</label>
                        <input
                          type="text"
                          value={col.tagline}
                          onChange={(e) => {
                            updateCollection(col.id, { tagline: e.target.value });
                            showSavedIndicator(col.id);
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
                        value={col.description}
                        onChange={(e) => {
                          updateCollection(col.id, { description: e.target.value });
                          showSavedIndicator(col.id);
                        }}
                        onInput={autoResizeTextarea}
                        className="luxury-input"
                        style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: '#FFFFFF', overflow: 'hidden', borderRadius: '4px' }}
                      />
                      {/* Auto-save indicator using AnimatePresence */}
                      <AnimatePresence>
                        {savedCollectionId === col.id && (
                          <motion.span
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.3 }}
                            style={{
                              position: 'absolute',
                              bottom: '-1.25rem',
                              right: '0',
                              fontSize: '0.65rem',
                              color: 'var(--accent-color)',
                              fontWeight: 600
                            }}
                          >
                            ✓ Changes Saved
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <button
                    onClick={() => { if(confirm('Delete ' + col.name + '?')) deleteCollection(col.id); }}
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
              ))}

              {/* Add Collection form box */}
              <div style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px dashed var(--accent-color)',
                padding: '2.5rem',
                borderRadius: '8px'
              }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                  Create New Collection
                </h4>
                <form onSubmit={handleAddCollection} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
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
                  <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2.5rem', alignSelf: 'flex-start', fontSize: '0.75rem', borderRadius: '30px' }}>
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
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                Review Curation
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Approve new submissions, pin highlighted reviews to show first, and delete spam.</p>
            </div>

            {/* Reviews Cards Grid with layout shifting transitions */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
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
                      "{rev.text}"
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
                              onClick={() => rejectReview(rev.id)}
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
                          onClick={() => deleteReview(rev.id)}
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
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                Announcements Studio
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Manage top bar notification cycles, launch banners, and limited alerts.</p>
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
                        onChange={(e) => setNewAnnType(e.target.value as any)}
                        style={{ width: '100%', padding: '0.875rem', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      >
                        <option value="New Launch">New Launch</option>
                        <option value="Exclusive Collection">Exclusive Collection</option>
                        <option value="Luxury Drop">Luxury Drop</option>
                        <option value="Seasonal Collection">Seasonal Collection</option>
                      </select>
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
                <div style={{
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
                      {newAnnType}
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
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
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
                          onClick={() => deleteAnnouncement(ann.id)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                          title="Delete Banner"
                        >
                          <Trash2 size={16} />
                        </button>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                  Maison Brand Settings
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Modify copywriting across brand stories, concierge desks and testimonials.</p>
              </div>
              <button onClick={saveSettings} className="btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.75rem', borderRadius: '30px' }}>
                SAVE BESPOKE COPY
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
              {/* SECTION: BRAND IDENTITY */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  Brand Identity Settings
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Story Title</label>
                      <input
                        type="text"
                        value={brandStoryForm.title}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, title: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Story Subtitle</label>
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
                    <label style={{ color: 'var(--text-muted)' }}>Main Narrative Text</label>
                    <textarea
                      rows={4}
                      value={brandStoryForm.description}
                      onChange={(e) => setBrandStoryForm({ ...brandStoryForm, description: e.target.value })}
                      onInput={autoResizeTextarea}
                      style={{ width: '100%', overflow: 'hidden', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Highlighted Quote Text</label>
                      <input
                        type="text"
                        value={brandStoryForm.mainQuote}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, mainQuote: e.target.value })}
                        style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      <label style={{ color: 'var(--text-muted)' }}>Quote Author Signature</label>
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
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  Store Settings
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Concierge WhatsApp / Phone</label>
                    <input
                      type="text"
                      value={contactInfoForm.phone}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, phone: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Concierge Email</label>
                    <input
                      type="email"
                      value={contactInfoForm.email}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, email: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Concierge Flagship Location Address</label>
                    <input
                      type="text"
                      value={contactInfoForm.address}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, address: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Working Hours</label>
                    <input
                      type="text"
                      value={contactInfoForm.hours}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, hours: e.target.value })}
                      style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }}
                      className="luxury-input"
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.25rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Store Tax / VAT rate (%)</label>
                    <input type="number" defaultValue={18} className="luxury-input" style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Default Currency</label>
                    <input type="text" defaultValue="INR (₹)" disabled className="luxury-input" style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF', opacity: 0.6 }} />
                  </div>
                </div>
              </div>

              {/* SECTION: DELIVERY SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  Delivery Settings
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Default Courier Partner</label>
                    <input type="text" defaultValue="Maison Express Logistics" className="luxury-input" style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Estimated Dispatch Duration</label>
                    <input type="text" defaultValue="24 - 48 Hours" className="luxury-input" style={{ width: '100%', borderRadius: '4px', backgroundColor: '#FFFFFF' }} />
                  </div>
                </div>
              </div>

              {/* SECTION: NOTIFICATION SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  Notification Settings
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={notifOrderEmail}
                      onChange={(e) => setNotifOrderEmail(e.target.checked)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                    />
                    Order Confirmation Emails (Dispatch logs automated)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textTransform: 'none', letterSpacing: 'normal', fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={notifLowStock}
                      onChange={(e) => setNotifLowStock(e.target.checked)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                    />
                    Low Stock Alerts (Automated pings when stock under 5 units)
                  </label>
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

              {/* SECTION: APPEARANCE SETTINGS */}
              <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2.5rem', borderRadius: '8px' }} className="luxury-settings-block">
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  Appearance Settings
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-muted)' }}>Primary Typography Font</label>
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
                    <label style={{ color: 'var(--text-muted)' }}>Accent Tint Hue</label>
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
                    <label style={{ color: 'var(--text-muted)' }}>Maison Animation Curve</label>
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
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  Footer Copywriting Settings
                </h4>
                <div>
                  <label style={{ color: 'var(--text-muted)' }}>Maison About Info Text</label>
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
            </div>
          </div>
        )}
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
                                  setPImage('/signature_perfume.png');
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

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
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

      {/* Luxury Style Override declarations */}
      <style>{`
        .admin-sidebar button {
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1) !important;
          border-left: 0px solid transparent !important;
        }
        .admin-sidebar button:hover {
          background-color: rgba(180, 138, 90, 0.04) !important;
          color: var(--accent-color) !important;
          padding-left: 1.25rem !important;
          box-shadow: inset 2px 0 0 rgba(180, 138, 90, 0.4);
        }
        .admin-sidebar button:hover .tab-btn-icon {
          transform: scale(1.1) rotate(5deg) !important;
          color: var(--accent-color) !important;
        }

        .luxury-stat-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          padding: 1.75rem;
          border-radius: 8px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          box-shadow: var(--shadow-subtle);
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .luxury-stat-card:hover {
          transform: translateY(-8px) !important;
          box-shadow: 0 20px 40px rgba(47, 41, 35, 0.08) !important;
          border-color: var(--accent-color) !important;
        }

        .chart-container-card {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .chart-container-card:hover {
          box-shadow: 0 12px 30px rgba(47, 41, 35, 0.04) !important;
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

        .chart-node-point {
          transform-origin: center;
          transform: scale(0);
          animation: popChartPoint 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes popChartPoint {
          to {
            transform: scale(1);
          }
        }

        .admin-table-row {
          transition: all 0.25s ease !important;
        }
        .admin-table-row:hover {
          background-color: rgba(255, 255, 255, 0.5) !important;
          box-shadow: inset 0 0 0 1px rgba(180, 138, 90, 0.15), 0 4px 12px rgba(47, 41, 35, 0.02) !important;
        }

        .product-btn-edit:hover {
          color: var(--accent-color) !important;
        }
        .product-btn-edit:hover svg {
          transform: scale(1.15) rotate(15deg);
        }
        .product-btn-delete:hover {
          color: #D32F2F !important;
        }
        .product-btn-delete:hover svg {
          transform: scale(1.15);
        }

        .luxury-input {
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
          border: 1px solid var(--border-color) !important;
          outline: none !important;
        }
        .luxury-input:focus {
          border-color: var(--accent-color) !important;
          box-shadow: 0 0 0 2px rgba(180, 138, 90, 0.15) !important;
          background-color: #FFFFFF !important;
        }

        .image-upload-zone {
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .image-upload-zone:hover {
          border-color: var(--accent-color) !important;
          background-color: #FFFFFF !important;
        }

        .order-luxury-row {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .order-luxury-row:hover {
          transform: translateX(6px) !important;
          border-left: 4px solid var(--accent-color) !important;
          box-shadow: 0 10px 25px rgba(47,41,35,0.03) !important;
          background-color: #FFFFFF !important;
        }

        .payment-luxury-row {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .payment-luxury-row:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 10px 25px rgba(47,41,35,0.03) !important;
          border-color: var(--accent-color) !important;
          background-color: #FFFFFF !important;
        }

        .luxury-collection-card {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .luxury-collection-card:hover {
          transform: translateY(-6px) !important;
          box-shadow: 0 15px 35px rgba(47, 41, 35, 0.05) !important;
          border-color: var(--accent-color) !important;
        }
        .luxury-collection-card:hover .collection-img-wrap img {
          transform: scale(1.05) !important;
        }
        .collection-delete-btn:hover {
          background-color: #D32F2F !important;
          color: #FFFFFF !important;
          border-color: #D32F2F !important;
        }

        .luxury-review-card:hover {
          border-color: var(--accent-color) !important;
        }
        .review-stars-wrap svg {
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .review-stars-wrap svg:nth-child(1) { transition-delay: 0ms; }
        .review-stars-wrap svg:nth-child(2) { transition-delay: 30ms; }
        .review-stars-wrap svg:nth-child(3) { transition-delay: 60ms; }
        .review-stars-wrap svg:nth-child(4) { transition-delay: 90ms; }
        .review-stars-wrap svg:nth-child(5) { transition-delay: 120ms; }
        .luxury-review-card:hover .review-stars-wrap svg {
          transform: scale(1.15) rotate(5deg);
        }
        .btn-curate-approve:hover {
          background-color: var(--accent-color) !important;
          color: #FFFFFF !important;
        }
        .btn-curate-reject:hover {
          background-color: #D32F2F !important;
          color: #FFFFFF !important;
        }
        .btn-review-delete:hover {
          color: #D32F2F !important;
          transform: scale(1.15);
        }

        .luxury-announcement-card {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
          border-left: 3px solid transparent !important;
        }
        .luxury-announcement-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 30px rgba(47, 41, 35, 0.04) !important;
          border-color: var(--accent-color) !important;
          border-left-color: var(--accent-color) !important;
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
          background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
          transform: skewX(-25deg);
          transition: none;
        }
        .btn-publish-ann:hover::after {
          left: 150%;
          transition: all 0.6s ease;
        }

        .luxury-settings-block {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
          box-shadow: var(--shadow-subtle) !important;
        }
        .luxury-settings-block:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 30px rgba(47, 41, 35, 0.04) !important;
          border-color: var(--accent-color) !important;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
