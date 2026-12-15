import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';

interface ProSubscriptionScreenProps {
  onClose: () => void;
  onShowFeedback: (title: string, description: string) => void;
}

export const ProSubscriptionScreen: React.FC<ProSubscriptionScreenProps> = ({
  onClose,
  onShowFeedback,
}) => {
  const [plan, setPlan] = useState<'annual' | 'monthly'>('annual');
  const [sliderPos, setSliderPos] = useState(52);
  const heroRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateSplit = (clientX: number) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(next);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0a0a0a]">
      {/* Hero Interactive Split Visual */}
      <div
        ref={heroRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateSplit(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateSplit(e.clientX);
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        className="relative h-[300px] w-full shrink-0 cursor-ew-resize touch-none overflow-hidden bg-[#18181a] select-none"
      >
        {/* Right side: Pro Native Texture + Film Tone */}
        <img
          src={ASSETS.pro.heroPortrait}
          alt="Pro 原生肌理"
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />

        {/* Left side: Free basic beauty */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src={ASSETS.pro.heroPortrait}
            alt="免费版基础美颜"
            style={{ filter: 'blur(0.6px) brightness(1.06) saturate(0.88) contrast(0.92)' }}
            className="size-full object-cover"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[96px]"
          style={{
            background:
              'linear-gradient(0deg, #0a0a0a 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0) 100%)',
          }}
        />

        {/* Close Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
          className="pointer-events-auto absolute right-[16px] top-[16px] z-50 flex size-[40px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.pro.closeSvg} alt="关闭" className="size-[16px]" />
        </motion.button>

        {/* Bottom Hero Comparison Labels */}
        <div className="pointer-events-none absolute bottom-[12px] left-[16px] rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/80 px-[11px] py-[5px] text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7] backdrop-blur-[12px]">
          免费版基础美颜
        </div>
        <div className="pointer-events-none absolute bottom-[12px] right-[16px] rounded-full border border-[#e8d5b7]/50 bg-[#1c1c1e]/80 px-[11px] py-[5px] text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#e8d5b7] backdrop-blur-[12px]">
          Pro 原生肌理 + 胶片色调
        </div>

        {/* Co-anchored Split Line + Circular < > Handle */}
        <div
          style={{ left: `${sliderPos}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 w-0"
        >
          <div className="absolute inset-y-0 left-0 w-[1.5px] -translate-x-1/2 bg-white/85" />
          <div className="pointer-events-auto absolute left-0 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-[#1c1c1e]/90 backdrop-blur-[24px]">
            <img
              src={ASSETS.pro.splitDragSvg}
              alt=""
              className="block size-[16px]"
            />
          </div>
        </div>
      </div>

      {/* Middle Benefits & Plan Cards */}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col justify-between gap-[10px] overflow-y-auto px-[20px] pb-[8px] pt-[12px]">
        <div className="flex flex-col gap-[6px]">
          <span className="w-fit rounded-full border border-[#e8d5b7]/40 bg-[#e8d5b7]/15 px-[9px] py-[3px] text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#e8d5b7]">
            Lumina Pro
          </span>
          <h1 className="text-[20px] font-medium leading-[26px] tracking-[-0.2px] text-[#f5f5f7]">
            解锁电影级原生质感
          </h1>
        </div>

        <div className="flex flex-col gap-[10px]">
          {[
            {
              title: '电影级原生肌理引擎',
              sub: '保留真实毛孔与高级光影',
              icon: ASSETS.pro.skinSvg,
            },
            {
              title: '独家设计师风格配方库',
              sub: '每周更新，拒绝撞脸',
              icon: ASSETS.pro.sparkleSvg,
            },
            {
              title: '4K 无损直出与专属排版模板',
              sub: '一键适配小红书、Ins 等社交平台',
              icon: ASSETS.pro.exportSvg,
            },
          ].map((benefit) => (
            <div
              key={benefit.title}
              className="flex items-center gap-[14px] rounded-[16px] border border-[#38383a]/50 bg-[#1c1c1e]/70 p-[12px]"
            >
              <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] border border-[#e8d5b7]/30 bg-[#e8d5b7]/15">
                <img src={benefit.icon} alt="" className="size-[20px]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#f5f5f7]">
                  {benefit.title}
                </span>
                <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                  {benefit.sub}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Plan Radio Cards */}
        <div className="grid grid-cols-2 gap-[12px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setPlan('annual')}
            className={`flex cursor-pointer flex-col justify-between rounded-[22px] border p-[14px] text-left transition-colors ${
              plan === 'annual'
                ? 'border-[#e8d5b7] bg-[#1c1c1e]'
                : 'border-[#38383b] bg-[#1c1c1e]/60'
            }`}
          >
            <div className="flex w-full items-center justify-between pb-[6px]">
              <span className="text-[13px] leading-[18px] text-[#f5f5f7]">年度会员</span>
              <span className="rounded-full bg-[#e8d5b7] px-[6px] py-[2px] text-[10px] font-medium leading-[14px] text-[#1c1c1e]">
                省 40%
              </span>
            </div>
            <div className="flex items-baseline gap-[4px]">
              <span
                className={`text-[20px] font-semibold leading-[26px] ${
                  plan === 'annual' ? 'text-[#e8d5b7]' : 'text-[#f5f5f7]'
                }`}
              >
                ¥168
              </span>
              <span className="text-[11px] text-[#a1a1a6]">/ 年</span>
            </div>
            <span className="pt-[4px] text-[11px] text-[#a1a1a6]">
              推荐 · 折合 ¥14/月
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setPlan('monthly')}
            className={`flex cursor-pointer flex-col justify-between rounded-[22px] border p-[14px] text-left transition-colors ${
              plan === 'monthly'
                ? 'border-[#e8d5b7] bg-[#1c1c1e]'
                : 'border-[#38383b] bg-[#1c1c1e]/60'
            }`}
          >
            <div className="flex w-full items-center pb-[6px]">
              <span className="text-[13px] leading-[18px] text-[#f5f5f7]">月度会员</span>
            </div>
            <div className="flex items-baseline gap-[4px]">
              <span
                className={`text-[20px] font-semibold leading-[26px] ${
                  plan === 'monthly' ? 'text-[#e8d5b7]' : 'text-[#f5f5f7]'
                }`}
              >
                ¥24
              </span>
              <span className="text-[11px] text-[#a1a1a6]">/ 月</span>
            </div>
            <span className="pt-[4px] text-[11px] text-[#a1a1a6]">按月灵活订阅</span>
          </motion.button>
        </div>
      </div>

      {/* Bottom Gradient CTA */}
      <div className="flex shrink-0 flex-col items-center gap-[8px] bg-[#0a0a0a] px-[20px] pb-[24px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() =>
            onShowFeedback(
              '开启 7 天免费体验',
              `已选择「${plan === 'annual' ? '年度会员 ¥168/年' : '月度会员 ¥24/月'}」，交互原型中不发起真实支付。`
            )
          }
          className="flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#e8d5b7] to-[#d4af37] text-[17px] font-semibold leading-[22px] tracking-[-0.2px] text-[#1c1c1e]"
        >
          开启 7 天免费体验
        </motion.button>
        <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
          随时可取消 · 无广告打扰
        </span>
      </div>
    </div>
  );
};
