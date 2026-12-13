import React, { useEffect, useState } from 'react';
import { ASSETS } from '../data/mockData';

interface IPhoneFrameProps {
  children: React.ReactNode;
  statusBarBg?: string;
  showHomeIndicator?: boolean;
  hasCompletedOnboarding: boolean;
  onResetDemo?: () => void;
  currentRouteLabel?: string;
}

export const IPhoneFrame: React.FC<IPhoneFrameProps> = ({
  children,
  statusBarBg = 'transparent',
  showHomeIndicator = true,
  hasCompletedOnboarding,
  onResetDemo,
  currentRouteLabel,
}) => {
  // Responsive scale so 393x852 + outer bezel always fits comfortably in desktop viewports
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const maxH = window.innerHeight - 44;
      const maxW = window.innerWidth - 32;
      const neededH = 876; // 852 + 24 bezel
      const neededW = 417; // 393 + 24 bezel
      const next = Math.min(1, maxH / neededH, maxW / neededW);
      setScale(Math.max(0.62, next));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070708] px-4 py-4">
      {/* Subtle ambient studio glow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, rgba(232, 213, 183, 0.08) 0%, rgba(17, 17, 17, 0) 58%)',
        }}
      />

      {/* Optional subtle presenter pill outside the iPhone bezel */}
      <div className="fixed bottom-4 right-5 z-50 hidden items-center gap-2.5 rounded-full border border-white/10 bg-[#18181b]/85 px-3.5 py-1.5 text-[11px] text-[#a1a1a6] backdrop-blur-xl md:flex">
        <span className="inline-block size-1.5 rounded-full bg-[#e8d5b7]" />
        <span>iPhone Pro · 393×852</span>
        {currentRouteLabel && (
          <span className="border-l border-white/10 pl-2.5 text-[#f5f5f7]">
            {currentRouteLabel}
          </span>
        )}
        {hasCompletedOnboarding && onResetDemo && (
          <button
            type="button"
            onClick={onResetDemo}
            className="ml-1 cursor-pointer rounded-full border border-[#e8d5b7]/40 bg-[#e8d5b7]/10 px-2.5 py-0.5 text-[11px] text-[#e8d5b7] transition hover:bg-[#e8d5b7]/20"
          >
            重置引导
          </button>
        )}
      </div>

      {/* Scaled iPhone Chassis */}
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="relative shrink-0"
      >
        {/* Outer Titanium Bezel */}
        <div className="relative rounded-[54px] border border-[#3a3a3e] bg-[#161618] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.06)_inset]">
          {/* Side hardware buttons (decorative) */}
          <div className="pointer-events-none absolute -left-[3px] top-[128px] h-[28px] w-[3px] rounded-l bg-[#2d2d30]" />
          <div className="pointer-events-none absolute -left-[3px] top-[174px] h-[52px] w-[3px] rounded-l bg-[#2d2d30]" />
          <div className="pointer-events-none absolute -left-[3px] top-[238px] h-[52px] w-[3px] rounded-l bg-[#2d2d30]" />
          <div className="pointer-events-none absolute -right-[3px] top-[192px] h-[74px] w-[3px] rounded-r bg-[#2d2d30]" />

          {/* Exact 393 x 852 Screen Viewport */}
          <div
            id="iphone-viewport"
            className="relative h-[852px] w-[393px] overflow-hidden rounded-[44px] bg-[#111111] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
          >
            {/* Fixed Top iOS Status Bar + Dynamic Island */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[44px] items-center justify-between px-[24px] pt-[10px]"
              style={{ background: statusBarBg }}
            >
              <span className="text-[13px] font-medium leading-[18px] tracking-tight text-[#f5f5f7]">
                9:41
              </span>
              {/* Dynamic Island */}
              <div className="absolute left-1/2 top-[11px] h-[24px] w-[104px] -translate-x-1/2 rounded-full border border-[#38383a]/40 bg-[#0a0a0a]" />
              {/* Signal / Wi-Fi / Battery */}
              <div className="flex items-center gap-[6px]">
                <img src={ASSETS.statusBar.signal} alt="" className="h-[14px] w-[16px]" />
                <img src={ASSETS.statusBar.wifi} alt="" className="h-[14px] w-[16px]" />
                <img src={ASSETS.statusBar.battery} alt="" className="h-[14px] w-[24px]" />
              </div>
            </div>

            {/* Active Page Stack Content */}
            <div className="relative h-full w-full overflow-hidden">{children}</div>

            {/* Fixed Bottom Home Indicator */}
            {showHomeIndicator && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex h-[22px] items-end justify-center pb-[6px]">
                <div className="h-[4px] w-[134px] rounded-full bg-white/80" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
