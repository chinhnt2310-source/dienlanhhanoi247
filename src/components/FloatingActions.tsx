import React from 'react';
import { Phone, MessageCircle, CalendarPlus } from 'lucide-react';
import { BrandInfo } from '../types';

interface FloatingActionsProps {
  brand: BrandInfo;
  onOpenBooking: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ brand, onOpenBooking }) => {
  return (
    <aside
      id="floating-contact-panel"
      aria-label="Liên hệ nhanh"
      className="fixed bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end space-y-3"
    >
      {/* Quick Booking Button */}
      <button
        id="floating-btn-booking"
        onClick={onOpenBooking}
        className="group flex items-center bg-white text-[#0052FF] px-4 py-3 rounded-2xl shadow-lg border border-[#0052FF]/20 hover:border-[#00D4FF] hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1"
        aria-label="Đặt lịch sửa chữa tận nơi"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold text-[#0F172A] pr-0 group-hover:pr-2">
          Đặt thợ 15-30p
        </span>
        <div className="w-8 h-8 rounded-xl bg-[#0052FF]/10 flex items-center justify-center text-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-white transition-colors">
          <CalendarPlus className="w-4 h-4" />
        </div>
      </button>

      {/* Zalo Contact */}
      <a
        id="floating-btn-zalo"
        href={`https://zalo.me/${brand.zalo}`}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center bg-[#0088FF] text-white p-3 sm:px-4 sm:py-3 rounded-2xl shadow-lg hover:shadow-blue-500/30 hover:bg-[#0077E6] transition-all duration-300 hover:-translate-y-1"
        aria-label="Chat Zalo ngay"
      >
        <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold pr-0 group-hover:pr-2">
          Zalo: {brand.zalo}
        </span>
        <MessageCircle className="w-5 h-5 fill-current" />
      </a>

      {/* Direct Phone Call Button (Pulsing) */}
      <a
        id="floating-btn-phone"
        href={`tel:${brand.hotlines[0]}`}
        className="relative group flex items-center bg-gradient-to-r from-[#0052FF] to-[#00D4FF] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-2xl shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        aria-label="Gọi hotline khẩn cấp 24/7"
      >
        <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#0052FF] to-[#00D4FF] opacity-50 blur-sm group-hover:opacity-100 transition duration-300 animate-pulse -z-10"></span>
        <div className="flex items-center space-x-2">
          <Phone className="w-5 h-5 animate-bounce fill-current" />
          <span className="font-bold text-sm tracking-wide hidden sm:inline-block">
            {brand.hotlines[0]}
          </span>
        </div>
      </a>
    </aside>
  );
};
