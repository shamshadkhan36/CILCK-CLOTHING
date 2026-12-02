import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const THEME_OVERLAYS = {
  wine: {
    overlay: 'bg-gradient-to-r from-[#3b0b12]/90 via-[#5c131d]/75 to-black/35',
    badge: 'bg-yellow-400 text-neutral-950',
    title: 'text-white',
    subtitle: 'text-neutral-200',
    button: 'bg-white text-[#5c131d] hover:bg-neutral-100'
  },
  dark: {
    overlay: 'bg-gradient-to-r from-black/90 via-neutral-900/75 to-black/30',
    badge: 'bg-[#5c131d] text-white border border-white/20',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    button: 'bg-[#5c131d] text-white hover:bg-[#4a0f17]'
  },
  navy: {
    overlay: 'bg-gradient-to-r from-[#0f172a]/92 via-[#1e293b]/75 to-transparent',
    badge: 'bg-sky-400 text-slate-950',
    title: 'text-white',
    subtitle: 'text-slate-200',
    button: 'bg-white text-slate-950 hover:bg-slate-100'
  },
  clean: {
    overlay: 'bg-gradient-to-r from-white/95 via-white/80 to-white/20',
    badge: 'bg-[#5c131d] text-white',
    title: 'text-neutral-900',
    subtitle: 'text-neutral-700',
    button: 'bg-[#5c131d] text-white hover:bg-[#4a0f17]'
  }
};

export default function HomeBanner({ banner, onAction }) {
  if (!banner || !banner.enabled) return null;

  const theme = THEME_OVERLAYS[banner.theme] || THEME_OVERLAYS.wine;

  return (
    <section className="py-6 sm:py-8 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div
          onClick={!banner.showOverlayText && onAction ? () => onAction(banner.ctaAction) : undefined}
          className={`relative rounded-2xl overflow-hidden border border-neutral-200 shadow-lg ${
            !banner.showOverlayText ? 'cursor-pointer group' : ''
          }`}
        >
          {/* Banner Image */}
          <div className="relative w-full min-h-[220px] sm:min-h-[280px] lg:min-h-[320px] flex items-center">
            <img
              src={banner.image}
              alt={banner.title || 'Cilck Clothing Promotional Banner'}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {banner.showOverlayText && (
              <>
                <div className={`absolute inset-0 ${theme.overlay}`} />

                <div className="relative z-10 w-full px-6 py-8 sm:px-10 sm:py-10 lg:px-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-2xl space-y-3">
                    {banner.badge && (
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-black tracking-widest uppercase shadow-sm ${theme.badge}`}>
                        <Sparkles className="w-3 h-3" />
                        <span>{banner.badge}</span>
                      </span>
                    )}

                    {banner.title && (
                      <h2 className={`font-sans text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight ${theme.title}`}>
                        {banner.title}
                      </h2>
                    )}

                    {banner.subtitle && (
                      <p className={`text-xs sm:text-sm lg:text-base font-medium leading-relaxed ${theme.subtitle}`}>
                        {banner.subtitle}
                      </p>
                    )}
                  </div>

                  {banner.ctaText && (
                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() => onAction && onAction(banner.ctaAction)}
                        className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all shadow-lg hover:scale-[1.02] ${theme.button}`}
                      >
                        <span>{banner.ctaText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
