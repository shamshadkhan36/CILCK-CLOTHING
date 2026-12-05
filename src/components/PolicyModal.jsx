import React from 'react';
import { X, ShieldCheck, MessageCircle } from 'lucide-react';
import { DEFAULT_BRAND_INFO, DEFAULT_SITE_CONFIG } from '../data/products';

export default function PolicyModal({ policyKey, policies, brandInfo, onClose }) {
  if (!policyKey) return null;

  const brand = brandInfo || DEFAULT_BRAND_INFO;
  const allPolicies = policies || DEFAULT_SITE_CONFIG.policies;
  const policy = allPolicies[policyKey] || DEFAULT_SITE_CONFIG.policies[policyKey];

  if (!policy) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden max-h-[88vh] flex flex-col text-neutral-900"
      >
        <div className="bg-[#182029] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="font-black text-base uppercase tracking-wide">{policy.title}</h2>
              <p className="text-[11px] text-neutral-300 font-mono">
                {brand.name} • GSTIN: {brand.gstNumber}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-4 text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
          {policy.content}
        </div>

        <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-neutral-500">
            Need help? Contact {brand.phone} ({brand.city || 'Mumbai'})
          </span>
          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(`Hi ${brand.name}, I have a question regarding your ${policy.title}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-xl font-bold flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp Support</span>
            </a>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-neutral-900 hover:bg-black text-white rounded-xl font-bold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
