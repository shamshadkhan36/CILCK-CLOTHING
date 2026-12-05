import React from 'react';
import { Gem, Shirt, Truck } from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from '../data/products';

const ICONS = [
  <Gem className="w-5 h-5 text-neutral-800" />,
  <Shirt className="w-5 h-5 text-neutral-800" />,
  <Truck className="w-5 h-5 text-neutral-800" />
];

export default function FeatureBar({ sectionData }) {
  const bgColor = sectionData?.bgColor || DEFAULT_SITE_CONFIG.featureBar.bgColor;
  const items = sectionData?.items?.length ? sectionData.items : DEFAULT_SITE_CONFIG.featureBar.items;

  return (
    <section
      className="text-white py-8 border-b border-neutral-800"
      style={{ backgroundColor: bgColor }}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {items.map((feat, i) => (
            <div key={i} className="flex items-center gap-4 px-2">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-md">
                {ICONS[i % ICONS.length]}
              </div>

              <div>
                <h4 className="font-sans font-black text-xs sm:text-sm tracking-wider uppercase text-white">
                  {feat.title}
                </h4>
                <p className="text-xs text-neutral-300 mt-0.5 leading-snug">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
