import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { PrecisionSlider } from '../components/PrecisionSlider';
import { StackRoute } from '../types/prototype';
import { computeRetouchEffect } from '../utils/retouchFilter';

interface LightRetouchScreenProps {
  activePhoto: string;
  activeOriginalPhoto: string;
  activeFilter: string;
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
}

type ParamKey = 'texture' | 'brighten' | 'deoil' | 'contour';

const PARAMS: { key: ParamKey; label: string; icon: string; defaultVal: number }[] = [
  { key: 'texture', label: '保留肤质', icon: ASSETS.lightRetouch.skinTextureSvg, defaultVal: 75 },
  { key: 'brighten', label: '自然提亮', icon: ASSETS.lightRetouch.brightenSvg, defaultVal: 38 },
  { key: 'deoil', label: '去油光', icon: ASSETS.lightRetouch.deoilSvg, defaultVal: 45 },
  { key: 'contour', label: '微调轮廓', icon: ASSETS.lightRetouch.contourSvg, defaultVal: 22 },
];

export const LightRetouchScreen: React.FC<LightRetouchScreenProps> = ({
  activePhoto,
  activeOriginalPhoto,
  activeFilter,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeParam, setActiveParam] = useState<ParamKey>('brighten');
  const [values, setValues] = useState<Record<ParamKey, number>>({
    texture: 75,
    brighten: 58,
    deoil: 55,
    contour: 56,
  });

  // Preserve incoming camera/scene filter once on mount so navigating back never double-applies paramFilter
  const baseFilterRef = useRef<string>(
    activeFilter && activeFilter !== 'none' && !activeFilter.includes('sepia(')
      ? activeFilter
      : ''
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const draggingSplitRef = useRef(false);

  const updateSplit = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  };

  const handleSplitDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingSplitRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplit(e.clientX);
  };

  const handleSplitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingSplitRef.current) return;
    updateSplit(e.clientX);
  };

  const handleSplitUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingSplitRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    baseFilterRef.current = '';
    setValues({ texture: 100, brighten: 50, deoil: 50, contour: 50 });
    onSetActiveFilter('none');
    setSliderPos(92);
  };

  const currentParam = PARAMS.find((p) => p.key === activeParam)!;
  const currentValue = values[activeParam];

  const isNeutral =
    values.texture === 100 &&
    values.brighten === 50 &&
    values.deoil === 50 &&
    values.contour === 50 &&
    !baseFilterRef.current;

  const effect = isNeutral
    ? { cssFilter: 'none', warmthOverlayColor: 'transparent', smoothOpacity: 0 }
    : computeRetouchEffect(
        {
          brightness: values.brighten,
          contrast: values.contour,
          saturate: values.deoil,
          warmth: values.deoil,
          smooth: 100 - values.texture,
        },
        baseFilterRef.current
      );

  const combinedFilter = effect.cssFilter;

  useEffect(() => {
    onSetActiveFilter(combinedFilter);
  }, [combinedFilter, onSetActiveFilter]);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Top Navigation Bar */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.lightRetouch.backSvg} alt="返回" className="size-[20px]" />
        </motion.button>

        <div className="flex items-center gap-[8px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onSetActivePhoto(activePhoto, activeOriginalPhoto);
              onSetActiveFilter(combinedFilter);
              onPush({ id: 'pro-retouch' });
            }}
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/80 px-[12px] text-[12px] text-[#e8d5b7] backdrop-blur-[24px]"
          >
            2.4× 精修
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleReset}
            className="flex min-h-[44px] cursor-pointer items-center gap-[5px] rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/80 px-[13px] backdrop-blur-[24px]"
          >
            <img src={ASSETS.lightRetouch.resetSvg} alt="" className="size-[15px]" />
            <span className="text-[13px] leading-[18px] text-[#f5f5f7]">还原原图</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onSetActivePhoto(activePhoto, activeOriginalPhoto);
              onSetActiveFilter(combinedFilter);
              onPush({ id: 'template-share' });
            }}
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#e8d5b7] px-[18px] text-[13px] font-medium leading-[18px] text-[#1c1c1e]"
          >
            下一步
          </motion.button>
        </div>
      </div>

      {/* Main Before/After Split-Screen Portrait Preview */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[12px] py-[10px]">
        <div
          ref={containerRef}
          onPointerDown={handleSplitDown}
          onPointerMove={handleSplitMove}
          onPointerUp={handleSplitUp}
          onPointerCancel={handleSplitUp}
          className="relative aspect-[3/4] max-h-full w-full cursor-ew-resize touch-none overflow-hidden rounded-[22px] border border-[#38383a]/40 bg-[#18181a] select-none"
        >
          {/* After (Right / Base Layer) */}
          <img
            src={activePhoto}
            alt="原生肌理精修"
            style={{ filter: combinedFilter }}
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />

          {/* Right-side Smooth / Soft-Focus Beauty Layer */}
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

          {/* Right-side Warmth / Cool Soft-Light Tint Layer */}
          <div
            style={{
              backgroundColor: effect.warmthOverlayColor,
              mixBlendMode: 'soft-light',
            }}
            className="pointer-events-none absolute inset-0 transition-colors duration-75"
          />

          {/* Before (Left Clipped Layer) */}
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={activeOriginalPhoto}
              alt="未修原图"
              style={
                activeOriginalPhoto === activePhoto
                  ? { filter: 'brightness(0.95) contrast(0.96) saturate(0.96)' }
                  : undefined
              }
              className="size-full object-cover"
            />
          </div>

          {/* Interactive Split Snap Pills */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setSliderPos(88)}
            className="absolute left-[12px] top-[12px] z-30 cursor-pointer rounded-full border border-[#38383a]/50 bg-[#1c1c1e]/75 px-[11px] py-[5px] text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7] backdrop-blur-[12px]"
          >
            原图
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setSliderPos(12)}
            className="absolute right-[12px] top-[12px] z-30 cursor-pointer rounded-full border border-[#e8d5b7]/50 bg-[#1c1c1e]/75 px-[11px] py-[5px] text-[11px] leading-[14px] tracking-[0.1px] text-[#e8d5b7] backdrop-blur-[12px]"
          >
            原生肌理
          </motion.button>

          {/* Co-anchored Split Line + Circular < > Handle */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 w-0"
          >
            <div className="absolute inset-y-0 left-0 w-[1.5px] -translate-x-1/2 bg-white/85" />
            <div className="pointer-events-auto absolute left-0 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-[#1c1c1e]/90 backdrop-blur-[24px]">
              <img
                src={ASSETS.lightRetouch.splitDragSvg}
                alt=""
                className="block size-[16px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Minimalist Retouch Panel */}
      <div className="flex w-full shrink-0 flex-col gap-[14px] rounded-t-[22px] border-t border-[#38383a]/60 bg-[#1c1c1e]/85 px-[20px] pb-[24px] pt-[16px] backdrop-blur-[24px]">
        <PrecisionSlider
          label={currentParam.label}
          value={currentValue}
          min={0}
          max={100}
          onChange={(v) => setValues((prev) => ({ ...prev, [activeParam]: v }))}
        />

        {/* 4 Parameter Icons */}
        <div className="grid grid-cols-4 gap-[8px]">
          {PARAMS.map((param) => {
            const isActive = activeParam === param.key;
            return (
              <motion.button
                key={param.key}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveParam(param.key)}
                className={`flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-[4px] rounded-[12px] py-[8px] transition-colors ${
                  isActive ? 'bg-white/5' : ''
                }`}
              >
                <img
                  src={param.icon}
                  alt={param.label}
                  className="size-[20px]"
                  style={
                    isActive
                      ? { filter: 'brightness(1.15) saturate(1.2)' }
                      : { opacity: 0.65 }
                  }
                />
                <span
                  className={`text-[11px] leading-[14px] tracking-[0.1px] ${
                    isActive ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
                  }`}
                >
                  {param.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
