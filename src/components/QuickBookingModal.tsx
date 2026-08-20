import React, { useState, useEffect } from 'react';
import { X, CheckCircle, PhoneCall, Clock, Wrench, ShieldCheck, MapPin } from 'lucide-react';
import { BrandInfo } from '../types';

interface QuickBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: BrandInfo;
  initialService?: string;
}

export const QuickBookingModal: React.FC<QuickBookingModalProps> = ({
  isOpen,
  onClose,
  brand,
  initialService = '',
}) => {
  const [deviceType, setDeviceType] = useState('Điều hòa');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [district, setDistrict] = useState('Gia Lâm');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      if (initialService.toLowerCase().includes('điều hòa')) setDeviceType('Điều hòa');
      else if (initialService.toLowerCase().includes('máy giặt')) setDeviceType('Máy giặt');
      else if (initialService.toLowerCase().includes('tủ lạnh')) setDeviceType('Tủ lạnh');
      else if (initialService.toLowerCase().includes('bếp từ')) setDeviceType('Bếp từ / Hồng ngoại');
      else if (initialService.toLowerCase().includes('bình nóng lạnh')) setDeviceType('Bình nóng lạnh');
      else setDeviceType(initialService);
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setPhone('');
    setAddress('');
    setNotes('');
    onClose();
  };

  return (
    <div
      id="booking-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="booking-modal-card"
        className="relative w-full max-w-lg rounded-[24px] bg-white border border-slate-200/80 shadow-2xl p-6 sm:p-8 overflow-hidden animate-scaleUp"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
          aria-label="Đóng cửa sổ"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <CheckCircle className="w-9 h-9" />
            </div>
            <h3 className="font-title font-extrabold text-2xl text-[#0F172A] uppercase mb-2">
              Tiếp Nhận Yêu Cầu Thành Công!
            </h3>
            <p className="text-sm text-slate-600 font-medium mb-6 leading-relaxed">
              Kỹ thuật viên tại khu vực <strong className="text-[#0052FF]">{district}</strong> đã nhận được lịch hẹn. Chúng tôi sẽ gọi lại xác nhận số điện thoại <strong className="text-slate-900">{phone}</strong> và có mặt sau 15-30 phút!
            </p>

            <div className="p-4 rounded-xl bg-blue-50 border border-[#0052FF]/20 text-left text-xs text-slate-700 space-y-2 mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#0052FF]" />
                <span>Thời gian có mặt dự kiến: <strong>15 - 30 phút</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Kiểm tra tại nhà: <strong>Hoàn toàn Miễn Phí</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${brand.hotlines[0]}`}
                className="inline-flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#0052FF] text-white text-xs font-bold shadow-md hover:bg-[#0047E0]"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Gọi Trực Tiếp</span>
              </a>
              <button
                onClick={handleReset}
                className="py-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Hoàn Tất
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Thợ Trực Đến Sau 15-30 Phút</span>
              </div>
              <h3 className="font-title font-extrabold text-2xl text-[#0F172A] uppercase tracking-tight">
                Đặt Lịch Sửa Chữa Nhanh
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Kiểm tra miễn phí tận nhà • Báo giá trước khi sửa • Bảo hành 3-12 tháng
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Device Type Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Thiết bị cần sửa chữa
                </label>
                <select
                  value={deviceType}
                  onChange={(e) => setDeviceType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] focus:outline-none"
                >
                  <option value="Điều hòa">Điều hòa (Treo tường, Âm trần, Inverter)</option>
                  <option value="Máy giặt">Máy giặt & Máy sấy (Cửa ngang, Cửa trên)</option>
                  <option value="Tủ lạnh">Tủ lạnh & Tủ đông (Side-by-side, Inverter)</option>
                  <option value="Bếp từ / Hồng ngoại">Bếp từ & Bếp hồng ngoại</option>
                  <option value="Bình nóng lạnh">Bình nóng lạnh (Súc rửa, Thay rơ le)</option>
                  <option value="Thiết bị khác">Thiết bị khác (Tivi, Lò vi sóng, Máy lọc nước...)</option>
                </select>
              </div>

              {/* District & Phone row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Khu vực / Quận Huyện <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] focus:outline-none"
                  >
                    <option value="Gia Lâm">Gia Lâm (Trâu Quỳ, Đặng Xá...)</option>
                    <option value="Long Biên">Long Biên (Sài Đồng, Phúc Đồng...)</option>
                    <option value="Ba Đình">Ba Đình</option>
                    <option value="Cầu Giấy">Cầu Giấy</option>
                    <option value="Đống Đa">Đống Đa</option>
                    <option value="Thanh Xuân">Thanh Xuân</option>
                    <option value="Hoàng Mai">Hoàng Mai</option>
                    <option value="Nam Từ Liêm">Nam Từ Liêm</option>
                    <option value="Bắc Từ Liêm">Bắc Từ Liêm</option>
                    <option value="Hai Bà Trưng">Hai Bà Trưng</option>
                    <option value="Tây Hồ">Tây Hồ</option>
                    <option value="Hà Đông">Hà Đông</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Số điện thoại liên hệ <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="VD: 0912345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] focus:outline-none"
                  />
                </div>
              </div>

              {/* Address detail */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Địa chỉ chi tiết (Số nhà, Ngõ, Tòa nhà)
                </label>
                <input
                  type="text"
                  placeholder="VD: Số 18, Ngõ 45, Đường Trâu Quỳ"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] focus:outline-none"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mô tả hiện tượng hư hỏng (nếu có)
                </label>
                <textarea
                  rows={2}
                  placeholder="VD: Điều hòa không mát, chảy nước vào nhà / Máy giặt kêu to..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] focus:outline-none"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0052FF] to-[#0047E0] hover:from-[#0047E0] hover:to-[#0052FF] text-white font-title font-bold text-sm uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all duration-200"
              >
                Gửi Yêu Cầu - Thợ Đến Sau 15-30P
              </button>

              <div className="text-center">
                <span className="text-xs text-slate-400">Hoặc gọi hotline khẩn cấp: </span>
                <a href={`tel:${brand.hotlines[0]}`} className="text-xs font-bold text-[#0052FF] hover:underline">
                  {brand.hotlines[0]}
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
