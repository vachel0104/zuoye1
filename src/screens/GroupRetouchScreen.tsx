import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS, GROUP_FACES } from '../data/mockData';
import { PrecisionSlider } from '../components/PrecisionSlider';
import { FacePersonId, GroupBeautyMode, StackRoute } from '../types/prototype';
import { computeRetouchEffect, RetouchParams } from '../utils/retouchFilter';

interface GroupRetouchScreenProps {
  activePhoto: string;
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
}

const MODES: GroupBeautyMode[] = ['男士自然', '原生肌理', '仅提亮', '原图不修'];

export const GroupRetouchScreen: React.FC<GroupRetouchScreenProps> = ({
  activePhoto,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
}) => {
  const [selectedPerson, setSelectedPerson] = useState<FacePersonId>('man');
  const [personModes, setPersonModes] = useState<Record<FacePersonId, GroupBeautyMode>>({
    man: '男士自然',
    woman: '原生肌理',
    child: '仅提亮',
  });
  const [personIntensity, setPersonIntensity] = useState<Record<FacePersonId, number>>({
    man: 25,
    woman: 60,
    child: 35,
  });
  const [comparingOriginal, setComparingOriginal] = useState(false);

  const activeMode = personModes[selectedPerson];
  const activeIntensity = personIntensity[selectedPerson];

  const modeParamPresets: Record<GroupBeautyMode, (intensity: number) => RetouchParams> = {
    原图不修: () => ({ brightness: 50, contrast: 50, saturate: 50, warmth: 50, smooth: 0 }),
    男士自然: (v) => ({
      brightness: 38 + v * 0.48,
      contrast: 44 + v * 0.52,
      saturate: 58 - v * 0.28,
      warmth: 50 - v * 0.3,
      smooth: v * 0.4,
    }),
    原生肌理: (v) => ({
      brightness: 36 + v * 0.58,
      contrast: 45 + v * 0.48,
      saturate: 44 + v * 0.5,
      warmth: 50 + v * 0.42,
      smooth: v * 0.72,
    }),
    仅提亮: (v) => ({
      brightness: 30 + v * 0.7,
      contrast: 48 + v * 0.25,
      saturate: 46 + v * 0.35,
      warmth: 50 + v * 0.35,
      smooth: v * 0.45,
    }),
  };

  const effect = computeRetouchEffect(modeParamPresets[activeMode](activeIntensity));
  const appliedFilter = effect.cssFilter;
  const groupFilter = comparingOriginal
    ? 'contrast(0.97) brightness(0.95) saturate(0.95)'
    : appliedFilter;

  useEffect(() => {
    onSetActiveFilter(appliedFilter);
  }, [appliedFilter, onSetActiveFilter]);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Top Bar */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.groupRetouch.backSvg} alt="返回" className="size-[20px]" />
        </motion.button>

        <h1 className="text-[17px] font-semibold leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
          分人美颜 · 已识别 3 人
        </h1>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            onSetActivePhoto(activePhoto, activePhoto);
            onSetActiveFilter(appliedFilter);
            onPush({ id: 'export' });
          }}
          className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-white px-[16px] text-[13px] font-medium leading-[18px] text-[#121212]"
        >
          完成
        </motion.button>
      </div>

      {/* Main Group Portrait Preview with Clickable Face Reticles */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[12px] py-[8px]">
        <div className="relative aspect-[3/4] max-h-full w-full overflow-hidden rounded-[22px] border border-[#38383a]/40 bg-[#18181a]">
          <motion.img
            src={activePhoto}
            alt="多人合照"
            animate={{ filter: groupFilter }}
            transition={{ duration: 0.14 }}
            className="size-full object-cover"
          />

          {/* Smooth / Soft-Focus Overlay */}
          {!comparingOriginal && effect.smoothOpacity > 0 && (
            <img
              src={activePhoto}
              alt=""
              style={{
                filter: 'blur(4px) brightness(1.06)',
                opacity: effect.smoothOpacity,
              }}
              className="pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-100"
            />
          )}

          {/* Warmth / Cool Soft-Light Layer */}
          {!comparingOriginal && (
            <div
              style={{
                backgroundColor: effect.warmthOverlayColor,
                mixBlendMode: 'soft-light',
              }}
              className="pointer-events-none absolute inset-0 transition-colors duration-100"
            />
          )}

          {/* 3 Clickable Face Reticles */}
          {GROUP_FACES.map((face) => {
            const isSelected = selectedPerson === face.id;
            const modeLabel = personModes[face.id];
            return (
              <motion.button
                key={face.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedPerson(face.id)}
                style={{ top: face.boxStyle.top, left: face.boxStyle.left }}
                className="absolute flex cursor-pointer flex-col items-center gap-[6px]"
              >
                <motion.div
                  animate={{
                    borderColor: isSelected ? '#e8d5b7' : 'rgba(255,255,255,0.6)',
                    scale: isSelected ? 1.03 : 1,
                    boxShadow: isSelected
                      ? '0 0 0 1px rgba(232,213,183,0.45)'
                      : 'none',
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                  style={{
                    width: face.boxStyle.width,
                    height: face.boxStyle.height,
                  }}
                  className="rounded-[12px] border-[1.5px]"
                />
                <motion.span
                  key={`${face.id}-${modeLabel}`}
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className={`rounded-full border px-[9px] py-[3px] text-[11px] leading-[14px] tracking-[0.1px] backdrop-blur-[12px] ${
                    isSelected
                      ? 'border-[#e8d5b7]/70 bg-[#1c1c1e]/85 text-[#e8d5b7]'
                      : 'border-[#38383a]/60 bg-[#1c1c1e]/75 text-[#f5f5f7]'
                  }`}
                >
                  {modeLabel}
                </motion.span>
              </motion.button>
            );
          })}

          <AnimatePresence>
            {comparingOriginal && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="pointer-events-none absolute left-[12px] top-[12px] rounded-full border border-white/20 bg-black/70 px-[11px] py-[5px] text-[11px] text-[#f5f5f7] backdrop-blur-md"
              >
                原图对比中 · 松手恢复
              </motion.div>
            )}
          </AnimatePresence>

          {/* Press-and-Hold Compare Original */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onPointerDown={() => setComparingOriginal(true)}
            onPointerUp={() => setComparingOriginal(false)}
            onPointerLeave={() => setComparingOriginal(false)}
            onPointerCancel={() => setComparingOriginal(false)}
            className={`absolute bottom-[12px] right-[12px] flex min-h-[44px] cursor-pointer items-center gap-[6px] rounded-full border px-[15px] backdrop-blur-[24px] select-none ${
              comparingOriginal
                ? 'border-[#e8d5b7] bg-[#e8d5b7]/20'
                : 'border-[#38383a]/60 bg-[#1c1c1e]/75'
            }`}
          >
            <img src={ASSETS.groupRetouch.compareSvg} alt="" className="size-[16px]" />
            <span
              className={`text-[11px] leading-[14px] tracking-[0.1px] ${
                comparingOriginal ? 'text-[#e8d5b7]' : 'text-[#f5f5f7]'
              }`}
            >
              对比原图
            </span>
          </motion.button>
        </div>
      </div>

      {/* Bottom Individual Retouch Panel */}
      <div className="flex w-full shrink-0 flex-col gap-[12px] border-t border-[#38383a]/60 bg-[#121212] px-[16px] pb-[24px] pt-[12px]">
        {/* 1. Person Avatar Switcher Row */}
        <div className="flex items-center justify-around px-[14px]">
          {GROUP_FACES.map((face) => {
            const isSelected = selectedPerson === face.id;
            const modeLabel = personModes[face.id];
            return (
              <motion.button
                key={face.id}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelectedPerson(face.id)}
                className="flex cursor-pointer flex-col items-center gap-[6px]"
              >
                <div className="relative flex size-[52px] items-center justify-center">
                  {isSelected && (
                    <motion.div
                      layoutId="group-avatar-ring"
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="absolute inset-0 rounded-full border-2 border-[#e8d5b7]"
                    />
                  )}
                  <div
                    className={`size-[46px] overflow-hidden rounded-full border bg-[#1c1c1e] ${
                      isSelected ? 'border-transparent' : 'border-[#38383a]/70'
                    }`}
                  >
                    <img
                      src={face.avatar}
                      alt={face.name}
                      className="size-full object-cover"
                    />
                  </div>
                </div>
                <motion.span
                  key={`${face.id}-label-${modeLabel}`}
                  initial={{ scale: 0.92 }}
                  animate={{ scale: 1 }}
                  className={`text-[11px] leading-[14px] tracking-[0.1px] ${
                    isSelected ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
                  }`}
                >
                  {modeLabel}
                </motion.span>
              </motion.button>
            );
          })}
        </div>

        {/* 2. Per-Person Mode Chips */}
        <div className="grid grid-cols-4 gap-[6px]">
          {MODES.map((mode) => {
            const isActive = activeMode === mode;
            return (
              <motion.button
                key={mode}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setPersonModes((prev) => ({ ...prev, [selectedPerson]: mode }))
                }
                className={`relative flex min-h-[40px] cursor-pointer items-center justify-center rounded-full text-[11px] leading-[14px] tracking-[0.1px] ${
                  isActive ? 'text-[#1c1c1f]' : 'bg-[#1c1c1f] text-[#a1a1a6]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="group-mode-chip"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#e8d5b7]"
                  />
                )}
                <span className="relative z-10 font-medium">{mode}</span>
              </motion.button>
            );
          })}
        </div>

        {/* 3. Intensity Slider */}
        <div className="px-[4px]">
          <PrecisionSlider
            label="强度微调"
            value={activeIntensity}
            min={0}
            max={100}
            labelSize="sm"
            onChange={(val) =>
              setPersonIntensity((prev) => ({ ...prev, [selectedPerson]: val }))
            }
          />
        </div>
      </div>
    </div>
  );
};
