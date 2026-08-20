import React from 'react';
import {
  Sparkles,
  PhoneIncoming,
  MapPinCheck,
  ClipboardCheck,
  Wrench,
  FileCheck2,
  Clock3,
  ShieldCheck,
  Zap,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import { WorkflowStep, PolicyItem, BrandInfo } from '../../types';

interface ProcessPolicySlideProps {
  slideData: {
    id: string;
    slideNumber: string;
    layoutType: string;
    primaryTitle: string;
    secondaryTitle: string;
    workflowSteps: WorkflowStep[];
    policies: PolicyItem[];
  };
  brand: BrandInfo;
  onOpenBooking: () => void;
}

export const ProcessPolicySlide: React.FC<ProcessPolicySlideProps> = ({
  slideData,
  brand,
  onOpenBooking,
}) => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'PhoneIncoming':
        return <PhoneIncoming className="w-5 h-5 text-white" />;
      case 'MapPinCheck':
        return <MapPinCheck className="w-5 h-5 text-white" />;
      case 'ClipboardCheck':
        return <ClipboardCheck className="w-5 h-5 text-white" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-white" />;
      case 'FileCheck2':
        return <FileCheck2 className="w-5 h-5 text-white" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-white" />;
    }
  };

  const getPolicyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock3':
        return <Clock3 className="w-5 h-5 text-[#0052FF]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#0052FF]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#0052FF]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#0052FF]" />;
    }
  };

  return (
    <section
      id="slide-5"
      className="relative py-20 lg:py-28 bg-[#F8F9FA] min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Split Dashboard (Zig-zag Layout: Left 60% / Right 40%) */}
        <div className="luminous-card-static rounded-[24px] bg-white border border-[#0052FF]/10 p-6 lg:p-10 shadow-soft-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left 60% (5 Workflow Steps Timeline) */}
            <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-100 pb-8 lg:pb-0 lg:pr-8">
              <div className="mb-8">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SLIDE {slideData.slideNumber} • {slideData.layoutType}</span>
                </div>
                <h2
                  id="process-title"
                  style={{ fontFamily: 'Times New Roman, serif', fontSize: '26px' }}
                  className="font-title font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F172A] tracking-tight uppercase leading-tight"
                >
                  Quy trình 5 bước phục vụ chuẩn mực
                </h2>
                <p className="text-sm text-[#64748B] font-medium mt-1">
                  Đảm bảo tính chính xác, minh bạch chi phí và an tâm tuyệt đối cho quý khách.
                </p>
              </div>

              {/* 5 Steps Interactive Timeline */}
              <div className="space-y-4 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-200/80 before:hidden sm:before:block">
                {slideData.workflowSteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    id={`workflow-step-${sIdx}`}
                    className="relative flex items-start space-x-4 p-4 sm:p-4.5 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-[#00D4FF]/40 hover:shadow-cyan-glow transition-all duration-300 group"
                  >
                    {/* Glowing Number Icon Badge */}
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00D4FF] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                      {getStepIcon(step.icon)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-mono font-extrabold text-[#0052FF] uppercase tracking-wider">
                          {step.step}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {sIdx === 1 ? '15-30 phút' : sIdx === 4 ? 'Bảo hành 3-12T' : 'Nhanh chóng'}
                        </span>
                      </div>
                      <h3 className="font-title font-bold text-sm sm:text-base text-[#0F172A] tracking-wide mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] font-medium leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 40% (Title & 3 Policy Warranties & Fast CTA) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3
                  style={{ fontFamily: 'Times New Roman, serif' }}
                  className="font-title font-extrabold text-xl sm:text-2xl text-[#0F172A] uppercase tracking-tight mb-2"
                >
                  Chính sách bảo hành & đổi trả
                </h3>
                <p className="text-sm text-[#64748B] font-medium mb-6">
                  {slideData.secondaryTitle} • Giữ vững chữ tín với hàng chục ngàn khách hàng Hà Nội.
                </p>

                {/* 3 Policy Cards */}
                <div className="space-y-3.5 mb-8">
                  {slideData.policies.map((policy, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-[#0052FF]/30 transition-all group"
                    >
                      <div className="flex items-start space-x-3.5">
                        <div className="p-2.5 rounded-xl bg-[#0052FF]/10 group-hover:bg-[#0052FF] text-[#0052FF] group-hover:text-white transition-colors shrink-0">
                          {getPolicyIcon(policy.icon)}
                        </div>
                        <div>
                          <h4 className="font-title font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#0052FF] transition-colors">
                            {policy.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1 leading-relaxed">
                            {policy.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call-to-action Block */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col justify-between">
                <div className="mb-4">
                  <div className="flex items-center space-x-2 text-xs font-bold text-[#00D4FF] uppercase tracking-wider mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-ping"></span>
                    <span>Cam kết bảo hành trong 24 giờ</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Nếu thiết bị phát sinh bất kỳ sự cố nào sau khi sửa chữa, đội ngũ kỹ thuật sẽ có mặt xử lý ngay trong ngày.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${brand.hotlines[0]}`}
                    className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0047E0] text-white text-xs font-bold shadow-md transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Gọi {brand.hotlines[0]}</span>
                  </a>

                  <button
                    onClick={onOpenBooking}
                    className="py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
                  >
                    Đặt lịch ngay
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
