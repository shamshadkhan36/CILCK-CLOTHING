import React, { useState } from 'react';
import {
  Save, Upload, Plus, Trash2, ArrowUp, ArrowDown, CheckCircle2,
  Download, RotateCcw, Shield, Layout, Palette, Menu as MenuIcon,
  Award, BookOpen, Calculator, Tag, Users, Sliders, FileText
} from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from '../../data/products';

const SUB_TABS = [
  { id: 'sections', label: 'Sections & Catalog', icon: Layout },
  { id: 'branding', label: 'Logo, Colors & Ticker', icon: Palette },
  { id: 'navigation', label: 'Navbar & Categories', icon: MenuIcon },
  { id: 'customizer', label: 'Customizer & Price Tiers', icon: Sliders },
  { id: 'brands', label: 'Brands & Feature Bar', icon: Award },
  { id: 'content', label: 'Blogs & Store Info', icon: BookOpen },
  { id: 'policies', label: 'Policy Pages', icon: FileText },
  { id: 'bulkfooter', label: 'Bulk Quote, Footer & Subscribers', icon: Calculator },
  { id: 'checkout', label: 'Coupons, Security & Backup', icon: Shield }
];

const SECTION_LABELS = [
  { key: 'hero', label: 'Top Hero Section', desc: 'Main headline, CTA & lifestyle rack mockup' },
  { key: 'promoBanner', label: 'Homepage Promo Banner', desc: 'Editable promotional image/offer banner' },
  { key: 'categoryStories', label: 'Shop By Category Circles', desc: 'Instagram-style category story rings' },
  { key: 'brands', label: 'Brands We Worked With', desc: 'Client trust logos bar' },
  { key: 'catalog', label: 'Product Catalog Grid', desc: 'Searchable & filterable merchandise drops' },
  { key: 'bulkBuilder', label: 'Bulk Quote Calculator', desc: 'Interactive wholesale estimator form' },
  { key: 'blogs', label: 'Blogs & Insights', desc: '3-column articles & reader modal' },
  { key: 'storeInfo', label: 'Mumbai Workshop & Map Info', desc: 'Physical GTB Nagar store details' },
  { key: 'featureBar', label: 'Value Proposition Strip', desc: '3 trust highlights above footer' },
  { key: 'footer', label: 'Website Footer & Newsletter', desc: '5-column footer, social links & signup' },
  { key: 'whatsappFloat', label: 'Floating WhatsApp Button', desc: 'Sticky chat button at bottom-right' }
];

export default function SiteBuilderTab({
  siteConfig,
  onUpdateSiteConfig,
  brandInfo,
  onUpdateBrandInfo,
  products,
  orders,
  inquiries,
  homepageBanners,
  subscribers = [],
  onImportFullBackup,
  onResetEverything
}) {
  const [subTab, setSubTab] = useState('sections');
  const [draft, setDraft] = useState(() => ({
    ...DEFAULT_SITE_CONFIG,
    ...siteConfig,
    appearance: { ...DEFAULT_SITE_CONFIG.appearance, ...(siteConfig?.appearance || {}) },
    sections: { ...DEFAULT_SITE_CONFIG.sections, ...(siteConfig?.sections || {}) },
    categoryStoriesSection: { ...DEFAULT_SITE_CONFIG.categoryStoriesSection, ...(siteConfig?.categoryStoriesSection || {}) },
    brandsSection: { ...DEFAULT_SITE_CONFIG.brandsSection, ...(siteConfig?.brandsSection || {}) },
    catalogSection: { ...DEFAULT_SITE_CONFIG.catalogSection, ...(siteConfig?.catalogSection || {}) },
    bulkSection: { ...DEFAULT_SITE_CONFIG.bulkSection, ...(siteConfig?.bulkSection || {}) },
    blogsSection: { ...DEFAULT_SITE_CONFIG.blogsSection, ...(siteConfig?.blogsSection || {}) },
    storeSection: { ...DEFAULT_SITE_CONFIG.storeSection, ...(siteConfig?.storeSection || {}) },
    featureBar: { ...DEFAULT_SITE_CONFIG.featureBar, ...(siteConfig?.featureBar || {}) },
    footer: { ...DEFAULT_SITE_CONFIG.footer, ...(siteConfig?.footer || {}) },
    checkout: { ...DEFAULT_SITE_CONFIG.checkout, ...(siteConfig?.checkout || {}) },
    productModal: { ...DEFAULT_SITE_CONFIG.productModal, ...(siteConfig?.productModal || {}) },
    policies: { ...DEFAULT_SITE_CONFIG.policies, ...(siteConfig?.policies || {}) }
  }));

  const [brandDraft, setBrandDraft] = useState({ ...brandInfo });
  const [savedNotice, setSavedNotice] = useState('');

  // Inline quick-add forms
  const [newNavName, setNewNavName] = useState('');
  const [newNavId, setNewNavId] = useState('all');

  const [newStoryName, setNewStoryName] = useState('');
  const [newStoryId, setNewStoryId] = useState('t-shirts');
  const [newStoryImg, setNewStoryImg] = useState('');

  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandSub, setNewBrandSub] = useState('');
  const [newBrandColor, setNewBrandColor] = useState('#111827');

  const [newModalColorName, setNewModalColorName] = useState('');
  const [newModalColorHex, setNewModalColorHex] = useState('#111827');

  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(10);

  const [newGarmentName, setNewGarmentName] = useState('');
  const [newGarmentGsm, setNewGarmentGsm] = useState('180 GSM Bio Cotton');
  const [newGarmentPrice, setNewGarmentPrice] = useState(350);

  const [newFilterId, setNewFilterId] = useState('');
  const [newFilterLabel, setNewFilterLabel] = useState('');

  const handlePublish = (e) => {
    if (e) e.preventDefault();
    onUpdateSiteConfig(draft);
    onUpdateBrandInfo(brandDraft);
    setSavedNotice('All website updates published live to storefront!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const readImageFile = (file, cb) => {
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      alert('Please choose an image under 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  };

  const handleExportFullBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      brandInfo: brandDraft,
      siteConfig: draft,
      homepageBanners,
      products,
      orders,
      inquiries
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Cilck_Website_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.siteConfig) setDraft(parsed.siteConfig);
        if (parsed.brandInfo) setBrandDraft(parsed.brandInfo);
        onImportFullBackup(parsed);
        setSavedNotice('Backup imported and applied!');
        setTimeout(() => setSavedNotice(''), 3000);
      } catch (err) {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const moveItem = (arr, index, dir) => {
    const next = [...arr];
    const target = index + dir;
    if (target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Top CMS Header & Global Save Button */}
      <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">Full Website CMS & Page Editor</h2>
          <p className="text-xs text-neutral-400">
            Control every section, logo, color, navigation link, category, brand, blog, coupon & footer across your website
          </p>
        </div>

        <button
          type="button"
          onClick={handlePublish}
          className="px-5 py-2.5 bg-[#5c131d] hover:bg-[#4a0f17] text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shrink-0 self-start sm:self-center"
        >
          <Save className="w-4 h-4" />
          <span>Publish All Changes</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-3 bg-emerald-950 border border-emerald-800 rounded-xl text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Sub-navigation pills */}
      <div className="flex flex-wrap gap-2">
        {SUB_TABS.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                active
                  ? 'bg-white text-black border-white shadow-md'
                  : 'bg-[#161b22] text-neutral-300 border-neutral-800 hover:border-neutral-600'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: SECTIONS & CATALOG */}
      {subTab === 'sections' && (
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Homepage Sections Visibility (Show / Hide)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {SECTION_LABELS.map((sec) => (
                <label
                  key={sec.key}
                  className="flex items-center justify-between p-3.5 bg-[#0d1117] border border-neutral-800 rounded-xl cursor-pointer hover:border-neutral-700"
                >
                  <div>
                    <span className="font-bold text-white block">{sec.label}</span>
                    <span className="text-[11px] text-neutral-400">{sec.desc}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={draft.sections[sec.key] !== false}
                    onChange={(e) => setDraft(prev => ({
                      ...prev,
                      sections: { ...prev.sections, [sec.key]: e.target.checked }
                    }))}
                    className="w-4 h-4 accent-[#5c131d]"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Catalog Headings & Quick Filter Pills */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Product Catalog Headings & Filter Pills</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-400 mb-1">Catalog Eyebrow Label</label>
                <input
                  type="text"
                  value={draft.catalogSection.eyebrow}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    catalogSection: { ...prev.catalogSection, eyebrow: e.target.value }
                  }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Catalog Main Heading</label>
                <input
                  type="text"
                  value={draft.catalogSection.title}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    catalogSection: { ...prev.catalogSection, title: e.target.value }
                  }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="block text-neutral-400 font-bold">Quick Filter Buttons</label>
              <div className="flex flex-wrap gap-2">
                {(draft.catalogSection.filterTabs || []).map((tab, idx) => (
                  <div key={`${tab.id}-${idx}`} className="flex items-center gap-1.5 bg-[#0d1117] border border-neutral-700 px-3 py-1.5 rounded-xl">
                    <span className="font-bold text-white">{tab.label}</span>
                    <span className="text-neutral-500 font-mono text-[10px]">({tab.id})</span>
                    {tab.id !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setDraft(prev => ({
                          ...prev,
                          catalogSection: {
                            ...prev.catalogSection,
                            filterTabs: prev.catalogSection.filterTabs.filter((_, i) => i !== idx)
                          }
                        }))}
                        className="text-neutral-500 hover:text-red-400 ml-1"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Filter label (e.g. Uniforms)"
                  value={newFilterLabel}
                  onChange={(e) => setNewFilterLabel(e.target.value)}
                  className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white"
                />
                <input
                  type="text"
                  placeholder="Category slug (e.g. uniforms)"
                  value={newFilterId}
                  onChange={(e) => setNewFilterId(e.target.value)}
                  className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newFilterLabel.trim() || !newFilterId.trim()) return;
                    setDraft(prev => ({
                      ...prev,
                      catalogSection: {
                        ...prev.catalogSection,
                        filterTabs: [...(prev.catalogSection.filterTabs || []), { id: newFilterId.trim(), label: newFilterLabel.trim() }]
                      }
                    }));
                    setNewFilterLabel('');
                    setNewFilterId('');
                  }}
                  className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Filter Tab
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: LOGO, COLORS & ANNOUNCEMENT TICKER */}
      {subTab === 'branding' && (
        <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-5 text-xs">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Logo, Brand Identity & Top Notice Bar</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-neutral-400 mb-1">Navbar Wordmark / Short Name</label>
              <input
                type="text"
                value={brandDraft.shortName || ''}
                onChange={(e) => setBrandDraft({ ...brandDraft, shortName: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-neutral-400 mb-1">Established Badge</label>
              <input
                type="text"
                value={draft.appearance.estdLabel}
                onChange={(e) => setDraft(prev => ({
                  ...prev,
                  appearance: { ...prev.appearance, estdLabel: e.target.value }
                }))}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-neutral-400 mb-1">Domain Display</label>
              <input
                type="text"
                value={brandDraft.domain || ''}
                onChange={(e) => setBrandDraft({ ...brandDraft, domain: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
          </div>

          {/* Custom Logo Upload */}
          <div className="p-4 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Custom Brand Logo Image (Optional)</span>
                <span className="text-[11px] text-neutral-400">Replaces text wordmark in Navbar, Footer & Store card</span>
              </div>
              {draft.appearance.logoImage && (
                <button
                  type="button"
                  onClick={() => setDraft(prev => ({ ...prev, appearance: { ...prev.appearance, logoImage: '' } }))}
                  className="text-red-400 hover:underline text-[11px] font-bold"
                >
                  Remove Logo (Use Text)
                </button>
              )}
            </div>

            {draft.appearance.logoImage && (
              <div className="bg-white p-3 rounded-xl inline-flex items-center gap-2">
                <img
                  src={draft.appearance.logoImage}
                  alt="Brand Logo"
                  style={{ height: `${Number(draft.appearance.logoHeight) || 40}px` }}
                  className="w-auto object-contain"
                />
                {draft.appearance.showLogoTextBeside && (
                  <span className="font-bold text-neutral-900 text-lg">{brandDraft.shortName || 'Cilck'}</span>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Logo image URL (optional)"
                value={draft.appearance.logoImage}
                onChange={(e) => setDraft(prev => ({
                  ...prev,
                  appearance: { ...prev.appearance, logoImage: e.target.value }
                }))}
                className="flex-1 bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2 text-white text-[11px]"
              />
              <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold cursor-pointer border border-neutral-700 shrink-0">
                <Upload className="w-3.5 h-3.5 text-rose-400" />
                <span>Upload Logo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => readImageFile(e.target.files?.[0], (url) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, logoImage: url }
                  })))}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-neutral-800">
              <div>
                <label className="block text-neutral-400 mb-1">
                  Logo Height: <strong className="text-white font-mono">{draft.appearance.logoHeight || 40}px</strong>
                </label>
                <input
                  type="range"
                  min={24}
                  max={72}
                  value={draft.appearance.logoHeight || 40}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, logoHeight: Number(e.target.value) }
                  }))}
                  className="w-full accent-[#5c131d]"
                />
              </div>

              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-800 rounded-xl px-3 py-2 cursor-pointer">
                <span className="text-neutral-300">Show Text Beside Logo</span>
                <input
                  type="checkbox"
                  checked={Boolean(draft.appearance.showLogoTextBeside)}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, showLogoTextBeside: e.target.checked }
                  }))}
                  className="accent-[#5c131d]"
                />
              </label>

              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-800 rounded-xl px-3 py-2 cursor-pointer">
                <span className="text-neutral-300">Show ESTD Label</span>
                <input
                  type="checkbox"
                  checked={draft.appearance.showEstdLabel !== false}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, showEstdLabel: e.target.checked }
                  }))}
                  className="accent-[#5c131d]"
                />
              </label>
            </div>
          </div>

          {/* Announcement Bar Controls */}
          <div className="p-4 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="font-bold text-white block">Top Marquee Announcement Bar</span>
                <span className="text-[11px] text-neutral-400">Scrolling offer ribbon at very top of website</span>
              </div>
              <input
                type="checkbox"
                checked={draft.appearance.announcementEnabled !== false}
                onChange={(e) => setDraft(prev => ({
                  ...prev,
                  appearance: { ...prev.appearance, announcementEnabled: e.target.checked }
                }))}
                className="w-4 h-4 accent-[#5c131d]"
              />
            </label>

            <div>
              <label className="block text-neutral-400 mb-1">Announcement Ticker Text</label>
              <input
                type="text"
                value={brandDraft.announcement || ''}
                onChange={(e) => setBrandDraft({ ...brandDraft, announcement: e.target.value })}
                className="w-full bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2">
                <span className="text-neutral-300">Background</span>
                <input
                  type="color"
                  value={draft.appearance.announcementBg}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, announcementBg: e.target.value }
                  }))}
                  className="w-7 h-6 bg-transparent cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2">
                <span className="text-neutral-300">Text Color</span>
                <input
                  type="color"
                  value={draft.appearance.announcementTextColor}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, announcementTextColor: e.target.value }
                  }))}
                  className="w-7 h-6 bg-transparent cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2">
                <span className="text-neutral-300">Star Accent</span>
                <input
                  type="color"
                  value={draft.appearance.announcementHighlightColor}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    appearance: { ...prev.appearance, announcementHighlightColor: e.target.value }
                  }))}
                  className="w-7 h-6 bg-transparent cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: NAVBAR & CATEGORY CIRCLES */}
      {subTab === 'navigation' && (
        <div className="space-y-6 text-xs">
          {/* Top Navigation Menu */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Top Navigation Bar Menu Links</h3>
            <div className="space-y-2">
              {draft.navLinks.map((link, idx) => (
                <div key={`${link.id}-${idx}`} className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-[#0d1117] border border-neutral-800 p-2.5 rounded-xl">
                  <input
                    type="text"
                    value={link.name}
                    onChange={(e) => {
                      const next = [...draft.navLinks];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setDraft(prev => ({ ...prev, navLinks: next }));
                    }}
                    className="flex-1 bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-white font-bold uppercase"
                  />
                  <input
                    type="text"
                    value={link.id}
                    onChange={(e) => {
                      const next = [...draft.navLinks];
                      next[idx] = { ...next[idx], id: e.target.value };
                      setDraft(prev => ({ ...prev, navLinks: next }));
                    }}
                    placeholder="category slug or #custom-bulk"
                    className="w-40 bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-neutral-300 font-mono"
                  />
                  <button type="button" onClick={() => setDraft(prev => ({ ...prev, navLinks: moveItem(prev.navLinks, idx, -1) }))} className="p-1.5 bg-neutral-800 rounded-lg hover:bg-neutral-700">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setDraft(prev => ({ ...prev, navLinks: moveItem(prev.navLinks, idx, 1) }))} className="p-1.5 bg-neutral-800 rounded-lg hover:bg-neutral-700">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft(prev => ({ ...prev, navLinks: prev.navLinks.filter((_, i) => i !== idx) }))}
                    className="p-1.5 bg-red-950 text-red-400 rounded-lg hover:bg-red-900"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800">
              <input
                type="text"
                placeholder="Menu Name (e.g. BULK QUOTES)"
                value={newNavName}
                onChange={(e) => setNewNavName(e.target.value)}
                className="flex-1 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                placeholder="Target (e.g. t-shirts or #custom-bulk)"
                value={newNavId}
                onChange={(e) => setNewNavId(e.target.value)}
                className="w-52 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newNavName.trim()) return;
                  setDraft(prev => ({
                    ...prev,
                    navLinks: [...prev.navLinks, { id: newNavId.trim() || 'all', name: newNavName.trim().toUpperCase() }]
                  }));
                  setNewNavName('');
                }}
                className="px-4 py-2 bg-[#5c131d] hover:bg-[#4a0f17] rounded-xl font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Menu Link
              </button>
            </div>
          </div>

          {/* Shop By Category Story Circles */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Category Story Circles</h3>
              <input
                type="text"
                value={draft.categoryStoriesSection.title}
                onChange={(e) => setDraft(prev => ({
                  ...prev,
                  categoryStoriesSection: { ...prev.categoryStoriesSection, title: e.target.value }
                }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-bold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {draft.categoryStoriesSection.items.map((cat, idx) => (
                <div key={`${cat.name}-${idx}`} className="flex items-center gap-3 bg-[#0d1117] border border-neutral-800 p-3 rounded-xl">
                  <img src={cat.img} alt={cat.name} className="w-12 h-12 rounded-full object-cover border border-neutral-700 shrink-0" />
                  <div className="flex-1 space-y-1.5 min-w-0">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={cat.name}
                        onChange={(e) => {
                          const next = [...draft.categoryStoriesSection.items];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setDraft(prev => ({
                            ...prev,
                            categoryStoriesSection: { ...prev.categoryStoriesSection, items: next }
                          }));
                        }}
                        className="flex-1 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-white font-bold uppercase text-[11px]"
                      />
                      <input
                        type="text"
                        value={cat.id}
                        onChange={(e) => {
                          const next = [...draft.categoryStoriesSection.items];
                          next[idx] = { ...next[idx], id: e.target.value };
                          setDraft(prev => ({
                            ...prev,
                            categoryStoriesSection: { ...prev.categoryStoriesSection, items: next }
                          }));
                        }}
                        className="w-24 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-neutral-300 font-mono text-[10px]"
                      />
                    </div>
                    <div className="flex gap-1.5 items-center">
                      <input
                        type="text"
                        value={cat.img}
                        onChange={(e) => {
                          const next = [...draft.categoryStoriesSection.items];
                          next[idx] = { ...next[idx], img: e.target.value };
                          setDraft(prev => ({
                            ...prev,
                            categoryStoriesSection: { ...prev.categoryStoriesSection, items: next }
                          }));
                        }}
                        className="flex-1 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-neutral-400 text-[10px]"
                      />
                      <label className="px-2 py-1 bg-neutral-800 rounded cursor-pointer text-[10px] hover:bg-neutral-700">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => readImageFile(e.target.files?.[0], (url) => {
                            const next = [...draft.categoryStoriesSection.items];
                            next[idx] = { ...next[idx], img: url };
                            setDraft(prev => ({
                              ...prev,
                              categoryStoriesSection: { ...prev.categoryStoriesSection, items: next }
                            }));
                          })}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDraft(prev => ({
                      ...prev,
                      categoryStoriesSection: {
                        ...prev.categoryStoriesSection,
                        items: prev.categoryStoriesSection.items.filter((_, i) => i !== idx)
                      }
                    }))}
                    className="p-1.5 text-neutral-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800">
              <input
                type="text"
                placeholder="Category Name"
                value={newStoryName}
                onChange={(e) => setNewStoryName(e.target.value)}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                placeholder="Target slug (e.g. t-shirts)"
                value={newStoryId}
                onChange={(e) => setNewStoryId(e.target.value)}
                className="w-36 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newStoryImg}
                onChange={(e) => setNewStoryImg(e.target.value)}
                className="flex-1 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newStoryName.trim()) return;
                  setDraft(prev => ({
                    ...prev,
                    categoryStoriesSection: {
                      ...prev.categoryStoriesSection,
                      items: [
                        ...prev.categoryStoriesSection.items,
                        {
                          id: newStoryId.trim() || 'all',
                          name: newStoryName.trim().toUpperCase(),
                          img: newStoryImg.trim() || 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&auto=format&fit=crop&q=80'
                        }
                      ]
                    }
                  }));
                  setNewStoryName('');
                  setNewStoryImg('');
                }}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Category Circle
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: BRANDS & FEATURE BAR */}
      {subTab === 'brands' && (
        <div className="space-y-6 text-xs">
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Brands We Worked With</h3>
              <input
                type="text"
                value={draft.brandsSection.title}
                onChange={(e) => setDraft(prev => ({
                  ...prev,
                  brandsSection: { ...prev.brandsSection, title: e.target.value }
                }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {draft.brandsSection.items.map((b, idx) => (
                <div key={b.id || idx} className="p-3 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      value={b.name}
                      onChange={(e) => {
                        const next = [...draft.brandsSection.items];
                        next[idx] = { ...next[idx], name: e.target.value };
                        setDraft(prev => ({ ...prev, brandsSection: { ...prev.brandsSection, items: next } }));
                      }}
                      className="flex-1 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-white font-bold"
                    />
                    <input
                      type="color"
                      value={b.color || '#111827'}
                      onChange={(e) => {
                        const next = [...draft.brandsSection.items];
                        next[idx] = { ...next[idx], color: e.target.value };
                        setDraft(prev => ({ ...prev, brandsSection: { ...prev.brandsSection, items: next } }));
                      }}
                      className="w-7 h-7 bg-transparent cursor-pointer ml-2"
                    />
                    <button
                      type="button"
                      onClick={() => setDraft(prev => ({
                        ...prev,
                        brandsSection: { ...prev.brandsSection, items: prev.brandsSection.items.filter((_, i) => i !== idx) }
                      }))}
                      className="text-neutral-500 hover:text-red-400 ml-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Optional subtext"
                    value={b.sub || ''}
                    onChange={(e) => {
                      const next = [...draft.brandsSection.items];
                      next[idx] = { ...next[idx], sub: e.target.value };
                      setDraft(prev => ({ ...prev, brandsSection: { ...prev.brandsSection, items: next } }));
                    }}
                    className="w-full bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-neutral-300 text-[11px]"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800">
              <input
                type="text"
                placeholder="Client / Brand Name"
                value={newBrandName}
                onChange={(e) => setNewBrandName(e.target.value)}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                placeholder="Sub-label (optional)"
                value={newBrandSub}
                onChange={(e) => setNewBrandSub(e.target.value)}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="color"
                value={newBrandColor}
                onChange={(e) => setNewBrandColor(e.target.value)}
                className="w-10 h-9 bg-[#0d1117] border border-neutral-700 rounded-xl cursor-pointer"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newBrandName.trim()) return;
                  setDraft(prev => ({
                    ...prev,
                    brandsSection: {
                      ...prev.brandsSection,
                      items: [...prev.brandsSection.items, { id: `b-${Date.now()}`, name: newBrandName.trim(), sub: newBrandSub.trim(), color: newBrandColor, fontStyle: 'bold' }]
                    }
                  }));
                  setNewBrandName('');
                  setNewBrandSub('');
                }}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Client Logo
              </button>
            </div>
          </div>

          {/* Feature Value Proposition Bar */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Feature Value Bar (Above Footer)</h3>
              <label className="flex items-center gap-2 text-neutral-300">
                <span>Strip Background</span>
                <input
                  type="color"
                  value={draft.featureBar.bgColor}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    featureBar: { ...prev.featureBar, bgColor: e.target.value }
                  }))}
                  className="w-8 h-7 bg-transparent cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {draft.featureBar.items.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const next = [...draft.featureBar.items];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraft(prev => ({ ...prev, featureBar: { ...prev.featureBar, items: next } }));
                    }}
                    className="w-full bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-white font-bold"
                  />
                  <textarea
                    rows={2}
                    value={item.desc}
                    onChange={(e) => {
                      const next = [...draft.featureBar.items];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      setDraft(prev => ({ ...prev, featureBar: { ...prev.featureBar, items: next } }));
                    }}
                    className="w-full bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-neutral-300 resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 5: BLOGS & STORE INFO */}
      {subTab === 'content' && (
        <div className="space-y-6 text-xs">
          {/* Blog Articles Editor */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Blogs & Insights Articles</h3>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={draft.blogsSection.title}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    blogsSection: { ...prev.blogsSection, title: e.target.value }
                  }))}
                  className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-bold"
                />
                <button
                  type="button"
                  onClick={() => setDraft(prev => ({
                    ...prev,
                    blogsSection: {
                      ...prev.blogsSection,
                      posts: [
                        {
                          id: `blog-${Date.now()}`,
                          title: 'New Cilck Apparel Story',
                          author: 'Cilck Team',
                          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                          excerpt: 'Summary of your new blog article...',
                          content: 'Full blog content shown when visitor clicks View details.',
                          image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80'
                        },
                        ...prev.blogsSection.posts
                      ]
                    }
                  }))}
                  className="px-3 py-1.5 bg-[#5c131d] hover:bg-[#4a0f17] text-white rounded-xl font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> New Blog Post
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {draft.blogsSection.posts.map((post, idx) => (
                <div key={post.id} className="p-4 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1">
                      <img src={post.image} alt={post.title} className="w-16 h-12 object-cover rounded-lg border border-neutral-700 shrink-0" />
                      <input
                        type="text"
                        value={post.title}
                        onChange={(e) => {
                          const next = [...draft.blogsSection.posts];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                        }}
                        className="flex-1 bg-[#161b22] border border-neutral-700 rounded-lg px-3 py-1.5 text-white font-bold"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setDraft(prev => ({
                        ...prev,
                        blogsSection: { ...prev.blogsSection, posts: prev.blogsSection.posts.filter((_, i) => i !== idx) }
                      }))}
                      className="p-1.5 bg-red-950 text-red-400 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={post.author}
                      placeholder="Author"
                      onChange={(e) => {
                        const next = [...draft.blogsSection.posts];
                        next[idx] = { ...next[idx], author: e.target.value };
                        setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                      }}
                      className="bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-white"
                    />
                    <input
                      type="text"
                      value={post.date}
                      placeholder="Date"
                      onChange={(e) => {
                        const next = [...draft.blogsSection.posts];
                        next[idx] = { ...next[idx], date: e.target.value };
                        setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                      }}
                      className="bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-white"
                    />
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={post.image}
                        placeholder="Image URL"
                        onChange={(e) => {
                          const next = [...draft.blogsSection.posts];
                          next[idx] = { ...next[idx], image: e.target.value };
                          setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                        }}
                        className="flex-1 bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-white text-[10px]"
                      />
                      <label className="px-2.5 py-1.5 bg-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-700 shrink-0">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => readImageFile(e.target.files?.[0], (url) => {
                            const next = [...draft.blogsSection.posts];
                            next[idx] = { ...next[idx], image: url };
                            setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                          })}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={post.excerpt}
                    placeholder="Short card excerpt"
                    onChange={(e) => {
                      const next = [...draft.blogsSection.posts];
                      next[idx] = { ...next[idx], excerpt: e.target.value };
                      setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                    }}
                    className="w-full bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-neutral-300 resize-none"
                  />
                  <textarea
                    rows={2}
                    value={post.content || ''}
                    placeholder="Full article text (opened on click)"
                    onChange={(e) => {
                      const next = [...draft.blogsSection.posts];
                      next[idx] = { ...next[idx], content: e.target.value };
                      setDraft(prev => ({ ...prev, blogsSection: { ...prev.blogsSection, posts: next } }));
                    }}
                    className="w-full bg-[#161b22] border border-neutral-700 rounded-lg px-2.5 py-1.5 text-neutral-300 resize-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Physical Store Info Section */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Workshop & Store Info Section</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-400 mb-1">Badge Pill</label>
                <input
                  type="text"
                  value={draft.storeSection.badge}
                  onChange={(e) => setDraft(prev => ({ ...prev, storeSection: { ...prev.storeSection, badge: e.target.value } }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Store Section Heading</label>
                <input
                  type="text"
                  value={draft.storeSection.title}
                  onChange={(e) => setDraft(prev => ({ ...prev, storeSection: { ...prev.storeSection, title: e.target.value } }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-neutral-400 mb-1">Store Description</label>
              <textarea
                rows={2}
                value={draft.storeSection.description}
                onChange={(e) => setDraft(prev => ({ ...prev, storeSection: { ...prev.storeSection, description: e.target.value } }))}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white resize-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={draft.storeSection.stationText}
                placeholder="Nearest Station"
                onChange={(e) => setDraft(prev => ({ ...prev, storeSection: { ...prev.storeSection, stationText: e.target.value } }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                value={draft.storeSection.landmarkText}
                placeholder="Landmark"
                onChange={(e) => setDraft(prev => ({ ...prev, storeSection: { ...prev.storeSection, landmarkText: e.target.value } }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                value={brandDraft.timings || ''}
                placeholder="Store Timings"
                onChange={(e) => setBrandDraft({ ...brandDraft, timings: e.target.value })}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 6: BULK QUOTE, FOOTER & SUBSCRIBERS */}
      {subTab === 'bulkfooter' && (
        <div className="space-y-6 text-xs">
          {/* Bulk Section Editor */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Bulk Quote Calculator Content & Rates</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.bulkSection.badge}
                placeholder="Badge Text"
                onChange={(e) => setDraft(prev => ({ ...prev, bulkSection: { ...prev.bulkSection, badge: e.target.value } }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                value={draft.bulkSection.title}
                placeholder="Section Heading"
                onChange={(e) => setDraft(prev => ({ ...prev, bulkSection: { ...prev.bulkSection, title: e.target.value } }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <textarea
              rows={2}
              value={draft.bulkSection.subtitle}
              onChange={(e) => setDraft(prev => ({ ...prev, bulkSection: { ...prev.bulkSection, subtitle: e.target.value } }))}
              className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white resize-none"
            />

            <div className="space-y-2">
              <label className="block text-neutral-400 font-bold">Wholesale Estimator Garments & Base Prices (₹)</label>
              <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
                {draft.bulkSection.garments.map((g, idx) => (
                  <div key={`${g.name}-${idx}`} className="flex items-center gap-2 bg-[#0d1117] border border-neutral-800 p-2 rounded-xl">
                    <input
                      type="text"
                      value={g.name}
                      onChange={(e) => {
                        const next = [...draft.bulkSection.garments];
                        next[idx] = { ...next[idx], name: e.target.value };
                        setDraft(prev => ({ ...prev, bulkSection: { ...prev.bulkSection, garments: next } }));
                      }}
                      className="flex-1 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-white"
                    />
                    <input
                      type="text"
                      value={g.baseGsm}
                      onChange={(e) => {
                        const next = [...draft.bulkSection.garments];
                        next[idx] = { ...next[idx], baseGsm: e.target.value };
                        setDraft(prev => ({ ...prev, bulkSection: { ...prev.bulkSection, garments: next } }));
                      }}
                      className="w-40 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-neutral-300"
                    />
                    <input
                      type="number"
                      value={g.estPrice}
                      onChange={(e) => {
                        const next = [...draft.bulkSection.garments];
                        next[idx] = { ...next[idx], estPrice: Number(e.target.value) };
                        setDraft(prev => ({ ...prev, bulkSection: { ...prev.bulkSection, garments: next } }));
                      }}
                      className="w-20 bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-emerald-400 font-mono font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => setDraft(prev => ({
                        ...prev,
                        bulkSection: { ...prev.bulkSection, garments: prev.bulkSection.garments.filter((_, i) => i !== idx) }
                      }))}
                      className="text-neutral-500 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Garment Name"
                  value={newGarmentName}
                  onChange={(e) => setNewGarmentName(e.target.value)}
                  className="flex-1 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white"
                />
                <input
                  type="text"
                  placeholder="GSM Spec"
                  value={newGarmentGsm}
                  onChange={(e) => setNewGarmentGsm(e.target.value)}
                  className="w-40 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white"
                />
                <input
                  type="number"
                  placeholder="₹/pc"
                  value={newGarmentPrice}
                  onChange={(e) => setNewGarmentPrice(Number(e.target.value))}
                  className="w-24 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newGarmentName.trim()) return;
                    setDraft(prev => ({
                      ...prev,
                      bulkSection: {
                        ...prev.bulkSection,
                        garments: [...prev.bulkSection.garments, { name: newGarmentName.trim(), baseGsm: newGarmentGsm, estPrice: Number(newGarmentPrice) || 250 }]
                      }
                    }));
                    setNewGarmentName('');
                  }}
                  className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>
          </div>

          {/* Footer & Socials */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Footer Text, Social Media Links & Copyright</h3>
            <textarea
              rows={2}
              value={draft.footer.aboutText}
              onChange={(e) => setDraft(prev => ({ ...prev, footer: { ...prev.footer, aboutText: e.target.value } }))}
              className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white resize-none"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-neutral-400 mb-1">Facebook URL</label>
                <input
                  type="text"
                  value={draft.footer.facebookUrl}
                  onChange={(e) => setDraft(prev => ({ ...prev, footer: { ...prev.footer, facebookUrl: e.target.value } }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Instagram URL</label>
                <input
                  type="text"
                  value={draft.footer.instagramUrl}
                  onChange={(e) => setDraft(prev => ({ ...prev, footer: { ...prev.footer, instagramUrl: e.target.value } }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">YouTube URL</label>
                <input
                  type="text"
                  value={draft.footer.youtubeUrl}
                  onChange={(e) => setDraft(prev => ({ ...prev, footer: { ...prev.footer, youtubeUrl: e.target.value } }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.footer.newsletterDesc}
                placeholder="Newsletter description"
                onChange={(e) => setDraft(prev => ({ ...prev, footer: { ...prev.footer, newsletterDesc: e.target.value } }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
              <input
                type="text"
                value={draft.footer.copyrightText}
                placeholder="Copyright Line"
                onChange={(e) => setDraft(prev => ({ ...prev, footer: { ...prev.footer, copyrightText: e.target.value } }))}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            {/* Newsletter Subscribers List */}
            <div className="pt-3 border-t border-neutral-800">
              <h4 className="font-bold text-white flex items-center gap-1.5 mb-2">
                <Users className="w-3.5 h-3.5 text-sky-400" />
                <span>Collected Newsletter Subscribers ({subscribers.length})</span>
              </h4>
              {subscribers.length === 0 ? (
                <p className="text-neutral-500 text-[11px]">No newsletter signups logged yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {subscribers.map((s, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-[#0d1117] border border-neutral-800 rounded-lg font-mono text-[11px] text-neutral-200">
                      {s.email} ({s.date})
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB: PRODUCT CUSTOMIZER, COLORS & 9-TIER PRICE LIST */}
      {subTab === 'customizer' && (
        <div className="space-y-6 text-xs">
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Product Modal Header, Promo Strip & Badges</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-400 mb-1">Modal Top Promo Strip</label>
                <input
                  type="text"
                  value={draft.productModal.promoStripText}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    productModal: { ...prev.productModal, promoStripText: e.target.value }
                  }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Eyebrow Subheader</label>
                <input
                  type="text"
                  value={draft.productModal.subheaderEyebrow}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    productModal: { ...prev.productModal, subheaderEyebrow: e.target.value }
                  }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Reviews Display Text</label>
                <input
                  type="text"
                  value={draft.productModal.ratingText}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    productModal: { ...prev.productModal, ratingText: e.target.value }
                  }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Delivered Orders Badge Text</label>
                <input
                  type="text"
                  value={draft.productModal.deliveredText}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    productModal: { ...prev.productModal, deliveredText: e.target.value }
                  }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>
          </div>

          {/* 9-Tier Quantity Price List Editor */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Default Quantity-Wise Price List (9 Tiers)</h3>
              <p className="text-[11px] text-neutral-400">
                Applies to all products inside the Product Customizer unless overridden individually on a product
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {draft.productModal.defaultPriceTiers.map((tier, idx) => (
                <div key={idx} className="p-3 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-neutral-500 block">Tier Label</label>
                      <input
                        type="text"
                        value={tier.label}
                        onChange={(e) => {
                          const next = [...draft.productModal.defaultPriceTiers];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setDraft(prev => ({ ...prev, productModal: { ...prev.productModal, defaultPriceTiers: next } }));
                        }}
                        className="w-full bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-white font-bold"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] text-neutral-500 block">Discount Tag</label>
                      <input
                        type="text"
                        value={tier.discount}
                        onChange={(e) => {
                          const next = [...draft.productModal.defaultPriceTiers];
                          next[idx] = { ...next[idx], discount: e.target.value };
                          setDraft(prev => ({ ...prev, productModal: { ...prev.productModal, defaultPriceTiers: next } }));
                        }}
                        className="w-full bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-emerald-400 font-bold"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <div>
                      <label className="text-[10px] text-neutral-500 block">Min Qty</label>
                      <input
                        type="number"
                        value={tier.min}
                        onChange={(e) => {
                          const next = [...draft.productModal.defaultPriceTiers];
                          next[idx] = { ...next[idx], min: Number(e.target.value) };
                          setDraft(prev => ({ ...prev, productModal: { ...prev.productModal, defaultPriceTiers: next } }));
                        }}
                        className="w-full bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-neutral-500 block">Max Qty</label>
                      <input
                        type="number"
                        value={tier.max}
                        onChange={(e) => {
                          const next = [...draft.productModal.defaultPriceTiers];
                          next[idx] = { ...next[idx], max: Number(e.target.value) };
                          setDraft(prev => ({ ...prev, productModal: { ...prev.productModal, defaultPriceTiers: next } }));
                        }}
                        className="w-full bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-neutral-500 block">Price / Pc (₹)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={tier.pricePerPc}
                        onChange={(e) => {
                          const next = [...draft.productModal.defaultPriceTiers];
                          next[idx] = { ...next[idx], pricePerPc: Number(e.target.value) };
                          setDraft(prev => ({ ...prev, productModal: { ...prev.productModal, defaultPriceTiers: next } }));
                        }}
                        className="w-full bg-[#161b22] border border-neutral-700 rounded px-2 py-1 text-amber-400 font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Global Color Swatches Palette */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Customizer Color Swatches ({draft.productModal.defaultColors.length})</h3>
            <div className="flex flex-wrap gap-2">
              {draft.productModal.defaultColors.map((col, idx) => (
                <div key={`${col.name}-${idx}`} className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0d1117] border border-neutral-700 rounded-xl">
                  <span className="w-4 h-4 rounded-full border border-neutral-500" style={{ backgroundColor: col.hex }} />
                  <span className="text-white font-bold">{col.name}</span>
                  <button
                    type="button"
                    onClick={() => setDraft(prev => ({
                      ...prev,
                      productModal: {
                        ...prev.productModal,
                        defaultColors: prev.productModal.defaultColors.filter((_, i) => i !== idx)
                      }
                    }))}
                    className="text-neutral-500 hover:text-red-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800">
              <input
                type="text"
                placeholder="Color Name (e.g. Olive Green)"
                value={newModalColorName}
                onChange={(e) => setNewModalColorName(e.target.value)}
                className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white"
              />
              <input
                type="color"
                value={newModalColorHex}
                onChange={(e) => setNewModalColorHex(e.target.value)}
                className="w-10 h-8 bg-[#0d1117] border border-neutral-700 rounded-xl cursor-pointer"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newModalColorName.trim()) return;
                  setDraft(prev => ({
                    ...prev,
                    productModal: {
                      ...prev.productModal,
                      defaultColors: [...prev.productModal.defaultColors, { name: newModalColorName.trim(), hex: newModalColorHex }]
                    }
                  }));
                  setNewModalColorName('');
                }}
                className="px-3.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Color Option
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB: POLICY PAGES (PRIVACY, TERMS, REFUND, SHIPPING) */}
      {subTab === 'policies' && (
        <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-5 text-xs">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Footer Policy Pages Editor</h3>
            <p className="text-[11px] text-neutral-400">
              Edit the full content shown when customers click Privacy Policy, Terms & Conditions, Return & Refund, or Shipping Policy in the Footer
            </p>
          </div>

          <div className="space-y-4">
            {[
              { key: 'privacy', label: 'Privacy Policy Page' },
              { key: 'terms', label: 'Terms & Conditions Page' },
              { key: 'refund', label: 'Return & Refund Policy Page' },
              { key: 'shipping', label: 'Shipping Policy Page' }
            ].map(({ key, label }) => (
              <div key={key} className="p-4 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{label}</span>
                  <input
                    type="text"
                    value={draft.policies[key]?.title || ''}
                    onChange={(e) => setDraft(prev => ({
                      ...prev,
                      policies: {
                        ...prev.policies,
                        [key]: { ...prev.policies[key], title: e.target.value }
                      }
                    }))}
                    className="bg-[#161b22] border border-neutral-700 rounded-lg px-3 py-1 text-white font-bold"
                  />
                </div>
                <textarea
                  rows={5}
                  value={draft.policies[key]?.content || ''}
                  onChange={(e) => setDraft(prev => ({
                    ...prev,
                    policies: {
                      ...prev.policies,
                      [key]: { ...prev.policies[key], content: e.target.value }
                    }
                  }))}
                  className="w-full bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2 text-neutral-200 leading-relaxed"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB: COUPONS, CHECKOUT, ADMIN PASSWORD & BACKUP */}
      {subTab === 'checkout' && (
        <div className="space-y-6 text-xs">
          {/* Checkout & Coupons */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Tag className="w-4 h-4 text-emerald-400" />
              <span>Coupons, Shipping & Payment Methods</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-400 mb-1">Standard Shipping Fee (₹)</label>
                <input
                  type="number"
                  value={draft.checkout.shippingFee}
                  onChange={(e) => setDraft(prev => ({ ...prev, checkout: { ...prev.checkout, shippingFee: Number(e.target.value) } }))}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-neutral-400 mb-1">Free Shipping Above (₹)</label>
                <input
                  type="number"
                  value={brandDraft.freeShippingThreshold}
                  onChange={(e) => setBrandDraft({ ...brandDraft, freeShippingThreshold: Number(e.target.value) })}
                  className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center justify-between p-3 bg-[#0d1117] border border-neutral-800 rounded-xl cursor-pointer">
                <span className="font-bold text-white">Razorpay Online</span>
                <input
                  type="checkbox"
                  checked={draft.checkout.enableRazorpay !== false}
                  onChange={(e) => setDraft(prev => ({ ...prev, checkout: { ...prev.checkout, enableRazorpay: e.target.checked } }))}
                  className="w-4 h-4 accent-[#5c131d]"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-[#0d1117] border border-neutral-800 rounded-xl cursor-pointer">
                <span className="font-bold text-white">WhatsApp Checkout</span>
                <input
                  type="checkbox"
                  checked={draft.checkout.enableWhatsapp !== false}
                  onChange={(e) => setDraft(prev => ({ ...prev, checkout: { ...prev.checkout, enableWhatsapp: e.target.checked } }))}
                  className="w-4 h-4 accent-[#5c131d]"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-[#0d1117] border border-neutral-800 rounded-xl cursor-pointer">
                <span className="font-bold text-white">Cash on Delivery</span>
                <input
                  type="checkbox"
                  checked={draft.checkout.enableCod !== false}
                  onChange={(e) => setDraft(prev => ({ ...prev, checkout: { ...prev.checkout, enableCod: e.target.checked } }))}
                  className="w-4 h-4 accent-[#5c131d]"
                />
              </label>
            </div>

            {/* Active Promo Coupons */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <label className="block text-neutral-400 font-bold">Active Cart Promo Coupons</label>
              <div className="flex flex-wrap gap-2">
                {(draft.checkout.coupons || []).map((c, idx) => (
                  <span key={`${c.code}-${idx}`} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0d1117] border border-neutral-700 font-mono">
                    <strong className="text-emerald-400">{c.code}</strong>
                    <span className="text-neutral-300">({c.discount}% OFF)</span>
                    <button
                      type="button"
                      onClick={() => setDraft(prev => ({
                        ...prev,
                        checkout: { ...prev.checkout, coupons: prev.checkout.coupons.filter((_, i) => i !== idx) }
                      }))}
                      className="text-neutral-500 hover:text-red-400"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Coupon Code (e.g. FEST20)"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  className="bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-mono uppercase"
                />
                <input
                  type="number"
                  min={1}
                  max={90}
                  placeholder="Discount %"
                  value={newCouponDiscount}
                  onChange={(e) => setNewCouponDiscount(Number(e.target.value))}
                  className="w-28 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCouponCode.trim()) return;
                    setDraft(prev => ({
                      ...prev,
                      checkout: {
                        ...prev.checkout,
                        coupons: [...(prev.checkout.coupons || []), { code: newCouponCode.trim().toUpperCase(), discount: Number(newCouponDiscount) || 10 }]
                      }
                    }));
                    setNewCouponCode('');
                  }}
                  className="px-3.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Coupon
                </button>
              </div>
            </div>
          </div>

          {/* Admin Password & Backup/Restore */}
          <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Admin Passcode & Full Website Backup</h3>
            <div>
              <label className="block text-neutral-400 mb-1">Admin Portal Passcode</label>
              <input
                type="text"
                value={draft.adminPasscode}
                onChange={(e) => setDraft(prev => ({ ...prev, adminPasscode: e.target.value }))}
                className="w-full max-w-xs bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
              <span className="text-[11px] text-neutral-500 block mt-1">Click "Publish All Changes" to save your new admin passcode.</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-3 border-t border-neutral-800">
              <button
                type="button"
                onClick={handleExportFullBackup}
                className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl font-bold flex items-center gap-2 border border-neutral-700"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Export Full Website Backup (.json)</span>
              </button>

              <label className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl font-bold flex items-center gap-2 border border-neutral-700 cursor-pointer">
                <Upload className="w-4 h-4 text-emerald-400" />
                <span>Import Backup (.json)</span>
                <input type="file" accept="application/json" onChange={handleImportBackup} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all products, banners, settings, and website content to original defaults?')) {
                    onResetEverything();
                  }
                }}
                className="px-4 py-2.5 bg-red-950/70 hover:bg-red-900 text-red-300 rounded-xl font-bold flex items-center gap-2 border border-red-800/80"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Factory Reset Entire Website</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
