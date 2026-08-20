import React from 'react';
import {
  Clock,
  ShieldCheck,
  Award,
  PhoneCall,
  MessageSquare,
  Calendar,
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { BrandInfo, HighlightItem } from '../../types';

interface HeroSlideProps {
  slideData: {
    id: string;
    slideNumber: string;
    layoutType: string;
    primaryTitle: string;
    secondaryTitle: string;
    bodyContent: string;
    bgImage: string;
    highlights: HighlightItem[];
  };
  brand: BrandInfo;
  onNavigateToPricing: () => void;
  onOpenBooking: () => void;
}

export const HeroSlide: React.FC<HeroSlideProps> = ({
  slideData,
  brand,
  onNavigateToPricing,
  onOpenBooking,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#00D4FF]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#00D4FF]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#00D4FF]" />;
      case 'PhoneCall':
        return <PhoneCall className="w-5 h-5 text-[#00D4FF]" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-[#00D4FF]" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-[#00D4FF]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#00D4FF]" />;
    }
  };

  return (
    <section
      id="slide-1"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic Background with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={slideData.bgImage}
          alt="Dịch vụ điện lạnh Hà Nội 24/7"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Luminous Gradient & Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/95 via-[#0B1528]/85 to-[#030712]/90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,212,255,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,82,255,0.2),transparent_50%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Slide Indicator Badge */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-tech-pulse"></span>
            <span>SLIDE {slideData.slideNumber} • {slideData.layoutType}</span>
          </div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#0052FF]/30 border border-[#00D4FF]/40 text-[#00D4FF] text-xs font-bold">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Phục Vụ Siêu Tốc 15-30P</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="max-w-4xl mb-10">
          <h1
            id="hero-primary-title"
            style={{ fontFamily: 'Times New Roman, serif' }}
            className="font-title font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight uppercase leading-[1.12] mb-5 drop-shadow-sm"
          >
            {slideData.primaryTitle}
          </h1>

          <p className="text-lg sm:text-xl font-medium text-slate-300 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-gradient-to-r from-[#0052FF] to-[#00D4FF] inline-block"></span>
            <span className="text-[#00D4FF] font-semibold">{slideData.secondaryTitle}</span>
            <span>• Thợ trực sẵn sàng tại tất cả quận huyện Hà Nội</span>
          </p>
        </div>

        {/* Interactive CTA Buttons */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-14">
          <a
            id="hero-call-primary"
            href={`tel:${brand.hotlines[0]}`}
            className="inline-flex items-center space-x-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#0052FF] to-[#0047E0] hover:from-[#0047E0] hover:to-[#0052FF] text-white font-bold text-base shadow-xl shadow-blue-500/25 border border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <PhoneCall className="w-5 h-5 animate-bounce" />
            <span>Gọi Hotline: {brand.hotlines[0]}</span>
          </a>

          <a
            id="hero-zalo-cta"
            href={`https://zalo.me/${brand.zalo}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-base backdrop-blur-md border border-white/20 transition-all duration-300 hover:border-[#00D4FF]"
          >
            <MessageSquare className="w-5 h-5 text-[#00D4FF]" />
            <span>Zalo: {brand.zalo}</span>
          </a>

          <button
            id="hero-book-modal-btn"
            onClick={onOpenBooking}
            className="inline-flex items-center space-x-2 px-5 py-4 rounded-2xl bg-[#00D4FF]/20 hover:bg-[#00D4FF]/30 text-[#00D4FF] font-bold text-base border border-[#00D4FF]/40 backdrop-blur-md transition-all duration-300"
          >
            <span>Đặt Thợ Đến Ngay</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            id="hero-pricing-anchor"
            onClick={onNavigateToPricing}
            className="inline-flex items-center space-x-1.5 px-4 py-4 text-slate-400 hover:text-white font-semibold text-sm transition-colors"
          >
            <span>Xem Báo Giá Minh Bạch</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Key Highlights Grid (Luminous Glass Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {slideData.highlights.map((item, idx) => (
            <div
              key={idx}
              id={`hero-highlight-card-${idx}`}
              className="p-4 sm:p-5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-md border border-white/10 hover:border-[#00D4FF]/40 transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#0052FF]/40 to-[#00D4FF]/30 border border-white/10 text-white group-hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>
                <div>
                  <h2 className="font-title font-bold text-base text-white tracking-wide group-hover:text-[#00D4FF] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-normal mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
