import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeBanner from './components/HomeBanner';
import CategoryStoryCircles from './components/CategoryStoryCircles';
import BrandsWorkedWith from './components/BrandsWorkedWith';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CustomBulkSection from './components/CustomBulkSection';
import BlogsSection from './components/BlogsSection';
import FeatureBar from './components/FeatureBar';
import StoreInfo from './components/StoreInfo';
import Footer from './components/Footer';
import OrderSuccessModal from './components/OrderSuccessModal';
import AdminPanel from './components/AdminPanel';
import TrackOrderModal from './components/TrackOrderModal';
import PolicyModal from './components/PolicyModal';
import { 
  INITIAL_PRODUCTS, 
  DEFAULT_BRAND_INFO, 
  DEFAULT_HOMEPAGE_BANNERS,
  DEFAULT_SITE_CONFIG,
  INITIAL_ORDERS, 
  INITIAL_INQUIRIES 
} from './data/products';
import { MessageCircle, Sparkles } from 'lucide-react';

export default function App() {
  // Brand metadata
  const [brandInfo, setBrandInfo] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_brand_info_v5');
      return saved ? JSON.parse(saved) : DEFAULT_BRAND_INFO;
    } catch (e) {
      return DEFAULT_BRAND_INFO;
    }
  });

  // Homepage Banners (Promo Banner + Hero Banner, editable via Admin)
  const [homepageBanners, setHomepageBanners] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_homepage_banners_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          promoBanner: { ...DEFAULT_HOMEPAGE_BANNERS.promoBanner, ...(parsed.promoBanner || {}) },
          heroBanner: { ...DEFAULT_HOMEPAGE_BANNERS.heroBanner, ...(parsed.heroBanner || {}) }
        };
      }
      return DEFAULT_HOMEPAGE_BANNERS;
    } catch (e) {
      return DEFAULT_HOMEPAGE_BANNERS;
    }
  });

  // Full Website CMS Configuration (Editable via Admin)
  const [siteConfig, setSiteConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_site_config_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SITE_CONFIG,
          ...parsed,
          appearance: { ...DEFAULT_SITE_CONFIG.appearance, ...(parsed.appearance || {}) },
          sections: { ...DEFAULT_SITE_CONFIG.sections, ...(parsed.sections || {}) },
          categoryStoriesSection: { ...DEFAULT_SITE_CONFIG.categoryStoriesSection, ...(parsed.categoryStoriesSection || {}) },
          brandsSection: { ...DEFAULT_SITE_CONFIG.brandsSection, ...(parsed.brandsSection || {}) },
          catalogSection: { ...DEFAULT_SITE_CONFIG.catalogSection, ...(parsed.catalogSection || {}) },
          bulkSection: { ...DEFAULT_SITE_CONFIG.bulkSection, ...(parsed.bulkSection || {}) },
          blogsSection: { ...DEFAULT_SITE_CONFIG.blogsSection, ...(parsed.blogsSection || {}) },
          storeSection: { ...DEFAULT_SITE_CONFIG.storeSection, ...(parsed.storeSection || {}) },
          featureBar: { ...DEFAULT_SITE_CONFIG.featureBar, ...(parsed.featureBar || {}) },
          footer: { ...DEFAULT_SITE_CONFIG.footer, ...(parsed.footer || {}) },
          checkout: { ...DEFAULT_SITE_CONFIG.checkout, ...(parsed.checkout || {}) },
          productModal: { ...DEFAULT_SITE_CONFIG.productModal, ...(parsed.productModal || {}) },
          policies: { ...DEFAULT_SITE_CONFIG.policies, ...(parsed.policies || {}) }
        };
      }
      return DEFAULT_SITE_CONFIG;
    } catch (e) {
      return DEFAULT_SITE_CONFIG;
    }
  });

  // Newsletter Subscribers (collected from Footer, viewable in Admin)
  const [subscribers, setSubscribers] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_subscribers_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Products (editable via Admin) - Loaded with full 22-item catalog
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_products_v3');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch (e) {
      return INITIAL_PRODUCTS;
    }
  });

  // Orders (editable via Admin)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch (e) {
      return INITIAL_ORDERS;
    }
  });

  // Inquiries (editable via Admin)
  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_inquiries');
      return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
    } catch (e) {
      return INITIAL_INQUIRIES;
    }
  });

  // Filter & Search
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Views
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [activePolicyKey, setActivePolicyKey] = useState(null);
  const [isAdminView, setIsAdminView] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Cart
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cilck_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // LocalStorage persistence
  useEffect(() => {
    localStorage.setItem('cilck_brand_info_v5', JSON.stringify(brandInfo));
  }, [brandInfo]);

  useEffect(() => {
    try {
      localStorage.setItem('cilck_homepage_banners_v1', JSON.stringify(homepageBanners));
    } catch (e) {
      // Handle storage quota if user uploads an oversized image
    }
  }, [homepageBanners]);

  useEffect(() => {
    try {
      localStorage.setItem('cilck_site_config_v1', JSON.stringify(siteConfig));
    } catch (e) {
      // Handle storage quota
    }
  }, [siteConfig]);

  useEffect(() => {
    localStorage.setItem('cilck_subscribers_v1', JSON.stringify(subscribers));
  }, [subscribers]);

  useEffect(() => {
    localStorage.setItem('cilck_products_v3', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cilck_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('cilck_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('cilck_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  // Cart Handlers
  const handleAddToCart = (productWithOptions) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => 
        item.id === productWithOptions.id && 
        item.selectedSize === productWithOptions.selectedSize &&
        item.selectedColor === productWithOptions.selectedColor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += productWithOptions.quantity;
        return updated;
      } else {
        return [...prev, productWithOptions];
      }
    });

    showToast(`Added ${productWithOptions.name} to Bag!`);
  };

  const handleUpdateQuantity = (index, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(index);
    } else {
      setCartItems(prev => {
        const updated = [...prev];
        updated[index].quantity = newQuantity;
        return updated;
      });
    }
  };

  const handleRemoveItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckoutSuccess = (orderDetails) => {
    const newRecord = {
      orderId: orderDetails.orderId,
      customerName: orderDetails.customerName || 'Customer via WhatsApp',
      customerPhone: orderDetails.customerPhone || brandInfo.phone,
      customerAddress: orderDetails.customerAddress || 'Mumbai Region',
      date: new Date().toISOString().split('T')[0],
      items: cartItems.map(i => ({ name: i.name, size: i.selectedSize, color: i.selectedColor, qty: i.quantity, price: i.price })),
      total: orderDetails.total,
      status: 'Confirmed',
      paymentMethod: orderDetails.method || 'Online UPI / COD'
    };
    setOrders(prev => [newRecord, ...prev]);
    setCompletedOrder(orderDetails);
  };

  // Admin Product CRUD
  const handleAddProduct = (newProd) => {
    setProducts(prev => [newProd, ...prev]);
    showToast(`Added drop '${newProd.name}'`);
  };

  const handleUpdateProduct = (updatedProd) => {
    setProducts(prev => prev.map(p => p.id === updatedProd.id ? updatedProd : p));
    showToast(`Updated '${updatedProd.name}'`);
  };

  const handleDeleteProduct = (prodId) => {
    setProducts(prev => prev.filter(p => p.id !== prodId));
    showToast(`Drop removed.`);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.orderId === orderId ? { ...o, status: newStatus } : o));
    showToast(`Order status updated to ${newStatus}`);
  };

  const handleDeleteOrder = (orderId) => {
    setOrders(prev => prev.filter(o => o.orderId !== orderId));
    showToast(`Order ${orderId} deleted.`);
  };

  const handleAddInquiry = (newInq) => {
    setInquiries(prev => [newInq, ...prev]);
    showToast(`Bulk quote inquiry logged!`);
  };

  const handleUpdateInquiryStatus = (inqId, newStatus) => {
    setInquiries(prev => prev.map(i => i.id === inqId ? { ...i, status: newStatus } : i));
    showToast(`Inquiry status updated.`);
  };

  const handleDeleteInquiry = (inqId) => {
    setInquiries(prev => prev.filter(i => i.id !== inqId));
    showToast(`Inquiry removed.`);
  };

  const handleSubscribeNewsletter = (email) => {
    setSubscribers(prev => [
      { email, date: new Date().toISOString().split('T')[0] },
      ...prev.filter(s => s.email !== email)
    ]);
    showToast(`Subscribed ${email} to newsletter!`);
  };

  const handleResetEverything = () => {
    setBrandInfo(DEFAULT_BRAND_INFO);
    setHomepageBanners(DEFAULT_HOMEPAGE_BANNERS);
    setSiteConfig(DEFAULT_SITE_CONFIG);
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setInquiries(INITIAL_INQUIRIES);
    showToast("All website content reset to factory defaults!");
  };

  // Filtered Products
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.gsm.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBannerAction = (action) => {
    if (action === 'bulk') {
      scrollToSection('custom-bulk');
    } else if (action === 'whatsapp') {
      window.open(
        `https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent('Hi Cilck Clothing! I saw your homepage banner offer and want to order custom merch.')}`,
        '_blank'
      );
    } else if (['t-shirts', 'uniforms', 'outerwear', 'jerseys', 'merchandise'].includes(action)) {
      setActiveCategory(action);
      scrollToSection('product-catalog');
    } else {
      setActiveCategory('all');
      scrollToSection('product-catalog');
    }
  };

  // If Admin View is toggled
  if (isAdminView) {
    return (
      <AdminPanel
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onDeleteOrder={handleDeleteOrder}
        inquiries={inquiries}
        onUpdateInquiryStatus={handleUpdateInquiryStatus}
        onDeleteInquiry={handleDeleteInquiry}
        brandInfo={brandInfo}
        onUpdateBrandInfo={(newSettings) => {
          setBrandInfo(newSettings);
          showToast("Settings saved!");
        }}
        homepageBanners={homepageBanners}
        onUpdateHomepageBanners={(updatedBanners) => {
          setHomepageBanners(updatedBanners);
          showToast("Homepage banner updated!");
        }}
        siteConfig={siteConfig}
        onUpdateSiteConfig={(updatedConfig) => {
          setSiteConfig(updatedConfig);
          showToast("Website changes published live!");
        }}
        subscribers={subscribers}
        onImportFullBackup={(backup) => {
          if (backup.brandInfo) setBrandInfo(backup.brandInfo);
          if (backup.homepageBanners) setHomepageBanners(backup.homepageBanners);
          if (backup.siteConfig) setSiteConfig(backup.siteConfig);
          if (backup.products) setProducts(backup.products);
          if (backup.orders) setOrders(backup.orders);
          if (backup.inquiries) setInquiries(backup.inquiries);
          showToast("Backup restored to storefront!");
        }}
        onResetEverything={handleResetEverything}
        onCloseAdmin={() => setIsAdminView(false)}
      />
    );
  }

  const sections = siteConfig.sections || DEFAULT_SITE_CONFIG.sections;

  const handleCategoryNavigate = (catId) => {
    if (typeof catId === 'string' && catId.startsWith('#')) {
      scrollToSection(catId.slice(1));
      return;
    }
    setActiveCategory(catId);
    scrollToSection('product-catalog');
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans selection:bg-[#5c131d] selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#1e293b] text-white px-4 py-3 rounded-xl font-bold text-xs shadow-2xl flex items-center gap-2 border border-neutral-700 animate-in slide-in-from-bottom duration-300">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating WhatsApp Widget */}
      {sections.whatsappFloat !== false && (
        <a
          href={`https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent(`Hi ${brandInfo.name}! I am visiting ${brandInfo.domain} and want custom merch.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-[#25d366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white text-[#25d366]" />
        </a>
      )}

      {/* 1. Navbar */}
      <Navbar
        brandInfo={brandInfo}
        siteConfig={siteConfig}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={handleCategoryNavigate}
        activeCategory={activeCategory}
        onOpenAdmin={() => setIsAdminView(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        
        {/* 2. Hero Banner */}
        {sections.hero !== false && (
          <Hero
            heroBanner={homepageBanners.heroBanner}
            onExploreClick={() => scrollToSection('product-catalog')}
          />
        )}

        {/* 2b. Customizable Promotional Homepage Banner */}
        {sections.promoBanner !== false && (
          <HomeBanner
            banner={homepageBanners.promoBanner}
            onAction={handleBannerAction}
          />
        )}

        {/* 3. "SHOP BY CATEGORY" Circles */}
        {sections.categoryStories !== false && (
          <CategoryStoryCircles
            sectionData={siteConfig.categoryStoriesSection}
            activeCategory={activeCategory}
            onSelectCategory={handleCategoryNavigate}
          />
        )}

        {/* 4. "BRANDS WE WORKED WITH" Logos */}
        {sections.brands !== false && (
          <BrandsWorkedWith sectionData={siteConfig.brandsSection} />
        )}

        {/* 5. Product Catalog Section */}
        {sections.catalog !== false && (
          <section id="product-catalog" className="py-14 bg-white container mx-auto px-4 lg:px-8">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-500 font-bold">
                  {siteConfig.catalogSection?.eyebrow || "CILCK OFFICIAL APPAREL CATALOG"}
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-black text-neutral-900 uppercase tracking-tight mt-0.5">
                  {activeCategory === 'all'
                    ? (siteConfig.catalogSection?.title || 'FEATURED MERCHANDISE DROPS')
                    : `${activeCategory.replace('-', ' ')} COLLECTION`}
                </h2>
              </div>

              {/* Quick Filter buttons */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                {(siteConfig.catalogSection?.filterTabs || DEFAULT_SITE_CONFIG.catalogSection.filterTabs).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-full font-bold border transition-all whitespace-nowrap ${
                      activeCategory === tab.id
                        ? 'bg-black text-white border-black'
                        : 'bg-neutral-100 text-neutral-700 border-neutral-300 hover:bg-neutral-200'
                    }`}
                  >
                    {tab.label}{tab.id === 'all' ? ` (${products.length})` : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-neutral-50 rounded-2xl border border-neutral-200">
                <p className="text-neutral-500 text-sm">No items found matching "{searchQuery}".</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="mt-3 px-4 py-2 bg-neutral-900 text-white rounded-lg text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            )}

          </section>
        )}

        {/* 6. Custom Bulk Merchandising Builder */}
        {sections.bulkBuilder !== false && (
          <CustomBulkSection
            brandInfo={brandInfo}
            sectionData={siteConfig.bulkSection}
            onSubmitInquiry={handleAddInquiry}
          />
        )}

        {/* 7. "BLOGS & INSIGHTS" */}
        {sections.blogs !== false && (
          <div id="blogs-section">
            <BlogsSection sectionData={siteConfig.blogsSection} />
          </div>
        )}

        {/* 8. Mumbai Store Info */}
        {sections.storeInfo !== false && (
          <div id="about-store">
            <StoreInfo
              brandInfo={brandInfo}
              sectionData={siteConfig.storeSection}
              logoImage={siteConfig.appearance?.logoImage}
            />
          </div>
        )}

        {/* 9. Value Proposition Bar */}
        {sections.featureBar !== false && (
          <FeatureBar sectionData={siteConfig.featureBar} />
        )}

      </main>

      {/* 10. Footer */}
      {sections.footer !== false && (
        <Footer
          brandInfo={brandInfo}
          footerData={siteConfig.footer}
          logoImage={siteConfig.appearance?.logoImage}
          onSelectCategory={handleCategoryNavigate}
          onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
          onOpenAdmin={() => setIsAdminView(true)}
          onOpenPolicy={(key) => setActivePolicyKey(key)}
          onSubscribeNewsletter={handleSubscribeNewsletter}
        />
      )}

      {/* Product Detail / Customizer Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          brandInfo={brandInfo}
          modalConfig={siteConfig.productModal}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        brandInfo={brandInfo}
        checkoutConfig={siteConfig.checkout}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckoutSuccess={(details) => {
          setIsCartOpen(false);
          handleCheckoutSuccess(details);
        }}
      />

      {/* Track Order Modal */}
      {isTrackOrderOpen && (
        <TrackOrderModal
          orders={orders}
          brandInfo={brandInfo}
          onClose={() => setIsTrackOrderOpen(false)}
        />
      )}

      {/* Legal & Policy Reader Modal (Privacy, Terms, Refund, Shipping) */}
      {activePolicyKey && (
        <PolicyModal
          policyKey={activePolicyKey}
          policies={siteConfig.policies}
          brandInfo={brandInfo}
          onClose={() => setActivePolicyKey(null)}
        />
      )}

      {/* Order Success Confirmation */}
      {completedOrder && (
        <OrderSuccessModal
          orderDetails={completedOrder}
          brandInfo={brandInfo}
          onClose={() => setCompletedOrder(null)}
        />
      )}

    </div>
  );
}
