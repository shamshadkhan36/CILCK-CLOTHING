import React from 'react';
import { DEFAULT_SITE_CONFIG } from '../data/products';

const FONT_STYLE_MAP = {
  'serif': 'font-serif font-bold text-base leading-tight text-center',
  'italic-black': 'font-black text-xl tracking-wider italic font-sans',
  'bold': 'font-bold text-xl tracking-tight font-sans',
  'lowercase-black': 'font-black text-xl lowercase font-sans',
  'lowercase-bold': 'font-bold text-xl lowercase font-sans'
};

export default function BrandsWorkedWith({ sectionData }) {
  const title = sectionData?.title || DEFAULT_SITE_CONFIG.brandsSection.title;
  const brands = sectionData?.items?.length ? sectionData.items : DEFAULT_SITE_CONFIG.brandsSection.items;

  return (
    <section className="py-10 bg-[#fafafa] border-b border-neutral-200/80">
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <h3 className="text-center font-sans text-sm sm:text-base font-extrabold text-neutral-800 uppercase tracking-widest mb-6">
          {title}
        </h3>

        {/* Brand Logos Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-5xl mx-auto items-center">
          {brands.map((b, i) => (
            <div
              key={b.id || i}
              className="bg-white border border-neutral-200/70 rounded-xl p-4 h-20 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-shadow"
            >
              <span
                className={FONT_STYLE_MAP[b.fontStyle] || 'font-bold text-lg font-sans text-center'}
                style={{ color: b.color || '#111827' }}
              >
                {b.name}
              </span>
              {b.sub && (
                <span className="text-[8px] font-mono tracking-wider text-neutral-500 uppercase mt-0.5 text-center">
                  {b.sub}
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
