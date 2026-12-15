import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { PrecisionSlider } from '../components/PrecisionSlider';
import { StackRoute } from '../types/prototype';
import { computeRetouchEffect } from '../utils/retouchFilter';

interface ProRetouchScreenProps {
  activePhoto: string;
  activeFilter: string;
  onSetActivePhoto: (photo: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
  onShowFeedback: (title: string, description: string) => void;
}

const TOP_TABS = ['原生肌理', '光影重塑', '高级滤镜', '我的配方'] as const;

const TOOLS = [
  { id: 'pore', label: '毛孔保留', icon: ASSETS.proRetouch.poreSvg },
  { id: 'even', label: '均匀肤色', icon: ASSETS.proRetouch.evenToneSvg },
  { id: 'blemish', label: '局部去瑕', icon: ASSETS.proRetouch.blemishSvg },
  { id: 'glow', label: '自然光泽', icon: ASSETS.proRetouch.glowSvg },
  { id: 'save', label: '存为配方', icon: ASSETS.proRetouch.saveRecipeSvg },
];

export const ProRetouchScreen: React.FC<ProRetouchScreenProps> = ({
  activePhoto,
  activeFilter,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
  onShowFeedback,
}) => {
  const [activeTopTab, setActiveTopTab] = useState<(typeof TOP_TABS)[number]>('原生肌理');
  const [activeTool, setActiveTool] = useState('pore');
  const [retention, setRetention] = useState(75);
  const [loupeZoom, setLoupeZoom] = useState<1.5 | 2.4 | 3.6>(2.4);

  const cycleLoupeZoom = () => {
    setLoupeZoom((prev) => (prev === 2.4 ? 3.6 : prev === 3.6 ? 1.5 : 2.4));
  };

  const baseFilterRef = useRef<string>(
    activeFilter && activeFilter !== 'none' && !activeFilter.includes('sepia(')
      ? activeFilter
      : ''
  );

  const effect = computeRetouchEffect(
    {
      brightness: 50 + (retention - 50) * 0.45,
      contrast: retention,
      saturate: 50 + (retention - 50) * 0.35,
      smooth: 100 - retention,
    },
    baseFilterRef.current
  );
  const portraitFilter = effect.cssFilter;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0a0a0a] pt-[44px]">
      {/* Top Bar */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-between border-b border-[#38383a]/40 bg-[#0a0a0a] px-[16px] pb-[9px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="flex min-h-[44px] cursor-pointer items-center gap-[4px] pr-[8px]"
        >
          <img src={ASSETS.proRetouch.backSvg} alt="" className="size-[20px]" />
          <span className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#f5f5f7]">
            返回
          </span>
        </motion.button>

        <span className="text-[13px] leading-[18px] text-[#f5f5f7]">
          画质：无损原图
        </span>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            onSetActivePhoto(activePhoto);
            onSetActiveFilter(portraitFilter);
            onPush({ id: 'export' });
          }}
          className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#d4af37] px-[14px] text-[13px] font-medium leading-[18px] text-[#0a0a0a]"
        >
          导出高清
        </motion.button>
      </div>

      {/* Main Close-Up Portrait with Cheek Pore Zoom Loupe */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[12px] py-[10px]">
        <div className="relative aspect-[3/4] max-h-full w-full overflow-hidden rounded-[22px] border border-[#38383a]/50 bg-[#18181a]">
          <img
            src={activePhoto}
            alt="精修人像"
            style={{ filter: portraitFilter }}
            className="size-full object-cover"
          />
          {effect.smoothOpacity > 0 && (
            <img
              src={activePhoto}
              alt=""
              style={{
                filter: 'blur(4px) brightness(1.06)',
                opacity: effect.smoothOpacity,
              }}
              className="pointer-events-none absolute inset-0 size-full object-cover"
            />
          )}

          {/* Interactive 2.4x Split Loupe */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={cycleLoupeZoom}
            className="absolute bottom-[12px] right-[12px] flex cursor-pointer flex-col items-center gap-[6px]"
          >
            <div className="relative size-[112px] overflow-hidden rounded-full border-2 border-[#d4af37] bg-[#0a0a0a] shadow-2xl">
              {/* Left Half: Before */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'inset(0 50% 0 0)' }}
              >
                <img
                  src={activePhoto}
                  alt="Before"
                  style={{
                    transform: `scale(${loupeZoom}) translate(-6%, -4%)`,
                    transformOrigin: 'center center',
                    filter: 'brightness(0.95) contrast(0.96) saturate(0.96)',
                  }}
                  className="size-full object-cover"
                />
              </div>

              {/* Right Half: After */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'inset(0 0 0 50%)' }}
              >
                <img
                  src={activePhoto}
                  alt="After"
                  style={{
                    transform: `scale(${loupeZoom}) translate(-6%, -4%)`,
                    transformOrigin: 'center center',
                    filter: portraitFilter,
                  }}
                  className="size-full object-cover"
                />
              </div>

              {/* Center Split Line */}
              <div className="absolute bottom-0 left-1/2 top-0 w-[2px] -translate-x-1/2 bg-[#d4af37]" />

              {/* Before / After Labels */}
              <span className="font-mono-tech absolute left-[10px] top-[12px] rounded-[6px] bg-[#0a0a0a]/90 px-[5px] py-[2px] text-[10px] text-white">
                Before
              </span>
              <span className="font-mono-tech absolute right-[10px] top-[12px] rounded-[6px] bg-[#0a0a0a]/90 px-[5px] py-[2px] text-[10px] text-[#d4af37]">
                After
              </span>
            </div>

            <span className="rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/85 px-[9px] py-[3px] text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#f5f5f7] backdrop-blur-[12px]">
              局部毛孔 {loupeZoom.toFixed(1)}× 检视
            </span>
          </motion.button>
        </div>
      </div>

      {/* Bottom Pro Tool Panel */}
      <div className="flex w-full shrink-0 flex-col gap-[10px] rounded-t-[22px] border-t border-[#38383a]/60 bg-[#1c1c1e] px-[16px] pb-[24px] pt-[14px]">
        <div className="px-[4px]">
          <PrecisionSlider
            label="肌理保留度"
            value={retention}
            min={0}
            max={100}
            accentColor="#d4af37"
            onChange={setRetention}
          />
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-4 border-b border-[#38383a]/50">
          {TOP_TABS.map((tab) => {
            const isActive = activeTopTab === tab;
            return (
              <motion.button
                key={tab}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTopTab(tab)}
                className={`relative flex min-h-[42px] cursor-pointer items-center justify-center text-[13px] transition-colors ${
                  isActive ? 'text-[#d4af37]' : 'text-[#a1a1a6]'
                }`}
              >
                {tab}
                {isActive && (
                  <motion.div
                    layoutId="pro-retouch-tab-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-x-2 bottom-0 h-[2px] bg-[#d4af37]"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* 5 Linear Function Icons */}
        <div className="grid grid-cols-5 gap-[4px]">
          {TOOLS.map((tool) => {
            const isActive = activeTool === tool.id;
            return (
              <motion.button
                key={tool.id}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  if (tool.id === 'save') {
                    onShowFeedback(
                      '已存为专属配方',
                      `「肌理保留 ${retention}%」已保存至“我的配方”，可在风格配方页随时套用。`
                    );
                  } else {
                    setActiveTool(tool.id);
                  }
                }}
                className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-[4px] rounded-[12px] py-[7px] ${
                  isActive ? 'bg-white/5' : ''
                }`}
              >
                <img
                  src={tool.icon}
                  alt={tool.label}
                  className="size-[20px]"
                  style={{ opacity: isActive ? 1 : 0.65 }}
                />
                <span
                  className={`text-[11px] leading-[14px] tracking-[0.1px] ${
                    isActive ? 'text-[#d4af37]' : 'text-[#a1a1a6]'
                  }`}
                >
                  {tool.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
