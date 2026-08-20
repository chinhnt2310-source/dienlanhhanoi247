import React from 'react';
import { Phone, MessageCircle, Clock, ShieldCheck, MapPin, Wrench, ChevronRight } from 'lucide-react';
import { BrandInfo, NavItem } from '../types';

interface FooterProps {
  brand: BrandInfo;
  navigation: NavItem[];
  onNavigate: (index: number) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  brand,
  navigation,
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <footer id="main-footer" className="bg-[#0A1128] text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00D4FF] flex items-center justify-center text-white shadow-md">
                <Wrench className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <span
                  style={{ fontFamily: 'Times New Roman, serif' }}
                  className="font-title font-extrabold text-base sm:text-lg text-white tracking-tight uppercase block"
                >
                  {brand.name}
                </span>
                <span className="text-xs text-[#00D4FF] font-semibold">
                  Uy Tín Hàng Đầu Thủ Đô • Trực Chiến 24/7
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Chuyên sửa chữa và bảo dưỡng điều hòa, máy giặt, tủ lạnh, bếp từ, bình nóng lạnh và các thiết bị điện gia dụng cao cấp tại nhà trên toàn địa bàn thành phố Hà Nội.
            </p>

            <div className="pt-2 space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span>Thời gian làm việc: <strong>{brand.workingHours}</strong></span>
              </div>
              <div className="flex items-center space-x-2.5">
                <ShieldCheck className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span>Cam kết bảo hành: <strong>{brand.warrantyCommitment} (Có phiếu)</strong></span>
              </div>
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span>Khu vực trực: <strong>Gia Lâm, Long Biên & 10 quận nội thành</strong></span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-title font-bold text-sm text-white uppercase tracking-wider mb-4 text-[#00D4FF]">
              Danh Mục Nội Dung
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.slideIndex)}
                    className="flex items-center space-x-1.5 text-slate-400 hover:text-white transition-colors text-left"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#0052FF]" />
                    <span>{item.label} (Slide 0{item.slideIndex + 1})</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={onOpenBooking}
                  className="flex items-center space-x-1.5 text-[#00D4FF] font-bold hover:underline text-left pt-1"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>Đặt Thợ Đến Ngay (15-30P)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Hotline & Zalo Contact (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="font-title font-bold text-sm text-white uppercase tracking-wider mb-4 text-[#00D4FF]">
              Đầu Số Hotline Trực Tiếp 24/7
            </h4>

            {brand.hotlines.map((phoneNum, idx) => (
              <a
                key={idx}
                href={`tel:${phoneNum}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-[#0052FF] transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-[#0052FF]/20 text-[#00D4FF]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Hotline {idx + 1} (24/7)</span>
                    <span className="font-title font-bold text-base text-white group-hover:text-[#00D4FF] transition-colors">
                      {phoneNum}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0052FF] bg-[#0052FF]/10 px-2.5 py-1 rounded-lg">
                  Gọi Ngay
                </span>
              </a>
            ))}

            <a
              href={`https://zalo.me/${brand.zalo}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#0088FF]/10 border border-[#0088FF]/30 hover:border-[#0088FF] transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-[#0088FF] text-white">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-medium">Kênh Chat Kỹ Thuật</span>
                  <span className="font-title font-bold text-base text-white group-hover:text-[#00D4FF] transition-colors">
                    Zalo: {brand.zalo}
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-[#00D4FF]">
                Nhắn Tin
              </span>
            </a>
          </div>

        </div>

        {/* Bottom Copyright & Guarantee */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {brand.name}. Phục vụ khách hàng tận tâm - Báo giá minh bạch - Bảo hành chu đáo.</p>
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
              Hệ thống trực 24/7
            </span>
            <span>Gia Lâm • Long Biên • Toàn Hà Nội</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
