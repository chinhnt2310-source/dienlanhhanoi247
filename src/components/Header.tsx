import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, Clock, ShieldCheck, Wrench } from 'lucide-react';
import { NavItem, BrandInfo } from '../types';

interface HeaderProps {
  brand: BrandInfo;
  navigation: NavItem[];
  activeSlide: number;
  onNavigate: (index: number) => void;
  scrollProgress: number;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  brand,
  navigation,
  activeSlide,
  onNavigate,
  scrollProgress,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 right-0 z-50 glass-header transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div
            id="brand-logo-button"
            onClick={() => onNavigate(0)}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00D4FF] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
              <Wrench className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span
                  style={{ fontFamily: 'Times New Roman, serif' }}
                  className="font-title font-extrabold text-lg sm:text-xl tracking-tight text-[#0F172A] uppercase"
                >
                  {brand.name}
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0052FF]/10 text-[#0052FF] border border-[#0052FF]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF] mr-1 animate-ping"></span>
                  24/7
                </span>
              </div>
              <p className="text-xs text-[#64748B] font-medium hidden md:block">
                Đến sau 15-30 phút • Kiểm tra miễn phí
              </p>
            </div>
          </div>

          {/* Desktop Navigation (Scrollspy Linked) */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navigation.map((item) => {
              const isActive = activeSlide === item.slideIndex;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onNavigate(item.slideIndex)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 relative ${
                    isActive
                      ? 'text-[#0052FF] bg-[#0052FF]/8 font-bold'
                      : 'text-[#475569] hover:text-[#0052FF] hover:bg-slate-100/80'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#0052FF] rounded-full shadow-sm"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA & Quick Contact */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              id="header-hotline-link"
              href={`tel:${brand.hotlines[0]}`}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-100/90 hover:bg-slate-200/90 text-[#0F172A] text-xs sm:text-sm font-bold border border-slate-200/80 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0052FF] animate-bounce" />
              <span>{brand.hotlines[0]}</span>
            </a>

            <button
              id="header-booking-cta"
              onClick={onOpenBooking}
              className="px-4 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0047E0] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-cyan-500/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Đặt Lịch Nhanh
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              id="header-mobile-call"
              href={`tel:${brand.hotlines[0]}`}
              className="p-2.5 rounded-xl bg-[#0052FF]/10 text-[#0052FF]"
              aria-label="Gọi hotline"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 2px Electric Blue Progress Bar */}
      <div className="w-full bg-slate-200/40 h-[2px] overflow-hidden">
        <div
          id="header-progress-indicator"
          className="h-full bg-gradient-to-r from-[#0052FF] to-[#00D4FF] transition-all duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        ></div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 animate-fadeIn"
        >
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navigation.map((item) => {
              const isActive = activeSlide === item.slideIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.slideIndex);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold text-left transition-all ${
                    isActive
                      ? 'bg-[#0052FF] text-white shadow-sm'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs opacity-75 block">Slide 0{item.slideIndex + 1}</span>
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs text-slate-500 py-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#0052FF]" /> Phục vụ 24/7
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0052FF]" /> BH 3-12 tháng
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${brand.hotlines[0]}`}
                className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#0052FF] text-white text-sm font-bold shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Gọi 24/7</span>
              </a>
              <a
                href={`https://zalo.me/${brand.zalo}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#0088FF]/10 text-[#0088FF] border border-[#0088FF]/20 text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Zalo</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
