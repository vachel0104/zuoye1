import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { PrecisionSlider } from '../components/PrecisionSlider';
import { StackRoute } from '../types/prototype';
import { computeRetouchEffect } from '../utils/retouchFilter';

interface MensRetouchScreenProps {
  activePhoto: string;
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
}

type MensScene = '职场形象' | '日常聚会' | '户外阳光';
type MensParamKey = 'brighten' | 'deoil' | 'darkCircle' | 'texture';

const SCENES: { id: MensScene; headerTitle: string; presets: Record<MensParamKey, number> }[] = [
  {
    id: '职场形象',
    headerTitle: '男士自然 · 职场模式',
    presets: { brighten: 25, deoil: 48, darkCircle: 30, texture: 82 },
  },
  {
    id: '日常聚会',
    headerTitle: '男士自然 · 聚会模式',
    presets: { brighten: 32, deoil: 40, darkCircle: 35, texture: 76 },
  },
  {
    id: '户外阳光',
    headerTitle: '男士自然 · 户外模式',
    presets: { brighten: 18, deoil: 55, darkCircle: 22, texture: 88 },
  },
];

const TOOLS: { key: MensParamKey; label: string; icon: string }[] = [
  { key: 'brighten', label: '自然提亮', icon: ASSETS.mensRetouch.brightenSvg },
  { key: 'deoil', label: '去油光', icon: ASSETS.mensRetouch.deoilSvg },
  { key: 'darkCircle', label: '淡化黑眼圈', icon: ASSETS.mensRetouch.darkCircleSvg },
  { key: 'texture', label: '保留肌理', icon: ASSETS.mensRetouch.textureSvg },
];

export const MensRetouchScreen: React.FC<MensRetouchScreenProps> = ({
  activePhoto,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
}) => {
  const [scene, setScene] = useState<MensScene>('职场形象');
  const [activeTool, setActiveTool] = useState<MensParamKey>('brighten');
  const [values, setValues] = useState<Record<MensParamKey, number>>({
    brighten: 25,
    deoil: 48,
    darkCircle: 30,
    texture: 82,
  });
  const [comparingOriginal, setComparingOriginal] = useState(false);

  const currentSceneObj = SCENES.find((s) => s.id === scene)!;
  const currentToolObj = TOOLS.find((t) => t.key === activeTool)!;

  const handleSelectScene = (nextScene: MensScene) => {
    setScene(nextScene);
    const found = SCENES.find((s) => s.id === nextScene);
    if (found) setValues({ ...found.presets });
  };

  const effect = computeRetouchEffect({
    brightness: values.brighten,
    contrast: values.texture,
    saturate: 100 - values.deoil * 0.55,
    warmth: 50 - (values.deoil - 50) * 0.65,
    smooth: values.darkCircle * 0.7 + (100 - values.texture) * 0.25,
  });
  const appliedFilter = effect.cssFilter;
  const retouchFilter = comparingOriginal
    ? 'contrast(0.96) brightness(0.95) saturate(1.06)'
    : appliedFilter;

  useEffect(() => {
    onSetActiveFilter(appliedFilter);
  }, [appliedFilter, onSetActiveFilter]);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Top Navigation */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.mensRetouch.backSvg} alt="返回" className="size-[20px]" />
        </motion.button>

        <span className="text-[13px] font-medium leading-[18px] text-[#f5f5f7]">
          {currentSceneObj.headerTitle}
        </span>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            onSetActivePhoto(activePhoto, activePhoto);
            onSetActiveFilter(appliedFilter);
            onPush({ id: 'export' });
          }}
          className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-white px-[20px] text-[13px] font-medium leading-[18px] text-[#121212]"
        >
          完成
        </motion.button>
      </div>

      {/* Main Portrait Preview */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[12px] py-[8px]">
        <div className="relative aspect-[3/4] max-h-full w-full overflow-hidden rounded-[22px] border border-[#38383a]/40 bg-[#18181a]">
          <motion.img
            src={activePhoto}
            alt="男士自然人像"
            animate={{ filter: retouchFilter }}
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

          {/* Press-and-Hold Compare Pill */}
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
            <img src={ASSETS.mensRetouch.compareSvg} alt="" className="size-[16px]" />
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

      {/* Bottom Adjustment Panel */}
      <div className="flex w-full shrink-0 flex-col gap-[12px] rounded-t-[22px] border-t border-[#38383a]/60 bg-[#1c1c1e]/85 px-[16px] pb-[24px] pt-[13px] backdrop-blur-[24px]">
        {/* Scenario Segmented Tabs */}
        <div className="grid grid-cols-3 gap-[6px] rounded-full border border-[#38383a]/40 bg-[#18181a] p-[4px]">
          {SCENES.map((item) => {
            const isActive = scene === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectScene(item.id)}
                className={`relative flex min-h-[36px] cursor-pointer items-center justify-center rounded-full text-[11px] leading-[14px] tracking-[0.1px] transition-colors ${
                  isActive ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mens-scene-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#2c2c2e]"
                  />
                )}
                <span className="relative z-10">{item.id}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Precision Camera Exposure Ruler Slider */}
        <div className="px-[8px]">
          <PrecisionSlider
            label={currentToolObj.label}
            value={values[activeTool]}
            min={0}
            max={100}
            unit=""
            showPlusSign
            variant="ruler"
            onChange={(val) =>
              setValues((prev) => ({ ...prev, [activeTool]: val }))
            }
          />
        </div>

        {/* 4 Pragmatic Men's Adjustment Icons */}
        <div className="grid grid-cols-4 gap-[8px]">
          {TOOLS.map((tool) => {
            const isActive = activeTool === tool.key;
            return (
              <motion.button
                key={tool.key}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveTool(tool.key)}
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
                    isActive ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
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
