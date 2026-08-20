import React from 'react';
import { CheckCircle2, ChevronRight, Sparkles, ArrowUpRight } from 'lucide-react';
import { ServiceCategory } from '../../types';

interface ServicesBentoSlideProps {
  slideData: {
    id: string;
    slideNumber: string;
    layoutType: string;
    primaryTitle: string;
    secondaryTitle: string;
    categories: ServiceCategory[];
  };
  onSelectCategory?: (id: string) => void;
  onOpenBooking: () => void;
}

export const ServicesBentoSlide: React.FC<ServicesBentoSlideProps> = ({
  slideData,
  onSelectCategory,
  onOpenBooking,
}) => {
  return (
    <section
      id="slide-2"
      className="relative py-20 lg:py-28 bg-[#F8F9FA] min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SLIDE {slideData.slideNumber} • {slideData.layoutType}</span>
            </div>
            <h2
              id="services-section-title"
              style={{ fontFamily: 'Times New Roman, serif', fontSize: '33px' }}
              className="font-title font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#0F172A] tracking-tight uppercase leading-tight"
            >
              {slideData.primaryTitle}
            </h2>
            <p className="text-base sm:text-lg text-[#64748B] font-medium mt-2">
              {slideData.secondaryTitle} • Cam kết 100% linh kiện chính hãng, thợ tay nghề cao
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              id="services-book-cta"
              onClick={onOpenBooking}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0047E0] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-cyan-500/25 transition-all"
            >
              <span>Yêu Cầu Sửa Chữa</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-5 lg:gap-6">
          {slideData.categories.map((cat, index) => {
            const isFeatured = cat.id === 'ac';
            const isFullWidth = cat.id === 'other';

            return (
              <div
                key={cat.id}
                id={`bento-card-${cat.id}`}
                className={`${cat.bentoSpan} luminous-card rounded-[20px] p-6 lg:p-7 relative overflow-hidden flex flex-col justify-between group cursor-pointer`}
                onClick={() => {
                  if (onSelectCategory) onSelectCategory(cat.id);
                  onOpenBooking();
                }}
              >
                {/* Subtle Ambient Card Glow on Top Corner */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#00D4FF]/10 to-transparent rounded-bl-full pointer-events-none transition-opacity duration-300 group-hover:opacity-100"></div>

                <div>
                  {/* Top Meta: Badge & ID */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#0052FF]/10 text-[#0052FF] border border-[#0052FF]/15">
                      {cat.badge}
                    </span>
                    <div className="flex items-center space-x-1 text-slate-400 group-hover:text-[#0052FF] transition-colors">
                      <span className="text-xs font-bold font-mono">0{index + 1}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    style={{ fontFamily: 'Times New Roman, serif' }}
                    className="font-title font-extrabold text-lg sm:text-xl text-[#0F172A] tracking-tight uppercase group-hover:text-[#0052FF] transition-colors mb-1"
                  >
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] font-medium mb-5">
                    {cat.subtitle}
                  </p>

                  {/* Visual & Content Split for Large vs Regular Cards */}
                  {isFeatured ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <ul className="space-y-2.5">
                        {cat.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#334155]">
                            <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0 mt-0.5" />
                            <span className="leading-relaxed font-medium">{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="relative h-44 sm:h-52 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/50 p-3 flex items-center justify-center border border-slate-100 group-hover:border-[#00D4FF]/30 transition-colors">
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="max-h-full object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ) : isFullWidth ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {cat.bullets.map((b, bIdx) => (
                        <div
                          key={bIdx}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#0052FF]/30 flex items-start space-x-2.5 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-medium text-[#334155] leading-relaxed">
                            {b}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div>
                      {/* Image Preview */}
                      <div className="h-36 sm:h-40 rounded-xl bg-slate-50/80 mb-4 p-2 flex items-center justify-center border border-slate-100 group-hover:border-[#00D4FF]/30 transition-colors">
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="max-h-full object-contain filter drop-shadow group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>

                      {/* Bullet list */}
                      <ul className="space-y-2">
                        {cat.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2 text-xs text-[#334155]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0052FF] shrink-0 mt-0.5" />
                            <span className="leading-relaxed font-medium">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card Action Link */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0052FF]">
                  <span>Gọi thợ kiểm tra miễn phí</span>
                  <span className="text-[#64748B] font-medium text-[11px]">Đến sau 15-30P</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
