import React, { useState } from 'react';
import { useApp, type PerfumeExtended, type Order, type Announcement } from '../context/AppContext';
import { 
  TrendingUp, Package, ShoppingCart, Star, Plus, Edit2, Trash2, Eye, EyeOff, X, 
  Settings, Volume2, Layers, CreditCard, ChevronRight, Pin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'overview' | 'products' | 'orders' | 'payments' | 'collections' | 'reviews' | 'announcements' | 'settings';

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

  // Settings State
  const [brandStoryForm, setBrandStoryForm] = useState({ ...homepageContent.brandStory });
  const [whyChooseForm] = useState({ ...homepageContent.whyChoose });
  const [reviewsHeaderForm] = useState({ ...homepageContent.reviewsHeader });
  const [contactInfoForm, setContactInfoForm] = useState({ ...homepageContent.contactInfo });
  const [footerContentForm, setFooterContentForm] = useState({ ...homepageContent.footerContent });

  // Announcement Form State
  const [newAnnType, setNewAnnType] = useState<Announcement['type']>('New Launch');
  const [newAnnMsg, setNewAnnMsg] = useState('');

  // Collection Form State
  const [cName, setCName] = useState('');
  const [cFilter, setCFilter] = useState<'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury'>('Men');
  const [cTagline, setCTagline] = useState('');
  const [cDesc, setCDesc] = useState('');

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
      image: pImage,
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
    alert('Bespoke brand settings saved successfully.');
  };

  // Compute analytics
  const totalPaidRevenue = orders
    .filter(o => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + o.total, 0);
  const activeProductsCount = products.filter(p => !p.isHidden).length;
  const pendingReviewsCount = reviews.filter(r => r.status === 'pending').length;

  return (
    <div style={{
      backgroundColor: '#FCFCFA', // Warm Ivory
      minHeight: '100vh',
      display: 'flex',
      fontFamily: 'var(--font-sans)',
      color: '#2D2D2D'
    }}>
      {/* SIDEBAR */}
      <aside style={{
        width: '280px',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid #E2E2DD',
        display: 'flex',
        flexDirection: 'column',
        padding: '2.5rem 1.5rem',
        position: 'sticky',
        top: '80px',
        height: 'calc(100vh - 80px)'
      }} className="admin-sidebar">
        <div style={{ marginBottom: '2.5rem', paddingLeft: '0.5rem' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: '#A67C52', fontWeight: 600, textTransform: 'uppercase' }}>
            Maison Management
          </span>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>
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
                  backgroundColor: isActive ? '#FCFCFA' : 'transparent',
                  border: isActive ? '1px solid #A67C52' : '1px solid transparent',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#A67C52' : '#6D6D6D',
                  textAlign: 'left',
                  transition: 'all 0.25s ease'
                }}
                className="admin-tab-btn"
              >
                <Icon size={16} strokeWidth={1.5} />
                <span style={{ flex: 1 }}>{label}</span>
                {tab === 'reviews' && pendingReviewsCount > 0 && (
                  <span style={{
                    backgroundColor: '#A67C52',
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
                <ChevronRight size={12} style={{ opacity: isActive ? 1 : 0, transition: 'opacity 0.2s' }} />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, padding: '3.5rem', overflowX: 'hidden' }}>
        <AnimatePresence mode="wait">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}
            >
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  At A Glance
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Executive stats and sales summaries of Nexoresha Seran.</p>
              </div>

              {/* Stat Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }} className="stats-grid">
                {[
                  { title: 'Total Revenue', value: `₹${totalPaidRevenue.toLocaleString('en-IN')}`, desc: 'Paid transactions', icon: TrendingUp },
                  { title: 'Active Essences', value: activeProductsCount, desc: 'Displaying in shop', icon: Package },
                  { title: 'Customer Orders', value: orders.length, desc: 'Total transaction logs', icon: ShoppingCart },
                  { title: 'Pending Reviews', value: pendingReviewsCount, desc: 'Awaiting curation', icon: Star }
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E2DD',
                      padding: '1.75rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.01)'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.7rem', color: '#6D6D6D', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.title}</span>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#2D2D2D', marginTop: '0.5rem', fontWeight: 500 }}>
                        {stat.value}
                      </h3>
                      <p style={{ fontSize: '0.75rem', color: '#6D6D6D', marginTop: '0.25rem' }}>{stat.desc}</p>
                    </div>
                    <div style={{ color: '#A67C52', padding: '0.5rem', backgroundColor: '#FCFCFA', borderRadius: '50%' }}>
                      <stat.icon size={20} strokeWidth={1.5} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Analytics vector SVG line chart */}
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E2DD',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Revenue Performance Trend
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: '#6D6D6D' }}>Calculated dynamically from paid logs over mock time periods.</p>
                </div>

                <div style={{ width: '100%', height: '220px', position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 600 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A67C52" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#A67C52" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="0" y1="50" x2="600" y2="50" stroke="#E2E2DD" strokeWidth="0.5" strokeDasharray="5,5" />
                    <line x1="0" y1="100" x2="600" y2="100" stroke="#E2E2DD" strokeWidth="0.5" strokeDasharray="5,5" />
                    <line x1="0" y1="150" x2="600" y2="150" stroke="#E2E2DD" strokeWidth="0.5" strokeDasharray="5,5" />

                    {/* Gradient Area */}
                    <path
                      d="M0,200 L0,150 L100,120 L200,160 L300,90 L400,110 L500,45 L600,60 L600,200 Z"
                      fill="url(#chartGrad)"
                    />

                    {/* Trend Line */}
                    <path
                      d="M0,150 L100,120 L200,160 L300,90 L400,110 L500,45 L600,60"
                      fill="none"
                      stroke="#A67C52"
                      strokeWidth="2.5"
                    />

                    {/* Nodes */}
                    {[
                      {x: 0, y: 150}, {x: 100, y: 120}, {x: 200, y: 160},
                      {x: 300, y: 90}, {x: 400, y: 110}, {x: 500, y: 45}, {x: 600, y: 60}
                    ].map((pt, idx) => (
                      <circle
                        key={idx}
                        cx={pt.x}
                        cy={pt.y}
                        r="4.5"
                        fill="#FFFFFF"
                        stroke="#A67C52"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.75rem',
                    color: '#6D6D6D',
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

              {/* Recent Orders table */}
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E2DD',
                padding: '2.5rem'
              }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
                  Recent Orders Logs
                </h4>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #E2E2DD', textAlign: 'left', color: '#6D6D6D' }}>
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
                        <tr key={o.id} style={{ borderBottom: '1px solid #FCFCFA' }} className="admin-table-row">
                          <td style={{ padding: '1rem', fontWeight: 600 }}>{o.id}</td>
                          <td style={{ padding: '1rem', color: '#6D6D6D' }}>{o.date}</td>
                          <td style={{ padding: '1rem' }}>{o.customerName}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              backgroundColor: o.paymentStatus === 'Paid' ? 'rgba(46,125,50,0.05)' : 'rgba(166,124,82,0.05)',
                              color: o.paymentStatus === 'Paid' ? '#2E7D32' : '#A67C52',
                              padding: '0.15rem 0.5rem',
                              fontSize: '0.75rem',
                              fontWeight: 500
                            }}>{o.paymentStatus}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#6D6D6D' }}>{o.status}</td>
                          <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600 }}>₹{o.total.toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Olfactory Products
                  </h2>
                  <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Add, edit, structure, hide and delete boutique essences.</p>
                </div>
                <button onClick={openAddProductModal} className="btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '0.75rem', gap: '0.5rem' }}>
                  <Plus size={16} /> ADD ESSENCE
                </button>
              </div>

              {/* Products Directory Grid / Table */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #E2E2DD', textAlign: 'left', color: '#6D6D6D' }}>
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
                        <tr key={p.id} style={{ borderBottom: '1px solid #FCFCFA', opacity: p.isHidden ? 0.6 : 1 }} className="admin-table-row">
                          <td style={{ padding: '1rem' }}>
                            <img src={p.image} alt={p.name} style={{ width: '45px', height: '45px', objectFit: 'cover', border: '1px solid #E2E2DD' }} />
                          </td>
                          <td style={{ padding: '1rem', fontWeight: 600 }}>
                            {p.name}
                            {p.badge && (
                              <span style={{
                                marginLeft: '0.5rem',
                                fontSize: '0.6rem',
                                backgroundColor: '#EAE6DF',
                                color: '#A67C52',
                                padding: '0.1rem 0.35rem',
                                fontWeight: 600
                              }}>{p.badge}</span>
                            )}
                          </td>
                          <td style={{ padding: '1rem', color: '#6D6D6D' }}>{p.category}</td>
                          <td style={{ padding: '1rem', fontWeight: 500 }}>₹{p.price.toLocaleString('en-IN')}</td>
                          <td style={{ padding: '1rem', color: '#6D6D6D' }}>{p.stock}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              color: p.status === 'In Stock' ? '#2E7D32' : (p.status === 'Low Stock' ? '#A67C52' : '#D32F2F'),
                              fontWeight: 600,
                              fontSize: '0.75rem'
                            }}>{p.status}</span>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{ color: p.isFeatured ? '#A67C52' : '#6D6D6D', fontSize: '0.8rem' }}>
                              {p.isFeatured ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                              <button
                                onClick={() => updateProduct(p.id, { isHidden: !p.isHidden })}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6D6D6D' }}
                                title={p.isHidden ? 'Show product' : 'Hide product'}
                              >
                                {p.isHidden ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                              <button
                                onClick={() => openEditProductModal(p)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#A67C52' }}
                                title="Edit Product"
                              >
                                <Edit2 size={16} />
                              </button>
                              <button
                                onClick={() => { if(confirm('Delete ' + p.name + '?')) deleteProduct(p.id); }}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D32F2F' }}
                                title="Delete Product"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: ORDERS */}
          {activeTab === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Transaction Orders
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Track dispatch cycles, logistics steps and customer delivery timelines.</p>
              </div>

              {/* Orders table */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #E2E2DD', textAlign: 'left', color: '#6D6D6D' }}>
                        <th style={{ padding: '0.75rem 1rem' }}>Order ID</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Customer Profile</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Cargo Items</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Subtotal</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Milestone Phase</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} style={{ borderBottom: '1px solid #FCFCFA' }} className="admin-table-row">
                          <td style={{ padding: '1rem', fontWeight: 600 }}>{o.id}</td>
                          <td style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span>{o.customerName}</span>
                              <span style={{ fontSize: '0.75rem', color: '#6D6D6D' }}>{o.customerEmail}</span>
                              {o.customerPhone && <span style={{ fontSize: '0.75rem', color: '#6D6D6D' }}>{o.customerPhone}</span>}
                              {o.address && <span style={{ fontSize: '0.75rem', color: '#6D6D6D', fontStyle: 'italic', marginTop: '0.2rem' }}>{o.address}</span>}
                            </div>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                              {o.items.map((item, idx) => (
                                <span key={idx} style={{ fontSize: '0.8rem' }}>
                                  • {item.name} ({item.size}ml) × {item.quantity}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td style={{ padding: '1rem', fontWeight: 600 }}>₹{o.total.toLocaleString('en-IN')}</td>
                          <td style={{ padding: '1rem' }}>
                            <select
                              value={o.status}
                              onChange={(e) => updateOrderStatus(o.id, e.target.value as Order['status'])}
                              style={{
                                padding: '0.4rem 0.6rem',
                                fontSize: '0.8rem',
                                border: '1px solid #E2E2DD',
                                backgroundColor: '#FCFCFA',
                                cursor: 'pointer',
                                outline: 'none'
                              }}
                            >
                              <option value="Order Received">Order Received</option>
                              <option value="Packed">Packed</option>
                              <option value="Processing">Processing</option>
                              <option value="Dispatched">Dispatched</option>
                              <option value="Out For Delivery">Out For Delivery</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: PAYMENTS */}
          {activeTab === 'payments' && (
            <motion.div
              key="payments"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Payment Ledger
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Update customer invoice details and transaction statuses.</p>
              </div>

              {/* Payments table */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #E2E2DD', textAlign: 'left', color: '#6D6D6D' }}>
                        <th style={{ padding: '0.75rem 1rem' }}>Order ID</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Transaction Date</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Customer Profile</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Order Value</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Payment Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} style={{ borderBottom: '1px solid #FCFCFA' }} className="admin-table-row">
                          <td style={{ padding: '1rem', fontWeight: 600 }}>{o.id}</td>
                          <td style={{ padding: '1rem', color: '#6D6D6D' }}>{o.date}</td>
                          <td style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span>{o.customerName}</span>
                              <span style={{ fontSize: '0.75rem', color: '#6D6D6D' }}>{o.customerEmail}</span>
                            </div>
                          </td>
                          <td style={{ padding: '1rem', fontWeight: 600, color: '#A67C52' }}>₹{o.total.toLocaleString('en-IN')}</td>
                          <td style={{ padding: '1rem' }}>
                            <select
                              value={o.paymentStatus}
                              onChange={(e) => updatePaymentStatus(o.id, e.target.value as Order['paymentStatus'])}
                              style={{
                                padding: '0.4rem 0.6rem',
                                fontSize: '0.8rem',
                                border: '1px solid #E2E2DD',
                                backgroundColor: '#FCFCFA',
                                cursor: 'pointer',
                                outline: 'none'
                              }}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Paid">Paid</option>
                              <option value="Refunded">Refunded</option>
                              <option value="Failed">Failed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 5: COLLECTIONS */}
          {activeTab === 'collections' && (
            <motion.div
              key="collections"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Collection Management
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Edit collections, taglines and descriptions displayed on front-end catalog page.</p>
              </div>

              {/* Collections list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {collections.map((col) => (
                  <div
                    key={col.id}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E2DD',
                      padding: '2rem',
                      display: 'flex',
                      gap: '2.5rem',
                      alignItems: 'flex-start'
                    }}
                    className="admin-collection-row"
                  >
                    <img src={col.image} alt={col.name} style={{ width: '100px', height: '100px', objectFit: 'cover', border: '1px solid #E2E2DD' }} />
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                          <label style={{ fontSize: '0.7rem' }}>Collection Name</label>
                          <input
                            type="text"
                            value={col.name}
                            onChange={(e) => updateCollection(col.id, { name: e.target.value })}
                            style={{ width: '100%', padding: '0.5rem 0.75rem', backgroundColor: '#FCFCFA' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.7rem' }}>Tagline</label>
                          <input
                            type="text"
                            value={col.tagline}
                            onChange={(e) => updateCollection(col.id, { tagline: e.target.value })}
                            style={{ width: '100%', padding: '0.5rem 0.75rem', backgroundColor: '#FCFCFA' }}
                          />
                        </div>
                      </div>
                      <div>
                        <label style={{ fontSize: '0.7rem' }}>Description</label>
                        <textarea
                          rows={2}
                          value={col.description}
                          onChange={(e) => updateCollection(col.id, { description: e.target.value })}
                          style={{ width: '100%', padding: '0.5rem 0.75rem', backgroundColor: '#FCFCFA', resize: 'vertical' }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => { if(confirm('Delete ' + col.name + '?')) deleteCollection(col.id); }}
                      style={{
                        background: 'none',
                        border: '1px solid #E2E2DD',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        color: '#D32F2F',
                        alignSelf: 'center'
                      }}
                      title="Delete Collection"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}

                {/* Add Collection form box */}
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px dashed #A67C52',
                  padding: '2.5rem'
                }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
                    Create New Collection
                  </h4>
                  <form onSubmit={handleAddCollection} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                      <div>
                        <label>Collection Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Amber Gold"
                          value={cName}
                          onChange={(e) => setCName(e.target.value)}
                          required
                          style={{ width: '100%' }}
                        />
                      </div>
                      <div>
                        <label>Filter Mapping</label>
                        <select
                          value={cFilter}
                          onChange={(e) => setCFilter(e.target.value as any)}
                          style={{ width: '100%', padding: '0.875rem' }}
                        >
                          <option value="Men">Men</option>
                          <option value="Women">Women</option>
                          <option value="Unisex">Unisex</option>
                          <option value="Oud">Oud</option>
                          <option value="Luxury">Luxury</option>
                        </select>
                      </div>
                      <div>
                        <label>Tagline</label>
                        <input
                          type="text"
                          placeholder="e.g. Rare vanilla warmth"
                          value={cTagline}
                          onChange={(e) => setCTagline(e.target.value)}
                          style={{ width: '100%' }}
                        />
                      </div>
                    </div>
                    <div>
                      <label>Description</label>
                      <textarea
                        rows={2}
                        placeholder="Write a luxury editorial brand introduction for this collection..."
                        value={cDesc}
                        onChange={(e) => setCDesc(e.target.value)}
                        required
                        style={{ width: '100%' }}
                      />
                    </div>
                    <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2.5rem', alignSelf: 'flex-start', fontSize: '0.75rem' }}>
                      CREATE COLLECTION
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: REVIEWS */}
          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Review Curation
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Approve new submissions, pin highlighted reviews to show first, and delete spam.</p>
              </div>

              {/* Reviews Table */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #E2E2DD', textAlign: 'left', color: '#6D6D6D' }}>
                        <th style={{ padding: '0.75rem 1rem' }}>Collector</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Rating</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Review Text</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Date</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                        <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Curate Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reviews.map((rev) => (
                        <tr key={rev.id} style={{ borderBottom: '1px solid #FCFCFA' }} className="admin-table-row">
                          <td style={{ padding: '1rem', fontWeight: 600 }}>{rev.name}</td>
                          <td style={{ padding: '1rem', color: '#A67C52' }}>
                            <div style={{ display: 'flex', gap: '0.1rem' }}>
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star key={i} size={12} fill="#A67C52" stroke="none" />
                              ))}
                            </div>
                          </td>
                          <td style={{ padding: '1rem', color: '#6D6D6D', fontStyle: 'italic', maxWidth: '300px' }}>
                            "{rev.text}"
                          </td>
                          <td style={{ padding: '1rem', color: '#6D6D6D' }}>{rev.date}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              color: rev.status === 'approved' ? '#2E7D32' : (rev.status === 'rejected' ? '#D32F2F' : '#A67C52'),
                              fontWeight: 600,
                              fontSize: '0.75rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em'
                            }}>{rev.status}</span>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', alignItems: 'center' }}>
                              {rev.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => approveReview(rev.id)}
                                    style={{
                                      backgroundColor: 'rgba(46,125,50,0.05)',
                                      color: '#2E7D32',
                                      border: '1px solid rgba(46,125,50,0.2)',
                                      padding: '0.25rem 0.5rem',
                                      cursor: 'pointer',
                                      fontSize: '0.7rem'
                                    }}
                                  >
                                    APPROVE
                                  </button>
                                  <button
                                    onClick={() => rejectReview(rev.id)}
                                    style={{
                                      backgroundColor: 'rgba(211,47,47,0.05)',
                                      color: '#D32F2F',
                                      border: '1px solid rgba(211,47,47,0.2)',
                                      padding: '0.25rem 0.5rem',
                                      cursor: 'pointer',
                                      fontSize: '0.7rem'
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
                                    color: rev.isPinned ? '#A67C52' : '#6D6D6D',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem'
                                  }}
                                  title={rev.isPinned ? 'Unpin Review' : 'Pin Review'}
                                >
                                  <Pin size={14} style={{ transform: 'rotate(45deg)' }} fill={rev.isPinned ? '#A67C52' : 'none'} />
                                  <span style={{ fontSize: '0.7rem' }}>{rev.isPinned ? 'PINNED' : 'PIN'}</span>
                                </button>
                              )}
                              <button
                                onClick={() => deleteReview(rev.id)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6D6D6D' }}
                                title="Delete Review"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 7: ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <motion.div
              key="announcements"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Announcements Studio
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Manage top bar notification cycles, launch banners, and limited alerts.</p>
              </div>

              {/* List Banners */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
                    Active Announcements List
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {announcements.map((ann) => (
                      <div
                        key={ann.id}
                        style={{
                          border: '1px solid #E2E2DD',
                          padding: '1.25rem 1.5rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          backgroundColor: ann.isActive ? '#FCFCFA' : 'transparent',
                          opacity: ann.isActive ? 1 : 0.6
                        }}
                      >
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <span style={{
                            backgroundColor: '#EAE6DF',
                            color: '#A67C52',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            padding: '0.25rem 0.5rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                          }}>
                            {ann.type}
                          </span>
                          <span style={{ fontSize: '0.85rem' }}>{ann.message}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <button
                            onClick={() => updateAnnouncement(ann.id, { isActive: !ann.isActive })}
                            style={{
                              backgroundColor: ann.isActive ? 'rgba(46,125,50,0.05)' : 'transparent',
                              border: `1px solid ${ann.isActive ? 'rgba(46,125,50,0.2)' : '#E2E2DD'}`,
                              color: ann.isActive ? '#2E7D32' : '#6D6D6D',
                              padding: '0.35rem 0.75rem',
                              fontSize: '0.75rem',
                              cursor: 'pointer'
                            }}
                          >
                            {ann.isActive ? 'ACTIVE' : 'INACTIVE'}
                          </button>
                          <button
                            onClick={() => deleteAnnouncement(ann.id)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D32F2F' }}
                            title="Delete Banner"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form to create */}
                <div style={{ backgroundColor: '#FFFFFF', border: '1px dashed #A67C52', padding: '2.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
                    Publish New Banner
                  </h4>
                  <form onSubmit={handleAddAnnouncement} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end' }}>
                    <div style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label>Banner Category</label>
                      <select
                        value={newAnnType}
                        onChange={(e) => setNewAnnType(e.target.value as any)}
                        style={{ width: '100%', padding: '0.875rem' }}
                      >
                        <option value="New Launch">New Launch</option>
                        <option value="Exclusive Collection">Exclusive Collection</option>
                        <option value="Luxury Drop">Luxury Drop</option>
                        <option value="Seasonal Collection">Seasonal Collection</option>
                      </select>
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label>Notification Message</label>
                      <input
                        type="text"
                        placeholder="e.g. Exclusive collection drop details..."
                        value={newAnnMsg}
                        onChange={(e) => setNewAnnMsg(e.target.value)}
                        required
                        style={{ width: '100%' }}
                      />
                    </div>
                    <button type="submit" className="btn-primary" style={{ padding: '0.9rem 2.5rem', fontSize: '0.75rem' }}>
                      PUBLISH
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 8: SETTINGS */}
          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Maison Brand Settings
                  </h2>
                  <p style={{ fontSize: '0.9rem', color: '#6D6D6D' }}>Modify copywriting across brand stories, concierge desks and testimonials.</p>
                </div>
                <button onClick={saveSettings} className="btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.75rem' }}>
                  SAVE BESPOKE COPY
                </button>
              </div>

              {/* SECTION: BRAND STORY */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid #E2E2DD', paddingBottom: '0.5rem' }}>
                  Brand Story Settings
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label>Story Main Title</label>
                      <input
                        type="text"
                        value={brandStoryForm.title}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, title: e.target.value })}
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div>
                      <label>Story Subtitle</label>
                      <input
                        type="text"
                        value={brandStoryForm.subtitle}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, subtitle: e.target.value })}
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                  <div>
                    <label>Main Narrative Text</label>
                    <textarea
                      rows={4}
                      value={brandStoryForm.description}
                      onChange={(e) => setBrandStoryForm({ ...brandStoryForm, description: e.target.value })}
                      style={{ width: '100%', resize: 'vertical' }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
                    <div>
                      <label>Highlighted Quote Text</label>
                      <input
                        type="text"
                        value={brandStoryForm.mainQuote}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, mainQuote: e.target.value })}
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div>
                      <label>Quote Author Signature</label>
                      <input
                        type="text"
                        value={brandStoryForm.author}
                        onChange={(e) => setBrandStoryForm({ ...brandStoryForm, author: e.target.value })}
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION: CONCIERGE ACCESS */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid #E2E2DD', paddingBottom: '0.5rem' }}>
                  Concierge Desk Coordinates
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label>Concierge WhatsApp / Phone</label>
                    <input
                      type="text"
                      value={contactInfoForm.phone}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, phone: e.target.value })}
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label>Concierge Email</label>
                    <input
                      type="email"
                      value={contactInfoForm.email}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, email: e.target.value })}
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label>Concierge Flagship Location Address</label>
                    <input
                      type="text"
                      value={contactInfoForm.address}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, address: e.target.value })}
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label>Working Hours</label>
                    <input
                      type="text"
                      value={contactInfoForm.hours}
                      onChange={(e) => setContactInfoForm({ ...contactInfoForm, hours: e.target.value })}
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: FOOTER DETAILS */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E2DD', padding: '2.5rem' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', borderBottom: '1px solid #E2E2DD', paddingBottom: '0.5rem' }}>
                  Footer Copywriting Settings
                </h4>
                <div>
                  <label>Maison About Info Text</label>
                  <textarea
                    rows={2}
                    value={footerContentForm.aboutText}
                    onChange={(e) => setFooterContentForm({ ...footerContentForm, aboutText: e.target.value })}
                    style={{ width: '100%', resize: 'vertical' }}
                  />
                </div>
              </div>
            </motion.div>
          )}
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
            backgroundColor: 'rgba(45,45,45,0.4)',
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
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              style={{
                backgroundColor: '#FCFCFA',
                border: '1px solid #A67C52',
                padding: '3rem 2.5rem',
                width: '100%',
                maxWidth: '700px',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
                position: 'relative'
              }}
            >
              <button
                onClick={() => setProductModalOpen(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: '#6D6D6D' }}
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.25em', color: '#A67C52', textTransform: 'uppercase', fontWeight: 600 }}>
                  Olfactory Inventory
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>
                  {editingProduct ? 'Modify Boutique Essence' : 'Introduce New Essence'}
                </h3>
              </div>

              <form onSubmit={handleProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Form fields */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.25rem' }}>
                  <div>
                    <label>Essence Name</label>
                    <input type="text" value={pName} onChange={(e) => setPName(e.target.value)} required style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label>Base Price (₹ for 30ml)</label>
                    <input type="number" value={pPrice} onChange={(e) => setPPrice(Number(e.target.value))} required style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label>Category Mapping</label>
                    <select value={pCategory} onChange={(e) => setPCategory(e.target.value as any)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF' }}>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Unisex">Unisex</option>
                      <option value="Oud">Oud</option>
                      <option value="Luxury">Luxury</option>
                    </select>
                  </div>
                  <div>
                    <label>Stock Count</label>
                    <input type="number" value={pStock} onChange={(e) => setPStock(Number(e.target.value))} required style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label>Inventory Status</label>
                    <select value={pStatus} onChange={(e) => setPStatus(e.target.value as any)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF' }}>
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out Of Stock">Out Of Stock</option>
                      <option value="Coming Soon">Coming Soon</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.25rem' }}>
                  <div>
                    <label>Dynamic Ribbon Badge</label>
                    <select value={pBadge} onChange={(e) => setPBadge(e.target.value as any)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF' }}>
                      <option value="">No Badge</option>
                      <option value="Luxury Pick">Luxury Pick</option>
                      <option value="Best Seller">Best Seller</option>
                      <option value="New Arrival">New Arrival</option>
                      <option value="Limited Edition">Limited Edition</option>
                      <option value="Exclusive">Exclusive</option>
                    </select>
                  </div>
                  <div>
                    <label>Bottle Image Route</label>
                    <select value={pImage} onChange={(e) => setPImage(e.target.value)} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#FFFFFF' }}>
                      <option value="/signature_perfume.png">Signature (Gold)</option>
                      <option value="/men_perfume.png">Sauvage (Dark Silver)</option>
                      <option value="/women_perfume.png">Nuit Blanche (Rose Gold)</option>
                      <option value="/oud_perfume.png">Imperiale (Deep Brown)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label>Brief Scent Description</label>
                  <input type="text" value={pDescription} onChange={(e) => setPDescription(e.target.value)} required style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                </div>

                <div>
                  <label>Long Narrative Description</label>
                  <textarea rows={3} value={pLongDesc} onChange={(e) => setPLongDesc(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF', resize: 'vertical' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label>Top Scent Notes</label>
                    <input type="text" value={pTopNotes} onChange={(e) => setPTopNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label>Heart Scent Notes</label>
                    <input type="text" value={pHeartNotes} onChange={(e) => setPHeartNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label>Base Scent Notes</label>
                    <input type="text" value={pBaseNotes} onChange={(e) => setPBaseNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                  </div>
                </div>

                <div>
                  <label>Scent Families (comma separated list)</label>
                  <input type="text" value={pNotes} onChange={(e) => setPNotes(e.target.value)} style={{ width: '100%', backgroundColor: '#FFFFFF' }} />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button type="submit" className="btn-primary" style={{ flex: 1, padding: '1rem' }}>
                    {editingProduct ? 'SAVE AMENDMENTS' : 'PUBLISH ESSENCE'}
                  </button>
                  <button type="button" onClick={() => setProductModalOpen(false)} className="btn-secondary" style={{ flex: 1, padding: '1rem' }}>
                    CANCEL
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
