import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Search,
  CheckCircle,
  AlertCircle,
  PhoneCall,
  CalendarPlus,
} from 'lucide-react';
import { PricingItem, BrandInfo } from '../../types';

interface PricingTableSlideProps {
  slideData: {
    id: string;
    slideNumber: string;
    layoutType: string;
    primaryTitle: string;
    secondaryTitle: string;
    tableColumns: string[];
    pricingRows: PricingItem[];
  };
  brand: BrandInfo;
  onOpenBooking: (initialService?: string) => void;
}

export const PricingTableSlide: React.FC<PricingTableSlideProps> = ({
  slideData,
  brand,
  onOpenBooking,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'Tất Cả Hạng Mục' },
    { id: 'ac', label: 'Điều Hòa' },
    { id: 'washer', label: 'Máy Giặt' },
    { id: 'fridge', label: 'Tủ Lạnh' },
    { id: 'stove', label: 'Bếp Từ & Khác' },
  ];

  const filteredRows = slideData.pricingRows.filter((row) => {
    const matchesSearch =
      row.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.scope.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.price.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'ac') return row.category.toLowerCase().includes('điều hòa');
    if (selectedFilter === 'washer') return row.category.toLowerCase().includes('máy giặt');
    if (selectedFilter === 'fridge') return row.category.toLowerCase().includes('tủ lạnh');
    if (selectedFilter === 'stove') {
      return (
        row.category.toLowerCase().includes('bếp từ') ||
        row.category.toLowerCase().includes('bình nóng lạnh')
      );
    }
    return true;
  });

  return (
    <section
      id="slide-3"
      className="relative py-20 lg:py-28 bg-[#F8F9FA] min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header (Centered Typography) */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SLIDE {slideData.slideNumber} • {slideData.layoutType}</span>
          </div>
          <h2
            id="pricing-section-title"
            style={{ fontFamily: 'Times New Roman, serif', fontSize: '36px' }}
            className="font-title font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#0F172A] tracking-tight uppercase leading-tight"
          >
            {slideData.primaryTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#64748B] font-medium mt-3 italic">
            {slideData.secondaryTitle}
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          {/* Filter Pills */}
          <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedFilter === tab.id
                    ? 'bg-[#0052FF] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm dịch vụ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] transition-all"
            />
          </div>
        </div>

        {/* Static Elegant Pricing Table Container */}
        <div className="luminous-card-static rounded-[24px] overflow-hidden border border-[#0052FF]/10 shadow-soft-card bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200/80">
                  <th
                    style={{ fontFamily: 'Times New Roman, serif' }}
                    className="py-4 px-5 text-xs font-extrabold text-[#0F172A] uppercase tracking-wider font-title"
                  >
                    {slideData.tableColumns[0]}
                  </th>
                  <th
                    style={{ fontFamily: 'Times New Roman, serif' }}
                    className="py-4 px-5 text-xs font-extrabold text-[#0F172A] uppercase tracking-wider font-title"
                  >
                    {slideData.tableColumns[1]}
                  </th>
                  <th
                    style={{ fontFamily: 'Times New Roman, serif' }}
                    className="py-4 px-5 text-xs font-extrabold text-[#0F172A] uppercase tracking-wider font-title whitespace-nowrap"
                  >
                    {slideData.tableColumns[2]}
                  </th>
                  <th
                    style={{ fontFamily: 'Times New Roman, serif' }}
                    className="py-4 px-5 text-xs font-extrabold text-[#0F172A] uppercase tracking-wider font-title whitespace-nowrap"
                  >
                    {slideData.tableColumns[3]}
                  </th>
                  <th
                    style={{ fontFamily: 'Times New Roman, serif' }}
                    className="py-4 px-5 text-xs font-extrabold text-[#0F172A] uppercase tracking-wider font-title text-center"
                  >
                    Hành Động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRows.map((row, idx) => (
                  <tr
                    key={idx}
                    id={`pricing-row-${idx}`}
                    className="hover:bg-blue-50/40 transition-colors group"
                  >
                    {/* Column 1: Category */}
                    <td className="py-4 px-5 font-bold text-[#0F172A] align-middle">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-[#0052FF] group-hover:scale-125 transition-transform"></span>
                        <span className="font-semibold text-slate-900">{row.category}</span>
                      </div>
                    </td>

                    {/* Column 2: Scope */}
                    <td className="py-4 px-5 text-xs sm:text-sm text-[#475569] font-medium align-middle">
                      {row.scope}
                    </td>

                    {/* Column 3: Price */}
                    <td
                      style={{ fontFamily: 'Georgia, serif' }}
                      className="py-4 px-5 font-title font-extrabold text-sm sm:text-base text-[#0052FF] whitespace-nowrap align-middle"
                    >
                      {row.price}
                    </td>

                    {/* Column 4: Warranty */}
                    <td className="py-4 px-5 whitespace-nowrap align-middle">
                      <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{row.warranty}</span>
                      </span>
                    </td>

                    {/* Column 5: Action */}
                    <td className="py-4 px-5 text-center align-middle whitespace-nowrap">
                      <button
                        onClick={() => onOpenBooking(row.category)}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0052FF] text-slate-700 hover:text-white text-xs font-bold transition-all inline-flex items-center space-x-1 shadow-sm"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" />
                        <span>Đặt Sửa</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Guarantee Box & Fast Contact */}
          <div className="p-5 sm:p-6 bg-slate-50/70 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start space-x-3 text-xs sm:text-sm text-slate-600">
              <AlertCircle className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block sm:inline">Cam kết tính phí:</strong>{' '}
                Thợ kiểm tra trực tiếp, báo lỗi chuẩn xác và đưa bảng giá công khai. Khách hàng duyệt mới tiến hành sửa chữa, tuyệt đối không phụ phí phát sinh ngầm.
              </div>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <a
                href={`tel:${brand.hotlines[0]}`}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0047E0] text-white text-xs font-bold shadow-md transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Tư Vấn Miễn Phí</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
