import React, { useState } from 'react';
import {
  Sparkles,
  MapPin,
  Clock,
  PhoneCall,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { GalleryItem, AreaInfo, BrandInfo } from '../../types';

interface GalleryCoverageSlideProps {
  slideData: {
    id: string;
    slideNumber: string;
    layoutType: string;
    primaryTitle: string;
    secondaryTitle: string;
    gallery: GalleryItem[];
    mapAsset: string;
    areas: AreaInfo;
  };
  brand: BrandInfo;
  onOpenBooking: () => void;
}

export const GalleryCoverageSlide: React.FC<GalleryCoverageSlideProps> = ({
  slideData,
  brand,
  onOpenBooking,
}) => {
  const [activeDistrict, setActiveDistrict] = useState<string>('Gia Lâm');

  return (
    <section
      id="slide-6"
      className="relative py-20 lg:py-28 bg-[#F8F9FA] min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SLIDE {slideData.slideNumber} • {slideData.layoutType}</span>
            </div>
            <h2
              id="gallery-coverage-title"
              style={{ fontFamily: 'Times New Roman, serif', fontSize: '26px' }}
              className="font-title font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#0F172A] tracking-tight uppercase leading-tight"
            >
              {slideData.primaryTitle}
            </h2>
            <p className="text-base sm:text-lg text-[#64748B] font-medium mt-2">
              {slideData.secondaryTitle} • Có mặt sau 15-30 phút khắp nội ngoại thành
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0047E0] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-cyan-500/25 transition-all self-start md:self-auto"
          >
            <Navigation className="w-4 h-4" />
            <span>Gọi Thợ Đến Khu Vực Của Bạn</span>
          </button>
        </div>

        {/* Top Half: Horizontal Responsive Gallery Showcase */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-4">
            <span
              style={{ fontFamily: 'Courier New, Courier, monospace' }}
              className="text-xs font-extrabold text-slate-500 uppercase tracking-wider"
            >
              Hình ảnh hiện trường & năng lực thi công
            </span>
            <span className="text-xs font-semibold text-[#0052FF]">
              100% Ảnh Thực Tế
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {slideData.gallery.map((item, gIdx) => (
              <div
                key={gIdx}
                id={`gallery-item-${gIdx}`}
                className="luminous-card rounded-2xl overflow-hidden group flex flex-col justify-between"
              >
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/80 backdrop-blur-md text-[#00D4FF] border border-[#00D4FF]/30">
                      {item.tag}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-white">
                  <h3 className="font-title font-bold text-sm sm:text-base text-[#0F172A] mb-1 group-hover:text-[#0052FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Half: Interactive Hanoi Minimal Map & Service District Coverage */}
        <div className="luminous-card-static rounded-[24px] bg-white border border-[#0052FF]/10 p-6 lg:p-8 shadow-soft-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 60%: Hanoi Minimal Stylized Map */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-950 p-2 shadow-inner">
                <img
                  src={slideData.mapAsset}
                  alt="Bản đồ mạng lưới kỹ thuật viên Hà Nội"
                  className="w-full h-auto object-cover rounded-xl"
                  loading="lazy"
                />
                
                {/* Floating Fast Response Pill */}
                <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md border border-[#00D4FF]/40 rounded-xl px-3.5 py-2 text-white flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00D4FF] animate-ping"></div>
                  <span className="text-xs font-bold text-[#00D4FF]">Thợ sẵn sàng 24/7</span>
                </div>
              </div>
            </div>

            {/* Right 40%: Service Coverage Districts */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-xs font-bold text-[#0052FF] uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>Trọng Điểm & Toàn Bộ 12 Quận Huyện</span>
                </div>
                <h3
                  style={{ fontFamily: 'Times New Roman, serif' }}
                  className="font-title font-extrabold text-xl sm:text-2xl text-[#0F172A] tracking-tight uppercase mb-4"
                >
                  Mạng lưới kỹ thuật viên trực sẵn
                </h3>

                {/* Primary Hubs */}
                <div className="space-y-3 mb-5">
                  {slideData.areas.primary.map((hub, hIdx) => (
                    <div
                      key={hIdx}
                      className="p-3.5 rounded-xl bg-blue-50/60 border border-[#0052FF]/20 hover:border-[#0052FF]/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-[#0052FF] flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#0052FF]"></span>
                          {hub.name} (Điểm Trực Chính)
                        </span>
                        <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                          15-20 Phút
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">
                        {hub.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* District Chips */}
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                    Các quận nội thành phục vụ nhanh:
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {slideData.areas.districts.map((dist, dIdx) => {
                      const isSelected = activeDistrict === dist;
                      return (
                        <button
                          key={dIdx}
                          onClick={() => setActiveDistrict(dist)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            isSelected
                              ? 'bg-[#0052FF] text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {dist}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Instant Call Out */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Hotline điều phối</span>
                  <a
                    href={`tel:${brand.hotlines[0]}`}
                    className="font-title font-extrabold text-lg text-[#0052FF] block hover:underline"
                  >
                    {brand.hotlines[0]}
                  </a>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="px-4 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0047E0] text-white text-xs font-bold shadow-md transition-all"
                >
                  Điều Phối Thợ Ngay
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
