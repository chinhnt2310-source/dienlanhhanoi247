import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Wind,
  Disc,
  Refrigerator,
  Flame,
  Tv,
  ShieldAlert,
  ArrowRight,
  PhoneCall,
  Wrench,
} from 'lucide-react';
import { DetailedSection, BrandInfo } from '../../types';

interface DetailedItemsSlideProps {
  slideData: {
    id: string;
    slideNumber: string;
    layoutType: string;
    primaryTitle: string;
    secondaryTitle: string;
    sections: DetailedSection[];
  };
  brand: BrandInfo;
  onOpenBooking: (serviceName?: string) => void;
}

export const DetailedItemsSlide: React.FC<DetailedItemsSlideProps> = ({
  slideData,
  brand,
  onOpenBooking,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(slideData.sections[0]?.id || 'item-1');

  const getSectionIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wind':
        return <Wind className="w-5 h-5 text-[#0052FF]" />;
      case 'Disc':
        return <Disc className="w-5 h-5 text-[#0052FF]" />;
      case 'Refrigerator':
        return <Refrigerator className="w-5 h-5 text-[#0052FF]" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-[#0052FF]" />;
      case 'Tv':
        return <Tv className="w-5 h-5 text-[#0052FF]" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-[#0052FF]" />;
      default:
        return <Wrench className="w-5 h-5 text-[#0052FF]" />;
    }
  };

  return (
    <section
      id="slide-4"
      className="relative py-20 lg:py-28 bg-[#F8F9FA] min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Split Dashboard Container */}
        <div className="luminous-card-static rounded-[24px] bg-white border border-[#0052FF]/10 p-6 lg:p-10 shadow-soft-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left 40% (Title, Summary, Sticky Nav) */}
            <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100 pb-8 lg:pb-0 lg:pr-8">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SLIDE {slideData.slideNumber} • {slideData.layoutType}</span>
                </div>

                <h2
                  id="detailed-items-title"
                  style={{ fontFamily: 'Times New Roman, serif' }}
                  className="font-title font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F172A] tracking-tight uppercase leading-tight mb-3"
                >
                  {slideData.primaryTitle}
                </h2>

                <p className="text-sm sm:text-base text-[#64748B] font-medium mb-6">
                  {slideData.secondaryTitle}
                </p>

                {/* Section Quick Jump List */}
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Nhóm thiết bị tiếp nhận ({slideData.sections.length} chuyên mục)
                  </span>
                  {slideData.sections.map((sec, sIdx) => {
                    const isSelected = activeSectionId === sec.id;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => {
                          setActiveSectionId(sec.id);
                          const el = document.getElementById(`section-card-${sec.id}`);
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                          }
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-between group ${
                          isSelected
                            ? 'bg-[#0052FF] text-white shadow-md'
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className={`text-xs font-mono font-bold ${isSelected ? 'text-white' : 'text-[#0052FF]'}`}>
                            0{sIdx + 1}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </div>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-1 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Fast Contact Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-[#0A1128] text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#00D4FF] uppercase tracking-wider">Cần hỗ trợ gấp?</span>
                  <span className="text-[11px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">15-30P</span>
                </div>
                <p className="text-xs text-slate-300 mb-3">
                  Thợ đến ngay tận nhà kiểm tra miễn phí, báo đúng giá niêm yết.
                </p>
                <div className="flex gap-2">
                  <a
                    href={`tel:${brand.hotlines[0]}`}
                    className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-[#0052FF] text-white text-xs font-bold shadow hover:bg-[#0047E0] transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{brand.hotlines[0]}</span>
                  </a>
                  <button
                    onClick={() => onOpenBooking()}
                    className="px-3 py-2 rounded-xl bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors"
                  >
                    Đặt hẹn
                  </button>
                </div>
              </div>
            </div>

            {/* Right 60% (Scrollable 30 Checkpoints & Detailed Cards) */}
            <div className="lg:col-span-7 max-h-[640px] overflow-y-auto pr-2 custom-scrollbar space-y-5">
              {slideData.sections.map((sec, sIdx) => {
                const isActive = activeSectionId === sec.id;
                return (
                  <div
                    key={sec.id}
                    id={`section-card-${sec.id}`}
                    className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'border-[#0052FF]/30 bg-blue-50/30 shadow-sm'
                        : 'border-slate-200/70 bg-slate-50/50 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-xl bg-[#0052FF]/10 flex items-center justify-center text-[#0052FF]">
                          {getSectionIcon(sec.icon)}
                        </div>
                        <h3
                          style={{ fontFamily: 'Times New Roman, serif' }}
                          className="font-title font-extrabold text-base sm:text-lg text-[#0F172A] uppercase"
                        >
                          {sec.title}
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-slate-400 font-mono">
                        {sec.items.length} hạng mục
                      </span>
                    </div>

                    {/* 5 Checkmarks for this category */}
                    <div className="space-y-2.5">
                      {sec.items.map((itemText, iIdx) => (
                        <div
                          key={iIdx}
                          className="flex items-start space-x-3 p-2.5 rounded-xl bg-white border border-slate-100 text-xs sm:text-sm text-[#334155] shadow-2xs hover:border-[#0052FF]/20 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0 mt-0.5" />
                          <span className="font-medium leading-relaxed">{itemText}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Bảo hành dài hạn 3-12 tháng</span>
                      <button
                        onClick={() => onOpenBooking(sec.title)}
                        className="text-xs font-bold text-[#0052FF] hover:underline inline-flex items-center space-x-1"
                      >
                        <span>Đặt sửa mục này</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
