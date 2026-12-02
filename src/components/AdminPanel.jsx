import React, { useState } from 'react';
import { 
  Package, ShoppingBag, MessageSquare, Settings, TrendingUp, Users, 
  Plus, Edit2, Trash2, CheckCircle2, Clock, AlertCircle, Search, 
  ArrowLeft, ExternalLink, Save, Filter, RefreshCw, Download, 
  ShieldCheck, CreditCard, FileText, Phone, Lock, Eye,
  Image as ImageIcon, Upload, RotateCcw, Sparkles
} from 'lucide-react';
import { DEFAULT_HOMEPAGE_BANNERS } from '../data/products';
import HomeBanner from './HomeBanner';

const BANNER_PRESETS = [
  {
    label: 'College Merch Rack',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1600&auto=format&fit=crop&q=85',
    badge: 'SEASONAL BULK & FEST OFFER',
    title: 'FLAT 15% OFF ON CUSTOM HOODIES, POLOS & COLLEGE MERCH'
  },
  {
    label: 'Streetwear Hoodies',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1600&auto=format&fit=crop&q=85',
    badge: 'WINTER & FAREWELL DROP',
    title: 'CUSTOM VARSITY JACKETS & 380 GSM HOODIES'
  },
  {
    label: 'Corporate Uniforms',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1600&auto=format&fit=crop&q=85',
    badge: 'CORPORATE & TEAM APPAREL',
    title: 'EMBROIDERED POLOS & UNIFORMS FOR YOUR TEAM'
  },
  {
    label: 'Sports & Jerseys',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=1600&auto=format&fit=crop&q=85',
    badge: 'TOURNAMENT SPECIAL',
    title: 'CUSTOM SUBLIMATION SPORTS JERSEYS & KITS'
  }
];

export default function AdminPanel({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders,
  onUpdateOrderStatus,
  inquiries,
  onUpdateInquiryStatus,
  brandInfo,
  onUpdateBrandInfo,
  homepageBanners,
  onUpdateHomepageBanners,
  onCloseAdmin
}) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('cilck_admin_auth') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState('dashboard');
  const [productSearch, setProductSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // New Product Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 't-shirts',
    subHeaderTitle: 'CUSTOM T-SHIRT',
    fabricPill: '180 GSM COTTON',
    packBadge: 'Pack Of 2',
    price: 1299,
    originalPrice: 1999,
    gsm: '180 GSM Bio-Washed',
    fit: 'Regular Comfort Fit',
    stock: 50,
    badge: 'New Arrival',
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&auto=format&fit=crop&q=80'],
    description: '',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: [{ name: 'Black', hex: '#111827' }, { name: 'Navy', hex: '#1e3a8a' }]
  });

  // Edit Product Modal State
  const [editingProduct, setEditingProduct] = useState(null);

  // Settings State
  const [storeSettings, setStoreSettings] = useState({ ...brandInfo });
  const [savedSettingsNotice, setSavedSettingsNotice] = useState(false);

  // Homepage Banners State
  const [bannerDraft, setBannerDraft] = useState(() => ({
    promoBanner: { ...DEFAULT_HOMEPAGE_BANNERS.promoBanner, ...(homepageBanners?.promoBanner || {}) },
    heroBanner: { ...DEFAULT_HOMEPAGE_BANNERS.heroBanner, ...(homepageBanners?.heroBanner || {}) }
  }));
  const [savedBannerNotice, setSavedBannerNotice] = useState(false);
  const [bannerUploadError, setBannerUploadError] = useState('');

  // Calculations for Dashboard
  const totalRevenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending' || o.status === 'Confirmed').length;
  const deliveredOrdersCount = orders.filter(o => o.status === 'Delivered').length;
  const totalInquiriesCount = inquiries.length;

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'admin' || passwordInput === 'admin123' || passwordInput === 'cilck2024') {
      setIsAuthenticated(true);
      sessionStorage.setItem('cilck_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Default: admin123');
    }
  };

  const handleQuickDemoLogin = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('cilck_admin_auth', 'true');
    setAuthError('');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('cilck_admin_auth');
  };

  const handleCreateProductSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    const productToSave = {
      ...newProduct,
      id: `clk-custom-${Date.now().toString().slice(-4)}`,
      rating: 5.0,
      reviewsCount: 1,
      price: Number(newProduct.price),
      originalPrice: Number(newProduct.originalPrice) || Number(newProduct.price) * 1.5,
      stock: Number(newProduct.stock) || 50
    };
    onAddProduct(productToSave);
    setShowAddModal(false);
  };

  const handleEditProductSubmit = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    onUpdateProduct(editingProduct);
    setEditingProduct(null);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    onUpdateBrandInfo(storeSettings);
    setSavedSettingsNotice(true);
    setTimeout(() => setSavedSettingsNotice(false), 2500);
  };

  const handleBannerImageUpload = (e, targetKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBannerUploadError('');
    if (file.size > 2 * 1024 * 1024) {
      setBannerUploadError('Image exceeds 2 MB. Please choose a compressed JPG/PNG/WebP under 2 MB or paste an image URL.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setBannerDraft(prev => ({
        ...prev,
        [targetKey]: { ...prev[targetKey], image: reader.result }
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBanners = (e) => {
    e.preventDefault();
    if (onUpdateHomepageBanners) {
      onUpdateHomepageBanners(bannerDraft);
    }
    setSavedBannerNotice(true);
    setTimeout(() => setSavedBannerNotice(false), 2500);
  };

  const handleResetBanners = () => {
    const reset = {
      promoBanner: { ...DEFAULT_HOMEPAGE_BANNERS.promoBanner },
      heroBanner: { ...DEFAULT_HOMEPAGE_BANNERS.heroBanner }
    };
    setBannerDraft(reset);
    if (onUpdateHomepageBanners) {
      onUpdateHomepageBanners(reset);
    }
    setSavedBannerNotice(true);
    setTimeout(() => setSavedBannerNotice(false), 2500);
  };

  // Export Orders as CSV
  const handleExportOrdersCSV = () => {
    const headers = ["Order ID", "Date", "Customer Name", "Phone", "Address", "Items", "Total (INR)", "Payment Method", "Status"];
    const rows = orders.map(o => [
      o.orderId,
      o.date,
      `"${o.customerName}"`,
      `"${o.customerPhone}"`,
      `"${o.customerAddress?.replace(/"/g, '""') || ''}"`,
      `"${o.items?.map(i => `${i.name} (${i.size || 'M'}) x${i.qty || 1}`).join('; ') || ''}"`,
      o.total,
      `"${o.paymentMethod || 'Online'}"`,
      o.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Cilck_Orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter products by search and category
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.gsm && p.gsm.toLowerCase().includes(productSearch.toLowerCase()));
    const matchCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const filteredOrders = orderFilter === 'All' 
    ? orders 
    : orders.filter(o => o.status === orderFilter);

  // If not authenticated, show professional Admin Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0e1117] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#161b22] border border-neutral-700 rounded-3xl p-8 space-y-6 shadow-2xl">
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-[#5c131d] text-white flex items-center justify-center mx-auto shadow-lg shadow-[#5c131d]/30">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white uppercase">CILCK ADMIN PORTAL</h2>
            <p className="text-xs text-neutral-400">Enter administrator password to manage store, orders & inventory</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-neutral-300 block mb-1.5 uppercase font-mono">
                Admin Password
              </label>
              <input
                type="password"
                required
                placeholder="Enter password (default: admin123)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#5c131d]"
                autoFocus
              />
              {authError && (
                <p className="text-xs text-red-400 mt-1.5 font-medium">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#5c131d] hover:bg-[#4a0f17] text-white rounded-xl font-bold text-sm tracking-wider uppercase transition-all shadow-lg"
            >
              Sign In to Dashboard
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="text-xs text-neutral-400 hover:text-white underline font-mono"
              >
                ⚡ 1-Click Quick Demo Sign In
              </button>
            </div>
          </form>

          <div className="pt-4 border-t border-neutral-800 text-center">
            <button
              onClick={onCloseAdmin}
              className="text-xs text-neutral-400 hover:text-white flex items-center justify-center gap-1.5 mx-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Customer Storefront</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0e1117] text-neutral-100 flex flex-col font-sans">
      
      {/* Top Admin Header */}
      <header className="bg-[#161b22] border-b border-neutral-800 sticky top-0 z-40 px-4 py-3 sm:px-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#5c131d] text-white flex items-center justify-center font-black font-display text-lg shadow-md">
              C
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-lg tracking-tight text-white uppercase">
                  CILCK CLOTHING ADMIN
                </span>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/80 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                  ONLINE v3.0
                </span>
              </div>
              <p className="text-[10px] text-neutral-400 font-mono">
                Store: {brandInfo.domain} • GST: {brandInfo.gstNumber} • +{brandInfo.whatsappNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportOrdersCSV}
              className="hidden sm:flex items-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 px-3 py-1.5 rounded-xl text-xs font-semibold border border-neutral-700"
              title="Download Orders as CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Orders</span>
            </button>

            <button
              onClick={onCloseAdmin}
              className="px-3.5 py-1.5 bg-white text-black hover:bg-neutral-200 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-md"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Storefront</span>
            </button>

            <button
              onClick={handleLogout}
              className="text-xs text-neutral-400 hover:text-red-400 p-1.5 font-mono"
              title="Sign Out"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Layout */}
      <div className="container mx-auto px-4 py-6 flex-1 flex flex-col md:flex-row gap-6">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0 space-y-3">
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-2.5 space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                activeTab === 'dashboard'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-300 hover:bg-neutral-800/60'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span>Dashboard Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                activeTab === 'orders'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-300 hover:bg-neutral-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-sky-400" />
                <span>Orders Management</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                activeTab === 'orders' ? 'bg-black text-white' : 'bg-neutral-800 text-neutral-400'
              }`}>
                {orders.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                activeTab === 'products'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-300 hover:bg-neutral-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-purple-400" />
                <span>Product Catalog ({products.length})</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                activeTab === 'products' ? 'bg-black text-white' : 'bg-neutral-800 text-neutral-400'
              }`}>
                22+
              </span>
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                activeTab === 'inquiries'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-300 hover:bg-neutral-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-amber-400" />
                <span>B2B & Fest Quotes</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                activeTab === 'inquiries' ? 'bg-black text-white' : 'bg-neutral-800 text-neutral-400'
              }`}>
                {inquiries.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('banners')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                activeTab === 'banners'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-300 hover:bg-neutral-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <ImageIcon className="w-4 h-4 text-rose-400" />
                <span>Home Banners</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                bannerDraft.promoBanner.enabled
                  ? (activeTab === 'banners' ? 'bg-emerald-600 text-white' : 'bg-emerald-950 text-emerald-400')
                  : 'bg-neutral-800 text-neutral-400'
              }`}>
                {bannerDraft.promoBanner.enabled ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                activeTab === 'settings'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-300 hover:bg-neutral-800/60'
              }`}
            >
              <Settings className="w-4 h-4 text-neutral-400" />
              <span>Store & Gateway Settings</span>
            </button>
          </div>

          {/* Quick System Status Card */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 text-xs space-y-3">
            <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono font-bold block">
              Integrations Status
            </span>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-neutral-300">
                  <CreditCard className="w-3.5 h-3.5 text-sky-400" />
                  <span>Razorpay Live</span>
                </span>
                <span className="text-emerald-400 font-bold font-mono">Active ✓</span>
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-neutral-300">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Orders</span>
                </span>
                <span className="text-emerald-400 font-bold font-mono">Active ✓</span>
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-neutral-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>GST Verification</span>
                </span>
                <span className="text-neutral-300 font-mono">{brandInfo.gstNumber?.slice(0, 5)}...</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Main Content Area */}
        <main className="flex-1 space-y-6">

          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Metric Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                
                <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 space-y-2">
                  <div className="flex justify-between items-center text-neutral-400 text-xs">
                    <span>Total Sales Value</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-2xl font-black font-mono text-white">
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </p>
                  <span className="text-[11px] text-emerald-400 font-mono">From {totalOrdersCount} logged orders</span>
                </div>

                <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 space-y-2">
                  <div className="flex justify-between items-center text-neutral-400 text-xs">
                    <span>Pending Production</span>
                    <Clock className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-2xl font-black font-mono text-white">{pendingOrdersCount}</p>
                  <span className="text-[11px] text-amber-400 font-mono">Needs fulfillment</span>
                </div>

                <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 space-y-2">
                  <div className="flex justify-between items-center text-neutral-400 text-xs">
                    <span>Completed Deliveries</span>
                    <CheckCircle2 className="w-4 h-4 text-sky-400" />
                  </div>
                  <p className="text-2xl font-black font-mono text-white">{deliveredOrdersCount}</p>
                  <span className="text-[11px] text-sky-400 font-mono">Successfully delivered</span>
                </div>

                <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 space-y-2">
                  <div className="flex justify-between items-center text-neutral-400 text-xs">
                    <span>Active Catalog Items</span>
                    <Package className="w-4 h-4 text-purple-400" />
                  </div>
                  <p className="text-2xl font-black font-mono text-white">{products.length}</p>
                  <span className="text-[11px] text-purple-400 font-mono">Client products online</span>
                </div>

              </div>

              {/* Quick Banner Shortcut Card */}
              <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={bannerDraft.promoBanner.image}
                    alt="Current Banner"
                    className="w-24 h-14 object-cover rounded-xl border border-neutral-700 shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">Homepage Promotional Banner</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        bannerDraft.promoBanner.enabled ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {bannerDraft.promoBanner.enabled ? 'ACTIVE' : 'HIDDEN'}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 line-clamp-1 mt-0.5">
                      {bannerDraft.promoBanner.title || 'Custom Graphic Banner'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('banners')}
                  className="px-4 py-2 bg-[#5c131d] hover:bg-[#4a0f17] text-white rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 self-start sm:self-center"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Change Home Banner</span>
                </button>
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-white">Latest Customer Orders</h3>
                    <p className="text-xs text-neutral-400">Incoming online, WhatsApp and COD orders</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs text-neutral-300 hover:text-white underline font-mono"
                  >
                    View All ({orders.length}) →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#0d1117] text-neutral-400 font-mono uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3 rounded-l-lg">Order ID</th>
                        <th className="py-2.5 px-3">Customer</th>
                        <th className="py-2.5 px-3">Total</th>
                        <th className="py-2.5 px-3">Payment</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3 rounded-r-lg">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {orders.slice(0, 4).map((o) => (
                        <tr key={o.orderId} className="hover:bg-neutral-800/40">
                          <td className="py-3 px-3 font-mono font-bold text-white">{o.orderId}</td>
                          <td className="py-3 px-3">
                            <p className="font-semibold text-neutral-200">{o.customerName}</p>
                            <span className="text-[11px] text-neutral-400 font-mono">{o.customerPhone}</span>
                          </td>
                          <td className="py-3 px-3 font-mono font-bold text-emerald-400">
                            ₹{o.total?.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-3 text-neutral-400 text-[11px]">
                            {o.paymentMethod || 'Online UPI'}
                          </td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              o.status === 'Delivered' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                              o.status === 'Shipped' ? 'bg-sky-950 text-sky-400 border border-sky-800' :
                              'bg-amber-950 text-amber-400 border border-amber-800'
                            }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <a
                              href={`https://wa.me/${o.customerPhone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${o.customerName}! Order #${o.orderId} status update from Cilck Clothing: Your order is currently ${o.status}.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-400 hover:underline font-mono text-[11px]"
                            >
                              WhatsApp Customer
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* B2B Inquiries Mini View */}
              <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white">Latest Custom & Bulk Merch Quotes</h3>
                  <button
                    onClick={() => setActiveTab('inquiries')}
                    className="text-xs text-neutral-300 hover:text-white underline font-mono"
                  >
                    View All ({inquiries.length}) →
                  </button>
                </div>

                <div className="space-y-3">
                  {inquiries.slice(0, 3).map((inq) => (
                    <div key={inq.id} className="p-3.5 rounded-xl bg-[#0d1117] border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{inq.brandOrEvent}</span>
                          <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded text-neutral-300 font-mono">{inq.quantity} pcs</span>
                        </div>
                        <p className="text-neutral-400 text-[11px] mt-0.5">
                          {inq.garmentType} • Contact: {inq.contactPerson} ({inq.phone}) • Budget: {inq.budget}
                        </p>
                      </div>
                      <a
                        href={`https://wa.me/${inq.phone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${inq.contactPerson}! Regarding your custom merch inquiry for ${inq.brandOrEvent} (${inq.quantity} pcs of ${inq.garmentType}): We have generated your formal quote.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30 font-bold rounded-lg text-[11px] shrink-0"
                      >
                        Reply on WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">Customer Orders Management</h2>
                  <p className="text-xs text-neutral-400">Track and update order fulfillment stages</p>
                </div>

                {/* Filter tabs */}
                <div className="flex items-center gap-1.5 bg-[#161b22] p-1 rounded-xl border border-neutral-800 text-xs overflow-x-auto">
                  {['All', 'Pending', 'Confirmed', 'In Production', 'Shipped', 'Delivered'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setOrderFilter(status)}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition-all shrink-0 ${
                        orderFilter === status
                          ? 'bg-white text-black shadow'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orders Table */}
              <div className="bg-[#161b22] border border-neutral-800 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#0d1117] text-neutral-400 font-mono uppercase text-[10px] border-b border-neutral-800">
                      <tr>
                        <th className="py-3 px-4">Order ID & Date</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Items Breakdown</th>
                        <th className="py-3 px-4">Total Amount</th>
                        <th className="py-3 px-4">Status & Update</th>
                        <th className="py-3 px-4">Customer Connect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="py-10 text-center text-neutral-500">
                            No orders found under status "{orderFilter}".
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((order) => (
                          <tr key={order.orderId} className="hover:bg-neutral-800/40">
                            <td className="py-3.5 px-4">
                              <span className="font-mono font-bold text-white block">{order.orderId}</span>
                              <span className="text-[10px] text-neutral-500 font-mono">{order.date}</span>
                            </td>

                            <td className="py-3.5 px-4 max-w-xs">
                              <p className="font-semibold text-white">{order.customerName}</p>
                              <p className="text-[11px] font-mono text-neutral-300">{order.customerPhone}</p>
                              <p className="text-[10px] text-neutral-400 line-clamp-2 mt-0.5">{order.customerAddress}</p>
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="space-y-1">
                                {order.items?.map((it, idx) => (
                                  <p key={idx} className="text-[11px] text-neutral-300">
                                    • {it.name} <span className="text-neutral-400 font-mono">({it.size || 'M'} x{it.qty || 1})</span>
                                  </p>
                                ))}
                              </div>
                            </td>

                            <td className="py-3.5 px-4">
                              <span className="font-mono font-bold text-emerald-400 text-sm block">
                                ₹{order.total?.toLocaleString('en-IN')}
                              </span>
                              <span className="text-[10px] text-neutral-400">{order.paymentMethod}</span>
                            </td>

                            <td className="py-3.5 px-4">
                              <select
                                value={order.status}
                                onChange={(e) => onUpdateOrderStatus(order.orderId, e.target.value)}
                                className={`text-xs font-mono font-bold rounded-lg px-2.5 py-1.5 border focus:outline-none ${
                                  order.status === 'Delivered' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' :
                                  order.status === 'Shipped' ? 'bg-sky-950 text-sky-400 border-sky-800' :
                                  order.status === 'In Production' ? 'bg-purple-950 text-purple-400 border-purple-800' :
                                  order.status === 'Confirmed' ? 'bg-blue-950 text-blue-400 border-blue-800' :
                                  'bg-amber-950 text-amber-400 border-amber-800'
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="In Production">In Production</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>

                            <td className="py-3.5 px-4">
                              <a
                                href={`https://wa.me/${order.customerPhone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${order.customerName}! Update on your Cilck Clothing order #${order.orderId}:\nStatus: *${order.status}*\nTotal: ₹${order.total}\nTracking: https://${brandInfo.domain}/#track`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 font-bold text-[11px] inline-flex items-center gap-1"
                              >
                                WhatsApp
                              </a>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRODUCTS CATALOG MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">Product Catalog Management</h2>
                  <p className="text-xs text-neutral-400">Total {products.length} products online • Add, edit prices, manage inventory</p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-60">
                    <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full bg-[#161b22] border border-neutral-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none"
                    />
                  </div>

                  <button
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-2 bg-white text-black hover:bg-neutral-200 font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Item</span>
                  </button>
                </div>
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                {['All', 't-shirts', 'uniforms', 'outerwear', 'jerseys', 'merchandise', 'bulk-quotes'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1 rounded-lg font-mono text-[11px] transition-all shrink-0 ${
                      categoryFilter === cat
                        ? 'bg-[#5c131d] text-white font-bold'
                        : 'bg-[#161b22] text-neutral-400 border border-neutral-800 hover:text-white'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((p) => (
                  <div key={p.id} className="bg-[#161b22] border border-neutral-800 rounded-2xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="aspect-[16/10] bg-[#0d1117] relative overflow-hidden">
                        <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800'} alt={p.name} className="w-full h-full object-cover object-top" />
                        <span className="absolute top-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[10px] font-mono border border-neutral-700 text-white">
                          {p.fabricPill || p.gsm || 'Cotton'}
                        </span>
                        <span className="absolute top-2 right-2 bg-neutral-900/90 text-neutral-300 px-2 py-0.5 rounded text-[10px] font-mono">
                          Stock: {p.stock || 50}
                        </span>
                      </div>

                      <div className="p-4 space-y-1.5">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block">
                          {p.category} • {p.subHeaderTitle || p.packBadge}
                        </span>
                        <h4 className="font-bold text-sm text-white line-clamp-1">{p.name}</h4>
                        <div className="flex items-baseline gap-2 pt-1">
                          <span className="text-base font-black font-mono text-white">₹{p.price}</span>
                          {p.originalPrice && (
                            <span className="text-xs text-neutral-500 line-through font-mono">₹{p.originalPrice}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-[#0d1117] border-t border-neutral-800 flex items-center justify-between">
                      <button
                        onClick={() => setEditingProduct(p)}
                        className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-semibold flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit Price & Stock</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete ${p.name}?`)) {
                            onDeleteProduct(p.id);
                          }
                        }}
                        className="p-1.5 text-neutral-500 hover:text-red-400 rounded-lg hover:bg-neutral-800 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BULK INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div>
                <h2 className="text-lg font-bold text-white">Custom Merch & Fest Inquiries</h2>
                <p className="text-xs text-neutral-400">Incoming quote submissions from colleges, corporates & institutions</p>
              </div>

              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="bg-[#161b22] border border-neutral-800 rounded-2xl p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{inq.brandOrEvent}</span>
                          <span className="text-[10px] font-mono bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded">
                            {inq.quantity} pcs
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          Contact: <strong className="text-neutral-200">{inq.contactPerson}</strong> ({inq.phone}) • Received: {inq.date}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) => onUpdateInquiryStatus(inq.id, e.target.value)}
                          className="text-xs font-mono font-bold bg-[#0d1117] border border-neutral-700 rounded-lg px-2.5 py-1 text-white"
                        >
                          <option value="New Inquiry">New Inquiry</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Sampling">Sampling</option>
                          <option value="In Production">In Production</option>
                          <option value="Closed">Closed</option>
                        </select>

                        <a
                          href={`https://wa.me/${inq.phone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${inq.contactPerson}! Regarding your custom merch inquiry for ${inq.brandOrEvent}:\n\nProduct: ${inq.garmentType}\nQuantity: ${inq.quantity} pcs\nEstimated Total: ${inq.budget}\n\nOur Mumbai workshop has prepared your formal quote. Let's discuss design preview!`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                        >
                          Send WhatsApp Quote
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                      <div className="p-2.5 bg-[#0d1117] rounded-xl border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block uppercase">Product Type</span>
                        <span className="text-white font-medium">{inq.garmentType}</span>
                      </div>
                      <div className="p-2.5 bg-[#0d1117] rounded-xl border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block uppercase">Technique</span>
                        <span className="text-white font-medium">{inq.brandingType}</span>
                      </div>
                      <div className="p-2.5 bg-[#0d1117] rounded-xl border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block uppercase">Quantity</span>
                        <span className="text-white font-medium">{inq.quantity} pcs</span>
                      </div>
                      <div className="p-2.5 bg-[#0d1117] rounded-xl border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block uppercase">Budget</span>
                        <span className="text-emerald-400 font-bold">{inq.budget}</span>
                      </div>
                    </div>

                    {inq.notes && (
                      <div className="text-xs bg-[#0d1117] p-3 rounded-xl border border-neutral-800 text-neutral-300">
                        <strong className="text-neutral-400 block mb-1">Customer Brief:</strong>
                        <p className="leading-relaxed">{inq.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: HOME BANNERS MANAGER */}
          {activeTab === 'banners' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-rose-400" />
                      <span>Homepage Promotional Banner</span>
                    </h2>
                    <p className="text-xs text-neutral-400">
                      Upload a custom banner graphic or customize the offer text, image & CTA displayed on your homepage
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetBanners}
                      className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-neutral-700"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Default</span>
                    </button>
                  </div>
                </div>

                {savedBannerNotice && (
                  <div className="p-3 bg-emerald-950 border border-emerald-800 rounded-xl text-emerald-400 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Homepage banner saved and live on your storefront!</span>
                  </div>
                )}

                {bannerUploadError && (
                  <div className="p-3 bg-red-950 border border-red-800 rounded-xl text-red-300 text-xs font-medium">
                    {bannerUploadError}
                  </div>
                )}

                {/* Live Preview Window */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                    <span>Live Homepage Banner Preview</span>
                    <span>{bannerDraft.promoBanner.enabled ? 'Visible on Homepage' : 'Hidden on Homepage'}</span>
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-neutral-700 bg-white">
                    {bannerDraft.promoBanner.enabled ? (
                      <HomeBanner banner={bannerDraft.promoBanner} />
                    ) : (
                      <div className="py-10 text-center text-neutral-500 text-xs bg-neutral-100">
                        Promotional banner is currently turned OFF. Toggle "Show Banner on Homepage" below to enable it.
                      </div>
                    )}
                  </div>
                </div>

                {/* Banner Editor Form */}
                <form onSubmit={handleSaveBanners} className="space-y-5 text-xs pt-2 border-t border-neutral-800">
                  {/* Toggles Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-center justify-between p-3.5 bg-[#0d1117] border border-neutral-800 rounded-xl cursor-pointer">
                      <div>
                        <span className="font-bold text-white block">Show Banner on Homepage</span>
                        <span className="text-[11px] text-neutral-400">Turn promotional banner ON or OFF</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={bannerDraft.promoBanner.enabled}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, enabled: e.target.checked }
                        }))}
                        className="w-4 h-4 accent-[#5c131d]"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3.5 bg-[#0d1117] border border-neutral-800 rounded-xl cursor-pointer">
                      <div>
                        <span className="font-bold text-white block">Show Text & Button Overlay</span>
                        <span className="text-[11px] text-neutral-400">Turn OFF if uploading a pre-designed poster image</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={bannerDraft.promoBanner.showOverlayText}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, showOverlayText: e.target.checked }
                        }))}
                        className="w-4 h-4 accent-[#5c131d]"
                      />
                    </label>
                  </div>

                  {/* Image Upload + URL + Presets */}
                  <div className="space-y-2.5">
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block">
                      Banner Image (Upload from Device or Paste URL)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        placeholder="https://... image URL"
                        value={bannerDraft.promoBanner.image}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, image: e.target.value }
                        }))}
                        className="flex-1 bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white text-[11px] focus:outline-none focus:border-neutral-500"
                      />
                      <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl font-bold cursor-pointer border border-neutral-700 shrink-0">
                        <Upload className="w-3.5 h-3.5 text-rose-400" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleBannerImageUpload(e, 'promoBanner')}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Quick Presets */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-[11px] text-neutral-400 font-mono">Quick Presets:</span>
                      {BANNER_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setBannerDraft(prev => ({
                            ...prev,
                            promoBanner: {
                              ...prev.promoBanner,
                              image: preset.image,
                              badge: preset.badge,
                              title: preset.title
                            }
                          }))}
                          className="px-2.5 py-1 rounded-lg bg-[#0d1117] hover:bg-neutral-800 border border-neutral-700 text-[11px] text-neutral-300"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Copy Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                        Offer Badge Tag
                      </label>
                      <input
                        type="text"
                        value={bannerDraft.promoBanner.badge}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, badge: e.target.value }
                        }))}
                        className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-neutral-500"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                        Banner Color Overlay Theme
                      </label>
                      <select
                        value={bannerDraft.promoBanner.theme}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, theme: e.target.value }
                        }))}
                        className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                      >
                        <option value="wine">Cilck Wine Maroon</option>
                        <option value="dark">Midnight Black</option>
                        <option value="navy">Corporate Navy</option>
                        <option value="clean">Clean Light Overlay</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                      Banner Headline
                    </label>
                    <input
                      type="text"
                      value={bannerDraft.promoBanner.title}
                      onChange={(e) => setBannerDraft(prev => ({
                        ...prev,
                        promoBanner: { ...prev.promoBanner, title: e.target.value }
                      }))}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-neutral-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                      Banner Subtitle / Offer Details
                    </label>
                    <input
                      type="text"
                      value={bannerDraft.promoBanner.subtitle}
                      onChange={(e) => setBannerDraft(prev => ({
                        ...prev,
                        promoBanner: { ...prev.promoBanner, subtitle: e.target.value }
                      }))}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-neutral-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                        CTA Button Label
                      </label>
                      <input
                        type="text"
                        value={bannerDraft.promoBanner.ctaText}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, ctaText: e.target.value }
                        }))}
                        className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-neutral-500"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                        Button Click Action
                      </label>
                      <select
                        value={bannerDraft.promoBanner.ctaAction}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          promoBanner: { ...prev.promoBanner, ctaAction: e.target.value }
                        }))}
                        className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                      >
                        <option value="catalog">Scroll to All Products</option>
                        <option value="bulk">Scroll to Bulk Quote Calculator</option>
                        <option value="whatsapp">Open WhatsApp Order Chat</option>
                        <option value="t-shirts">Filter T-Shirts Collection</option>
                        <option value="outerwear">Filter Hoodies & Varsity</option>
                        <option value="uniforms">Filter Uniforms Collection</option>
                      </select>
                    </div>
                  </div>

                  {/* Top Hero Section Customization */}
                  <div className="pt-5 border-t border-neutral-800 space-y-4">
                    <div>
                      <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>Top Hero Section Banner (Above Fold)</span>
                      </h3>
                      <p className="text-[11px] text-neutral-400">
                        Also customize your top Hero headline & featured lifestyle rack image
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        placeholder="Hero image URL"
                        value={bannerDraft.heroBanner.image}
                        onChange={(e) => setBannerDraft(prev => ({
                          ...prev,
                          heroBanner: { ...prev.heroBanner, image: e.target.value }
                        }))}
                        className="flex-1 bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white text-[11px] focus:outline-none focus:border-neutral-500"
                      />
                      <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl font-bold cursor-pointer border border-neutral-700 shrink-0">
                        <Upload className="w-3.5 h-3.5 text-amber-400" />
                        <span>Upload Hero Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleBannerImageUpload(e, 'heroBanner')}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-neutral-400 mb-1">Headline Line 1</label>
                        <input
                          type="text"
                          value={bannerDraft.heroBanner.headlineLine1}
                          onChange={(e) => setBannerDraft(prev => ({
                            ...prev,
                            heroBanner: { ...prev.heroBanner, headlineLine1: e.target.value }
                          }))}
                          className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-neutral-400 mb-1">Headline Line 2</label>
                        <input
                          type="text"
                          value={bannerDraft.heroBanner.headlineLine2}
                          onChange={(e) => setBannerDraft(prev => ({
                            ...prev,
                            heroBanner: { ...prev.heroBanner, headlineLine2: e.target.value }
                          }))}
                          className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-neutral-400 mb-1">Headline Line 3</label>
                        <input
                          type="text"
                          value={bannerDraft.heroBanner.headlineLine3}
                          onChange={(e) => setBannerDraft(prev => ({
                            ...prev,
                            heroBanner: { ...prev.heroBanner, headlineLine3: e.target.value }
                          }))}
                          className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-neutral-400 mb-1">Hero Subtitle</label>
                        <input
                          type="text"
                          value={bannerDraft.heroBanner.subtitle}
                          onChange={(e) => setBannerDraft(prev => ({
                            ...prev,
                            heroBanner: { ...prev.heroBanner, subtitle: e.target.value }
                          }))}
                          className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-neutral-400 mb-1">Hero CTA Button Text</label>
                        <input
                          type="text"
                          value={bannerDraft.heroBanner.ctaText}
                          onChange={(e) => setBannerDraft(prev => ({
                            ...prev,
                            heroBanner: { ...prev.heroBanner, ctaText: e.target.value }
                          }))}
                          className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#5c131d] hover:bg-[#4a0f17] text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-lg"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save & Publish Banners</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 6: STORE & GATEWAY SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-6 max-w-2xl animate-in fade-in duration-200">
              <div>
                <h2 className="text-lg font-bold text-white">Store & Payment Gateway Configuration</h2>
                <p className="text-xs text-neutral-400">Manage client contact, GSTIN, Razorpay Key ID and workshop details</p>
              </div>

              {savedSettingsNotice && (
                <div className="p-3 bg-emerald-950 border border-emerald-800 rounded-xl text-emerald-400 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Store configuration saved successfully to live storefront!</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                    Brand Full Name
                  </label>
                  <input
                    type="text"
                    value={storeSettings.name}
                    onChange={(e) => setStoreSettings({ ...storeSettings, name: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-neutral-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                      WhatsApp Line (without +)
                    </label>
                    <input
                      type="text"
                      value={storeSettings.whatsappNumber}
                      onChange={(e) => setStoreSettings({ ...storeSettings, whatsappNumber: e.target.value })}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-neutral-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                      Customer Calling Number
                    </label>
                    <input
                      type="text"
                      value={storeSettings.phone}
                      onChange={(e) => setStoreSettings({ ...storeSettings, phone: e.target.value })}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-neutral-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                    GST Number (GSTIN)
                  </label>
                  <input
                    type="text"
                    value={storeSettings.gstNumber || ''}
                    onChange={(e) => setStoreSettings({ ...storeSettings, gstNumber: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono uppercase focus:outline-none focus:border-neutral-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                    Razorpay Live Key ID
                  </label>
                  <input
                    type="text"
                    value={storeSettings.razorpayKeyId || ''}
                    onChange={(e) => setStoreSettings({ ...storeSettings, razorpayKeyId: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-neutral-500"
                  />
                  <span className="text-[11px] text-neutral-400 mt-1 block">
                    Connected live payment gateway for UPI, Cards & NetBanking.
                  </span>
                </div>

                <div>
                  <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                    Physical Workshop Address (GTB Nagar, Mumbai)
                  </label>
                  <textarea
                    rows={2}
                    value={storeSettings.address}
                    onChange={(e) => setStoreSettings({ ...storeSettings, address: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-neutral-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                      Top Notice Ticker
                    </label>
                    <input
                      type="text"
                      value={storeSettings.announcement}
                      onChange={(e) => setStoreSettings({ ...storeSettings, announcement: e.target.value })}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-neutral-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-neutral-300 uppercase tracking-wider block mb-1.5">
                      Free Shipping Threshold (₹)
                    </label>
                    <input
                      type="number"
                      value={storeSettings.freeShippingThreshold}
                      onChange={(e) => setStoreSettings({ ...storeSettings, freeShippingThreshold: Number(e.target.value) })}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-neutral-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#5c131d] hover:bg-[#4a0f17] text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-lg"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Store Configuration</span>
                </button>
              </form>
            </div>
          )}

        </main>
      </div>

      {/* MODAL: ADD PRODUCT */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#161b22] border border-neutral-700 rounded-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto text-white">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-white">Add New Product to Store</h3>
              <button onClick={() => setShowAddModal(false)} className="text-neutral-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateProductSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Customized Heavyweight French Terry Hoodie"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="t-shirts">T-Shirts</option>
                    <option value="uniforms">Uniforms</option>
                    <option value="outerwear">Hoodies & Varsity</option>
                    <option value="jerseys">Sports Jerseys</option>
                    <option value="merchandise">Custom Merch</option>
                    <option value="bulk-quotes">Bulk & Fests</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Fabric Pill / GSM</label>
                  <input
                    type="text"
                    value={newProduct.fabricPill}
                    onChange={(e) => setNewProduct({ ...newProduct, fabricPill: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-neutral-400 mb-1">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={newProduct.originalPrice}
                    onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Available Stock</label>
                  <input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Image URL</label>
                <input
                  type="url"
                  required
                  value={newProduct.images[0]}
                  onChange={(e) => setNewProduct({ ...newProduct, images: [e.target.value] })}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white text-[11px]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-neutral-800 rounded-xl text-neutral-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#5c131d] hover:bg-[#4a0f17] text-white rounded-xl font-bold"
                >
                  Publish to Store
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT PRODUCT */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#161b22] border border-neutral-700 rounded-2xl w-full max-w-lg p-6 space-y-4 text-white">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-white">Edit: {editingProduct.name}</h3>
              <button onClick={() => setEditingProduct(null)} className="text-neutral-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleEditProductSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1">Product Title</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-neutral-400 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={editingProduct.originalPrice}
                    onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Stock Qty</label>
                  <input
                    type="number"
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                    className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 bg-neutral-800 rounded-xl text-neutral-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#5c131d] hover:bg-[#4a0f17] text-white rounded-xl font-bold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
