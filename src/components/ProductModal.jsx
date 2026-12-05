import React, { useState, useEffect } from 'react';
import { 
  X, Star, ShoppingBag, MessageCircle, Upload, Mic, CheckCircle2, 
  ArrowRight, ShieldCheck, ChevronRight, Play, Info, Plus, Minus, FileText
} from 'lucide-react';
import { DEFAULT_BRAND_INFO } from '../data/products';

export default function ProductModal({ product, onClose, onAddToCart, onOpenCart, brandInfo }) {
  if (!product) return null;
  const brand = brandInfo || DEFAULT_BRAND_INFO;

  // 15 Vibrant color options matching Screenshot 2
  const COLOR_OPTIONS = [
    { name: "Black", hex: "#111827", preview: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&auto=format&fit=crop&q=80" },
    { name: "Navy", hex: "#1e3a8a", preview: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&auto=format&fit=crop&q=80" },
    { name: "Red", hex: "#dc2626", preview: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300&auto=format&fit=crop&q=80" },
    { name: "Gray", hex: "#9ca3af", preview: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&auto=format&fit=crop&q=80" },
    { name: "White", hex: "#ffffff", preview: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&auto=format&fit=crop&q=80" },
    { name: "Maroon", hex: "#881337", preview: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&auto=format&fit=crop&q=80" },
    { name: "Royal Blue", hex: "#2563eb", preview: "https://images.unsplash.com/photo-1625910513413-7ec224f8e916?w=300&auto=format&fit=crop&q=80" },
    { name: "Orange", hex: "#ea580c", preview: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&auto=format&fit=crop&q=80" },
    { name: "Purple", hex: "#9333ea", preview: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&auto=format&fit=crop&q=80" },
    { name: "Pink", hex: "#f472b6", preview: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300&auto=format&fit=crop&q=80" },
    { name: "Yellow", hex: "#eab308", preview: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&auto=format&fit=crop&q=80" },
    { name: "Sky Blue", hex: "#38bdf8", preview: "https://images.unsplash.com/photo-1625910513413-7ec224f8e916?w=300&auto=format&fit=crop&q=80" },
    { name: "Dark Green", hex: "#14532d", preview: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&auto=format&fit=crop&q=80" },
    { name: "Lime", hex: "#84cc16", preview: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&auto=format&fit=crop&q=80" },
    { name: "Green", hex: "#16a34a", preview: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&auto=format&fit=crop&q=80" }
  ];

  // Exact Quantity Tiers from Screenshot 3
  const PRICE_TIERS = [
    { label: "2 pcs", min: 2, max: 2, pricePerPc: 724.50, discount: "Base" },
    { label: "3-5 pcs", min: 3, max: 5, pricePerPc: 640.00, discount: "12% less" },
    { label: "6-10 pcs", min: 6, max: 10, pricePerPc: 549.00, discount: "24% less" },
    { label: "11-14 pcs", min: 11, max: 14, pricePerPc: 530.00, discount: "27% less" },
    { label: "15-19 pcs", min: 15, max: 19, pricePerPc: 520.00, discount: "28% less" },
    { label: "20-29 pcs", min: 20, max: 29, pricePerPc: 494.00, discount: "32% less" },
    { label: "30-49 pcs", min: 30, max: 49, pricePerPc: 470.00, discount: "35% less" },
    { label: "50-75 pcs", min: 50, max: 75, pricePerPc: 440.00, discount: "39% less" },
    { label: "76-100 pcs", min: 76, max: 100, pricePerPc: 410.00, discount: "43% less" },
  ];

  const SIZES = [
    { label: "S (36)", key: "S" },
    { label: "M (38)", key: "M" },
    { label: "L (40)", key: "L" },
    { label: "XL (42)", key: "XL" },
    { label: "2XL (44)", key: "2XL" },
    { label: "3XL (46)", key: "3XL" },
    { label: "4XL (48)", key: "4XL" }
  ];

  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);
  const [totalQuantity, setTotalQuantity] = useState(2);
  const [sizeDistribution, setSizeDistribution] = useState({ S: 0, M: 2, L: 0, XL: 0, "2XL": 0, "3XL": 0, "4XL": 0 });
  const [uploadedLogo, setUploadedLogo] = useState(null);
  const [voiceNoteText, setVoiceNoteText] = useState("");
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  // Calculate Active Price Tier
  const activeTier = PRICE_TIERS.find(t => totalQuantity >= t.min && totalQuantity <= t.max) || PRICE_TIERS[PRICE_TIERS.length - 1];
  const unitPrice = activeTier.pricePerPc;
  const totalPrice = Math.round(unitPrice * totalQuantity);

  // Next tier upsell computation
  const activeTierIndex = PRICE_TIERS.indexOf(activeTier);
  const nextTier = activeTierIndex < PRICE_TIERS.length - 1 ? PRICE_TIERS[activeTierIndex + 1] : null;
  const pcsToNextTier = nextTier ? nextTier.min - totalQuantity : 0;
  const savingsPerPc = nextTier ? (unitPrice - nextTier.pricePerPc).toFixed(2) : 0;

  // Track distributed sizes sum
  const totalSizesAssigned = Object.values(sizeDistribution).reduce((a, b) => a + b, 0);

  const handleSizeChange = (sizeKey, delta) => {
    const currentVal = sizeDistribution[sizeKey] || 0;
    const newVal = Math.max(0, currentVal + delta);
    setSizeDistribution(prev => ({ ...prev, [sizeKey]: newVal }));
  };

  const handleApplyNextTier = () => {
    if (nextTier) {
      setTotalQuantity(nextTier.min);
      // Auto assign to M
      setSizeDistribution(prev => ({ ...prev, M: nextTier.min }));
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedLogo(file.name);
    }
  };

  const handleAddToCart = () => {
    const breakdownStr = Object.entries(sizeDistribution)
      .filter(([_, q]) => q > 0)
      .map(([s, q]) => `${s}: ${q}`)
      .join(', ') || `Standard Size (x${totalQuantity})`;

    onAddToCart({
      ...product,
      price: unitPrice,
      quantity: totalQuantity,
      selectedColor: selectedColor.name,
      selectedSize: breakdownStr,
      uploadedLogo: uploadedLogo,
      instructions: voiceNoteText
    });

    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
      onClose();
    }, 1000);
  };

  const handleWhatsAppBuy = () => {
    const breakdownStr = Object.entries(sizeDistribution)
      .filter(([_, q]) => q > 0)
      .map(([s, q]) => `${s} (x${q})`)
      .join(', ') || `All M (x${totalQuantity})`;

    const text = encodeURIComponent(
      `Hello Cilck Clothing! 🧵\n` +
      `I want to order custom apparel from ${BRAND_INFO.domain}:\n\n` +
      `• *Product:* ${product.name}\n` +
      `• *Color:* ${selectedColor.name}\n` +
      `• *Quantity:* ${totalQuantity} pcs\n` +
      `• *Rate:* ₹${unitPrice}/pc (Tier: ${activeTier.discount})\n` +
      `• *Total:* ₹${totalPrice.toLocaleString('en-IN')}\n` +
      `• *Size Breakdown:* ${breakdownStr}\n` +
      (uploadedLogo ? `• *Logo:* ${uploadedLogo} (Will upload on chat)\n` : '') +
      (voiceNoteText ? `• *Special Instructions:* ${voiceNoteText}\n` : '') +
      `\nPlease confirm digital mockup and payment details.`
    );
    window.open(`https://wa.me/${brand.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      {/* Main Modal Container */}
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden my-6 border border-neutral-200 text-neutral-900"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header Notice Strip */}
        <div className="bg-[#5c131d] text-white px-4 py-2 text-xs flex items-center justify-between font-mono">
          <span className="flex items-center gap-1.5 font-bold">
            🎁 Get Extra 12% OFF • Code: <strong>FIRSTORDER</strong>
          </span>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6 max-h-[85vh] overflow-y-auto pb-24">
          
          {/* SECTION 1: Product Title & Hero Mockup (Screenshot 1) */}
          <div className="space-y-3">
            
            {/* Title & Reviews */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5c131d] font-bold block">
                CUSTOMIZED PRINTED APPAREL WITH YOUR COMPANY LOGO
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight mt-1">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 mt-2 text-xs">
                <div className="flex items-center text-amber-500 font-bold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1.5 text-neutral-800">4.9 (1,012 Reviews)</span>
                </div>
                <span className="text-neutral-400">•</span>
                <span className="text-emerald-700 font-semibold font-mono text-[11px]">
                  12,240+ Orders Delivered
                </span>
              </div>
            </div>

            {/* Mockup Canvas */}
            <div className="relative aspect-[16/10] bg-[#fbfbfb] border border-neutral-200 rounded-2xl p-4 flex items-center justify-center overflow-hidden">
              <div className="flex items-center justify-center gap-6 w-full">
                {/* Front */}
                <div 
                  className="w-36 h-44 rounded-xl shadow-md border border-neutral-300 flex flex-col items-center justify-center text-center p-2 relative transition-all"
                  style={{ backgroundColor: selectedColor.hex }}
                >
                  <span className="text-[9px] font-mono uppercase text-white/70 absolute top-2">FRONT VIEW</span>
                  <div className="border border-dashed border-white/60 px-2 py-1.5 rounded text-[8px] text-white font-mono uppercase tracking-wider bg-black/20">
                    YOUR LOGO HERE
                  </div>
                </div>

                {/* Back */}
                <div 
                  className="w-36 h-44 rounded-xl shadow-md border border-neutral-300 flex flex-col items-center justify-center text-center p-2 relative transition-all"
                  style={{ backgroundColor: selectedColor.hex }}
                >
                  <span className="text-[9px] font-mono uppercase text-white/70 absolute top-2">BACK VIEW</span>
                  <div className="border border-dashed border-white/60 px-2 py-2 rounded text-[8px] text-white font-mono uppercase tracking-wider bg-black/20">
                    YOUR DESIGN HERE
                  </div>
                </div>
              </div>

              {/* Collar zoom callout */}
              <div className="absolute bottom-3 left-3 bg-white/95 border border-neutral-300 rounded-lg p-1.5 shadow-sm text-[9px] font-mono">
                <span className="text-neutral-500 block">Collar & Fabric:</span>
                <strong className="text-neutral-900">{product.gsm}</strong>
              </div>
            </div>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl sm:text-3xl font-black text-neutral-900 font-sans">
                ₹{totalPrice.toLocaleString('en-IN')}.00
              </span>
              <span className="text-sm text-neutral-400 line-through">
                ₹{Math.round(totalPrice * 1.25).toLocaleString('en-IN')}.00
              </span>
              <span className="bg-[#5c131d] text-white font-bold text-xs px-2.5 py-0.5 rounded-full uppercase">
                {activeTier.discount === 'Base' ? 'SAVE 11%' : `${activeTier.discount}`}
              </span>
              <span className="text-[11px] text-neutral-500 font-mono ml-auto">Inclusive of All Taxes</span>
            </div>
          </div>

          {/* SECTION 2: Select Colour (Screenshot 2) */}
          <div className="space-y-3 pt-3 border-t border-neutral-200">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                Select Colour:
              </label>
              <span className="text-xs font-bold text-white bg-black px-3 py-1 rounded-full font-mono">
                {selectedColor.name}
              </span>
            </div>

            {/* 15 Color Options Grid matching Screenshot 2 */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
              {COLOR_OPTIONS.map((col) => {
                const isSelected = selectedColor.name === col.name;

                return (
                  <button
                    key={col.name}
                    type="button"
                    onClick={() => setSelectedColor(col)}
                    className={`flex flex-col items-center p-2 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-[#ea580c] ring-2 ring-[#ea580c]/30 bg-orange-50/40'
                        : 'border-neutral-200 hover:border-neutral-400 bg-white'
                    }`}
                  >
                    <div className="relative w-8 h-8 rounded-full shadow-inner border border-black/20 flex items-center justify-center" style={{ backgroundColor: col.hex }}>
                      {isSelected && <span className="text-white text-xs font-bold">✓</span>}
                    </div>
                    <span className="text-[10px] font-bold text-neutral-700 mt-1 line-clamp-1">
                      {col.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECTION 3: Quantity & Quantity-Wise Price List (Screenshot 3 - Client Priority!) */}
          <div className="space-y-4 pt-3 border-t border-neutral-200">
            
            {/* Quantity Counter */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-800 block">
                  Quantity
                </label>
                <span className="text-[11px] text-neutral-500 font-mono">
                  ₹{unitPrice.toFixed(2)} per piece • ₹{totalPrice.toLocaleString('en-IN')} total
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-[#ea580c] text-white text-xs font-bold px-2 py-0.5 rounded font-mono">
                  {totalQuantity} pcs
                </span>
                <div className="flex items-center border border-neutral-300 rounded-xl bg-neutral-50 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setTotalQuantity(Math.max(2, totalQuantity - 1))}
                    className="px-3 py-1.5 text-neutral-600 hover:bg-neutral-200 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-xs font-bold font-mono text-neutral-900">
                    {totalQuantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTotalQuantity(totalQuantity + 1)}
                    className="px-3 py-1.5 text-neutral-600 hover:bg-neutral-200 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* QUANTITY-WISE PRICE LIST 9-GRID (Exact Screenshot 3) */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold block">
                QUANTITY-WISE PRICE LIST
              </span>

              <div className="grid grid-cols-3 gap-2">
                {PRICE_TIERS.map((tier) => {
                  const isActive = activeTier.label === tier.label;

                  return (
                    <div
                      key={tier.label}
                      onClick={() => setTotalQuantity(tier.min)}
                      className={`cursor-pointer p-2.5 rounded-xl border text-center transition-all ${
                        isActive
                          ? 'border-[#ea580c] bg-orange-50/70 shadow-sm ring-1 ring-[#ea580c]'
                          : 'border-neutral-200 hover:border-neutral-300 bg-white'
                      }`}
                    >
                      <span className="text-[10px] text-neutral-600 block font-bold">{tier.label}</span>
                      <p className="text-sm font-black text-neutral-900 font-mono my-0.5">
                        ₹{tier.pricePerPc.toFixed(2).replace('.00', '')}
                      </p>
                      <span className={`text-[9px] font-bold ${isActive ? 'text-emerald-700' : 'text-neutral-500'}`}>
                        {tier.discount}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DYNAMIC NEXT TIER SAVINGS CARD (Exact Screenshot 3) */}
            {nextTier && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-emerald-950 font-bold">
                    Add {pcsToNextTier} more piece ⟶ pay ₹{nextTier.pricePerPc}/pc
                  </p>
                  <span className="text-[11px] text-emerald-700">
                    Save ₹{savingsPerPc} on every piece!
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleApplyNextTier}
                  className="px-4 py-2 bg-[#1b7a42] hover:bg-[#156335] text-white text-xs font-bold rounded-xl shrink-0 transition-colors shadow-sm"
                >
                  Make it {nextTier.min}
                </button>
              </div>
            )}

          </div>

          {/* SECTION 4: Logo Upload & Instant Preview (Screenshot 4) */}
          <div className="space-y-3 pt-3 border-t border-neutral-200">
            <div className="bg-[#ea580c] text-white p-3.5 rounded-2xl text-center shadow-md">
              <h4 className="font-bold text-sm">Design Your Apparel</h4>
              <p className="text-xs text-orange-100 mt-0.5">Upload logo & preview instantly</p>
            </div>

            {/* Logo Upload Box */}
            <label className="border-2 border-dashed border-neutral-300 hover:border-neutral-500 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-neutral-50/60">
              <input type="file" accept="image/*,.pdf,.ai" onChange={handleLogoUpload} className="hidden" />
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                <Upload className="w-5 h-5" />
              </div>
              <strong className="text-xs text-neutral-900 block">
                {uploadedLogo ? `Uploaded: ${uploadedLogo} ✓` : "⬆️ Just Upload Your Logo"}
              </strong>
              <span className="text-[11px] text-neutral-500 mt-0.5">
                Our team will design & share 3D preview for your approval
              </span>
            </label>
          </div>

          {/* SECTION 5: Multi-Size Counter Distribution (Screenshot 4 & 5) */}
          <div className="space-y-3 pt-3 border-t border-neutral-200">
            <div className="flex justify-between items-center">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  T-Shirt Sizes
                </label>
                <span className="text-[11px] text-neutral-500 ml-2 font-mono">
                  {totalSizesAssigned}/{totalQuantity} Selected
                </span>
              </div>
              <span className="text-xs text-[#5c131d] font-bold underline cursor-pointer">
                📏 Size chart
              </span>
            </div>

            {/* 7 Size Counters Grid matching Screenshot 4 & 5 */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {SIZES.map((sz) => {
                const count = sizeDistribution[sz.key] || 0;

                return (
                  <div key={sz.key} className="bg-neutral-50 border border-neutral-200 rounded-xl p-2.5 text-center space-y-1.5">
                    <span className="text-[11px] font-bold text-neutral-800 block font-mono">{sz.label}</span>
                    <div className="flex items-center justify-between border border-neutral-300 rounded-lg bg-white overflow-hidden text-xs">
                      <button
                        type="button"
                        onClick={() => handleSizeChange(sz.key, -1)}
                        className="px-2 py-1 text-neutral-500 hover:bg-neutral-100"
                      >
                        -
                      </button>
                      <span className="font-bold font-mono text-neutral-900">{count}</span>
                      <button
                        type="button"
                        onClick={() => handleSizeChange(sz.key, +1)}
                        className="px-2 py-1 text-neutral-500 hover:bg-neutral-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {totalSizesAssigned < totalQuantity && (
              <p className="text-[11px] text-amber-700 bg-amber-50 p-2 rounded-lg font-medium">
                ⚠️ Choose sizes for {totalQuantity - totalSizesAssigned} more pieces to complete distribution.
              </p>
            )}
          </div>

          {/* SECTION 6: Voice Note / Audio Instruction Box (Screenshot 5 & 6) */}
          <div className="space-y-2 pt-3 border-t border-neutral-200">
            <div 
              onClick={() => setShowVoiceInput(!showVoiceInput)}
              className="bg-neutral-50 border border-neutral-200 hover:border-neutral-300 p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-sm">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs text-neutral-900 block">Record a voice note / Add Instructions</strong>
                  <span className="text-[10px] text-neutral-500">Optional • Placement details, logo sizing, etc.</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </div>

            {showVoiceInput && (
              <textarea
                rows={2}
                placeholder="Type your design instructions or special request..."
                value={voiceNoteText}
                onChange={(e) => setVoiceNoteText(e.target.value)}
                className="w-full bg-white border border-neutral-300 rounded-xl p-3 text-xs text-neutral-900 focus:outline-none focus:border-black"
              />
            )}
          </div>

          {/* SECTION 7: Assurance Guarantee Notice (Screenshot 6) */}
          <div className="bg-[#fff7ed] border border-[#ffedd5] rounded-2xl p-4 space-y-2 text-xs text-neutral-800">
            <p className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>We'll Send Design for Approval</strong> After Order is Placed/Confirmed
              </span>
            </p>
            <p className="flex items-start gap-2 text-neutral-600 text-[11px]">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Don't have a logo? No problem!</strong> Place your order with text only — our team will create and share a custom design for you.
              </span>
            </p>
          </div>

          {/* SECTION 8: Real Customer Verified Photos (Screenshot 7) */}
          <div className="space-y-3 pt-3 border-t border-neutral-200">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                Verified Customer Looks
              </h4>
              <span className="text-[11px] text-neutral-500">1,012 Reviews</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="border border-neutral-200 rounded-xl overflow-hidden bg-neutral-50 p-2 space-y-1.5">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-200">
                  <img src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&auto=format&fit=crop&q=80" alt="Customer Review" className="w-full h-full object-cover" />
                </div>
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400" />)}
                </div>
                <p className="text-[11px] font-bold text-neutral-900">"Good looking & quality print"</p>
                <span className="text-[10px] text-emerald-700 font-mono">Shesh P. ✓ Verified</span>
              </div>

              <div className="border border-neutral-200 rounded-xl overflow-hidden bg-neutral-50 p-2 space-y-1.5">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-200">
                  <img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80" alt="Customer Review" className="w-full h-full object-cover" />
                </div>
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400" />)}
                </div>
                <p className="text-[11px] font-bold text-neutral-900">"Super fast Mumbai delivery 👍"</p>
                <span className="text-[10px] text-emerald-700 font-mono">Sameer V. ✓ Verified</span>
              </div>
            </div>
          </div>

        </div>

        {/* FIXED BOTTOM ACTION BAR (Screenshots 2-7) */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-200 px-4 py-3 shadow-2xl flex items-center justify-between gap-3 z-30">
          
          {/* Mini product snapshot */}
          <div className="hidden sm:flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg border border-neutral-300 flex items-center justify-center shadow-xs" style={{ backgroundColor: selectedColor.hex }}>
              <span className="text-[8px] text-white font-mono font-bold">CILCK</span>
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-900 line-clamp-1">
                {selectedColor.name} • {totalQuantity} pcs
              </p>
              <span className="text-sm font-black text-neutral-900 font-sans">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex-1 sm:flex-none flex items-center gap-2">
            
            {/* WhatsApp Quick Buy */}
            <button
              onClick={handleWhatsAppBuy}
              className="py-3 px-3.5 bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
              title="Order on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span className="hidden sm:inline">WhatsApp Buy</span>
            </button>

            {/* Add To Cart Button matching Screenshot 2-7 */}
            <button
              onClick={handleAddToCart}
              className="flex-1 sm:flex-none py-3 px-6 bg-[#ea580c] hover:bg-[#c2410c] text-white rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{addedToast ? "Added to Cart ✓" : `Add to cart • ₹${totalPrice.toLocaleString('en-IN')}`}</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
