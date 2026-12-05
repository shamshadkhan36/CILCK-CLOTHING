import React, { useState } from 'react';
import { Upload, X, Plus, Trash2 } from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from '../../data/products';

const ALL_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];

export default function ProductFormModal({ initialProduct, onSave, onClose }) {
  const isEdit = Boolean(initialProduct);

  const [form, setForm] = useState(() => {
    if (initialProduct) {
      return {
        ...initialProduct,
        sizes: initialProduct.sizes?.length ? initialProduct.sizes : ['S', 'M', 'L', 'XL', '2XL'],
        colors: initialProduct.colors?.length ? initialProduct.colors : [{ name: 'Black', hex: '#111827' }],
        images: initialProduct.images?.length ? initialProduct.images : [''],
        mockupFrontColor: initialProduct.mockupFrontColor || '#1e3a5f',
        mockupBackColor: initialProduct.mockupBackColor || '#1e3a5f',
        collarZoomColor: initialProduct.collarZoomColor || '#1e3a5f',
        usePhotoPreview: Boolean(initialProduct.usePhotoPreview),
        useCustomColors: Boolean(initialProduct.useCustomColors),
        priceTiers: initialProduct.priceTiers || null
      };
    }
    return {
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
      colors: [{ name: 'Black', hex: '#111827' }, { name: 'Navy', hex: '#1e3a8a' }],
      mockupFrontColor: '#1e3a5f',
      mockupBackColor: '#1e3a5f',
      collarZoomColor: '#1e3a5f',
      usePhotoPreview: false
    };
  });

  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#111827');
  const [uploadError, setUploadError] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (file.size > 1.5 * 1024 * 1024) {
      setUploadError('Image exceeds 1.5 MB. Please use a compressed JPG/PNG/WebP or paste an image URL.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm(prev => ({ ...prev, images: [reader.result], usePhotoPreview: true }));
    };
    reader.readAsDataURL(file);
  };

  const toggleSize = (sz) => {
    setForm(prev => {
      const exists = prev.sizes.includes(sz);
      const next = exists ? prev.sizes.filter(s => s !== sz) : [...prev.sizes, sz];
      return { ...prev, sizes: next.length ? next : ['M'] };
    });
  };

  const handleAddColor = () => {
    if (!newColorName.trim()) return;
    setForm(prev => ({
      ...prev,
      colors: [...prev.colors, { name: newColorName.trim(), hex: newColorHex }]
    }));
    setNewColorName('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    onSave({
      ...form,
      id: isEdit ? form.id : `clk-custom-${Date.now().toString().slice(-4)}`,
      rating: form.rating || 5.0,
      reviewsCount: form.reviewsCount || 1,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice) || Math.round(Number(form.price) * 1.4),
      stock: Number(form.stock) || 0
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#161b22] border border-neutral-700 rounded-2xl w-full max-w-2xl p-6 space-y-4 max-h-[92vh] overflow-y-auto text-white">
        <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
          <h3 className="font-bold text-base text-white">
            {isEdit ? `Edit Product: ${form.name}` : 'Add New Product to Store'}
          </h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-white p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-neutral-400 mb-1">Product Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Customized Heavyweight French Terry Hoodie"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-neutral-400 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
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
              <label className="block text-neutral-400 mb-1">Card Top Subheader</label>
              <input
                type="text"
                value={form.subHeaderTitle || ''}
                onChange={(e) => setForm({ ...form, subHeaderTitle: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white uppercase"
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1">Pack / MOQ Badge</label>
              <input
                type="text"
                value={form.packBadge || ''}
                onChange={(e) => setForm({ ...form, packBadge: e.target.value })}
                placeholder="Pack Of 2"
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-neutral-400 mb-1">Selling Price (₹) *</label>
              <input
                type="number"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1">MRP / Original (₹)</label>
              <input
                type="number"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1">Available Stock</label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1">Promo Badge</label>
              <input
                type="text"
                value={form.badge || ''}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                placeholder="Bestseller"
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-neutral-400 mb-1">Fabric Pill</label>
              <input
                type="text"
                value={form.fabricPill || ''}
                onChange={(e) => setForm({ ...form, fabricPill: e.target.value })}
                placeholder="180 GSM COTTON"
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1">GSM / Fabric Spec</label>
              <input
                type="text"
                value={form.gsm || ''}
                onChange={(e) => setForm({ ...form, gsm: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1">Fit Style</label>
              <input
                type="text"
                value={form.fit || ''}
                onChange={(e) => setForm({ ...form, fit: e.target.value })}
                className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-neutral-400 mb-1">Product Description</label>
            <textarea
              rows={2}
              value={form.description || ''}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Fabric quality, printing options, ideal use case..."
              className="w-full bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-2 text-white resize-none"
            />
          </div>

          {/* Available Sizes */}
          <div>
            <label className="block text-neutral-400 mb-1.5">Available Sizes</label>
            <div className="flex flex-wrap gap-2">
              {ALL_SIZES.map((sz) => {
                const active = form.sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-3 py-1 rounded-lg font-mono font-bold border ${
                      active
                        ? 'bg-white text-black border-white'
                        : 'bg-[#0d1117] text-neutral-400 border-neutral-700'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Image + Card Preview Mode */}
          <div className="p-3.5 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-bold text-neutral-200">Product Image & Card Preview Style</span>
              <label className="flex items-center gap-2 text-[11px] text-neutral-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.usePhotoPreview}
                  onChange={(e) => setForm({ ...form, usePhotoPreview: e.target.checked })}
                  className="accent-[#5c131d]"
                />
                <span>Show Uploaded Photo instead of Front/Back Color Mockup on Card</span>
              </label>
            </div>

            {uploadError && <p className="text-red-400 text-[11px]">{uploadError}</p>}

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="https://... image URL"
                value={form.images[0] || ''}
                onChange={(e) => setForm({ ...form, images: [e.target.value] })}
                className="flex-1 bg-[#161b22] border border-neutral-700 rounded-xl px-3 py-2 text-white text-[11px]"
              />
              <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold cursor-pointer border border-neutral-700 shrink-0">
                <Upload className="w-3.5 h-3.5 text-rose-400" />
                <span>Upload Photo</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-800 rounded-lg px-2.5 py-1.5">
                <span className="text-[11px] text-neutral-400">Front Mockup</span>
                <input
                  type="color"
                  value={form.mockupFrontColor}
                  onChange={(e) => setForm({ ...form, mockupFrontColor: e.target.value })}
                  className="w-6 h-6 bg-transparent cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-800 rounded-lg px-2.5 py-1.5">
                <span className="text-[11px] text-neutral-400">Back Mockup</span>
                <input
                  type="color"
                  value={form.mockupBackColor}
                  onChange={(e) => setForm({ ...form, mockupBackColor: e.target.value })}
                  className="w-6 h-6 bg-transparent cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between bg-[#161b22] border border-neutral-800 rounded-lg px-2.5 py-1.5">
                <span className="text-[11px] text-neutral-400">Collar Zoom</span>
                <input
                  type="color"
                  value={form.collarZoomColor}
                  onChange={(e) => setForm({ ...form, collarZoomColor: e.target.value })}
                  className="w-6 h-6 bg-transparent cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Swatch Colors */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-neutral-400">Color Swatches</label>
              <label className="flex items-center gap-1.5 text-[11px] text-neutral-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.useCustomColors)}
                  onChange={(e) => setForm({ ...form, useCustomColors: e.target.checked })}
                  className="accent-[#5c131d]"
                />
                <span>Use only these colors inside Customizer Modal</span>
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.colors.map((c, idx) => (
                <span
                  key={`${c.name}-${idx}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0d1117] border border-neutral-700 text-[11px]"
                >
                  <span className="w-3 h-3 rounded-full border border-neutral-600" style={{ backgroundColor: c.hex }} />
                  <span>{c.name}</span>
                  <button
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, colors: prev.colors.filter((_, i) => i !== idx) }))}
                    className="text-neutral-500 hover:text-red-400 ml-1"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Color Name (e.g. Royal Blue)"
                value={newColorName}
                onChange={(e) => setNewColorName(e.target.value)}
                className="flex-1 bg-[#0d1117] border border-neutral-700 rounded-xl px-3 py-1.5 text-white"
              />
              <input
                type="color"
                value={newColorHex}
                onChange={(e) => setNewColorHex(e.target.value)}
                className="w-10 h-8 rounded bg-[#0d1117] border border-neutral-700 cursor-pointer"
              />
              <button
                type="button"
                onClick={handleAddColor}
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Per-Product 9-Tier Bulk Price List Override */}
          <div className="p-3.5 bg-[#0d1117] border border-neutral-800 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-bold text-neutral-200 block">Custom Quantity-Wise Price List (Optional)</span>
                <span className="text-[10px] text-neutral-400">Override site-wide bulk tiers for this specific product</span>
              </div>
              {form.priceTiers ? (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, priceTiers: null })}
                  className="text-red-400 hover:underline text-[11px] font-bold"
                >
                  Use Default Site Tiers
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setForm({
                    ...form,
                    priceTiers: DEFAULT_SITE_CONFIG.productModal.defaultPriceTiers.map(t => ({ ...t }))
                  })}
                  className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-[11px] font-bold"
                >
                  Customize 9-Tier Prices
                </button>
              )}
            </div>

            {form.priceTiers && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                {form.priceTiers.map((tier, idx) => (
                  <div key={idx} className="bg-[#161b22] border border-neutral-800 rounded-lg p-2 space-y-1">
                    <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                      <input
                        type="text"
                        value={tier.label}
                        onChange={(e) => {
                          const next = [...form.priceTiers];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, priceTiers: next });
                        }}
                        className="w-16 bg-transparent border-b border-neutral-700 text-white font-bold"
                      />
                      <input
                        type="text"
                        value={tier.discount}
                        onChange={(e) => {
                          const next = [...form.priceTiers];
                          next[idx] = { ...next[idx], discount: e.target.value };
                          setForm({ ...form, priceTiers: next });
                        }}
                        className="w-16 bg-transparent border-b border-neutral-700 text-emerald-400 text-right"
                      />
                    </div>
                    <input
                      type="number"
                      step="0.5"
                      value={tier.pricePerPc}
                      onChange={(e) => {
                        const next = [...form.priceTiers];
                        next[idx] = { ...next[idx], pricePerPc: Number(e.target.value) };
                        setForm({ ...form, priceTiers: next });
                      }}
                      className="w-full bg-[#0d1117] border border-neutral-700 rounded px-2 py-1 text-white font-mono font-bold"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-neutral-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-neutral-800 rounded-xl text-neutral-300 font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#5c131d] hover:bg-[#4a0f17] text-white rounded-xl font-bold"
            >
              {isEdit ? 'Save Product Changes' : 'Publish to Store'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
