import React, { useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { ASSETS, SCENE_PRESETS } from '../data/mockData';
import { PrecisionSlider } from '../components/PrecisionSlider';
import { StackRoute } from '../types/prototype';

interface CaptureScreenProps {
  initialSceneDrawer?: boolean;
  activePhoto: string;
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
  onOpenAlbum: () => void;
}

export const CaptureScreen: React.FC<CaptureScreenProps> = ({
  initialSceneDrawer = false,
  activePhoto,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
  onOpenAlbum,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(initialSceneDrawer);
  const [selectedSceneId, setSelectedSceneId] = useState(SCENE_PRESETS[0].id);
  const [textureLevel, setTextureLevel] = useState(68);
  const [flashMode, setFlashMode] = useState(false);
  const [isFrontLens, setIsFrontLens] = useState(false);
  const [comparingOriginal, setComparingOriginal] = useState(false);
  const [shutterFlashing, setShutterFlashing] = useState(false);
  const [focusPoint, setFocusPoint] = useState<{ x: number; y: number } | null>(null);

  const activeScene =
    SCENE_PRESETS.find((s) => s.id === selectedSceneId) ?? SCENE_PRESETS[0];

  const handleSelectScene = (sceneId: string) => {
    setSelectedSceneId(sceneId);
    const found = SCENE_PRESETS.find((s) => s.id === sceneId);
    if (found) setTextureLevel(found.textureDefault);
  };

  const capturedFilter = `${activeScene.filterCss} brightness(${(
    1 +
    (textureLevel - 50) * 0.0012
  ).toFixed(3)})`;

  const handleShutter = () => {
    setShutterFlashing(true);
    setTimeout(() => {
      setShutterFlashing(false);
      onSetActivePhoto(activePhoto, activePhoto);
      onSetActiveFilter(comparingOriginal ? 'none' : capturedFilter);
      onPush({ id: 'light-retouch' });
    }, 180);
  };

  const handleDrawerDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 70 || info.velocity.y > 380) {
      setDrawerOpen(false);
    }
  };

  const handleViewfinderTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 36), rect.width - 36);
    const y = Math.min(Math.max(e.clientY - rect.top, 44), rect.height - 44);
    setFocusPoint({ x, y });
  };

  const liveFilter = comparingOriginal
    ? 'none'
    : `${activeScene.filterCss} brightness(${(1 + (textureLevel - 50) * 0.0012).toFixed(3)})`;

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Top Camera Action Row & AI Scene Capsule */}
      <div className="flex w-full shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setFlashMode((v) => !v)}
          title="切换闪光灯"
          className={`flex size-[44px] cursor-pointer items-center justify-center rounded-full border backdrop-blur-[24px] transition-colors ${
            flashMode
              ? 'border-[#e8d5b7] bg-[#e8d5b7]/20'
              : 'border-[#38383b] bg-[#1c1c1e]/75'
          }`}
        >
          <img
            src={ASSETS.capture.flashSvg}
            alt="闪光灯"
            className="size-[20px]"
          />
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setDrawerOpen(true)}
          className="flex min-h-[44px] cursor-pointer items-center gap-[6px] rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/80 px-[14px] backdrop-blur-[24px]"
        >
          <img src={ASSETS.capture.aiSparkleSvg} alt="" className="size-[16px]" />
          <span className="text-[13px] font-medium leading-[18px] text-[#f5f5f7]">
            {activeScene.pillText}
          </span>
          <motion.img
            animate={{ rotate: drawerOpen ? 180 : 0 }}
            src={ASSETS.capture.chevronDownSvg}
            alt=""
            className="size-[14px]"
          />
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsFrontLens((v) => !v)}
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <motion.img
            animate={{ rotate: isFrontLens ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            src={ASSETS.capture.flipCameraSvg}
            alt="翻转镜头"
            className="size-[20px]"
          />
        </motion.button>
      </div>

      {/* Main 3:4 Portrait Viewfinder */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[12px] py-[8px]">
        <div
          onClick={handleViewfinderTap}
          className="relative aspect-[3/4] max-h-full w-full overflow-hidden rounded-[22px] border border-[#38383a]/40 bg-[#18181a]"
        >
          <motion.img
            src={activePhoto}
            alt="取景画面"
            animate={{
              scaleX: isFrontLens ? -1 : 1,
              filter: drawerOpen ? 'blur(8px) brightness(0.75)' : liveFilter,
            }}
            transition={{ duration: 0.22 }}
            className="size-full object-cover"
          />

          {/* Subtle Focus Reticle */}
          <motion.div
            animate={
              focusPoint
                ? {
                    left: focusPoint.x,
                    top: focusPoint.y,
                    scale: [1.15, 1],
                  }
                : {
                    left: '69%',
                    top: '28%',
                    scale: 1,
                  }
            }
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="pointer-events-none absolute h-[58px] w-[53px] -translate-x-1/2 -translate-y-1/2 rounded-[12px] border border-[#e8d5b7]/75"
          >
            <div className="absolute left-1/2 top-[-3px] h-[2px] w-[8px] -translate-x-1/2 bg-[#e8d5b7]" />
            <div className="absolute bottom-[-3px] left-1/2 h-[2px] w-[8px] -translate-x-1/2 bg-[#e8d5b7]" />
          </motion.div>

          {/* Back to Home Pill Top-Left inside viewfinder */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onBack();
            }}
            className="pointer-events-auto absolute left-[12px] top-[12px] z-50 flex cursor-pointer items-center gap-[4px] rounded-full border border-[#38383a]/50 bg-[#1c1c1e]/70 px-[10px] py-[5px] text-[11px] text-[#f5f5f7] backdrop-blur-[12px]"
          >
            <img src={ASSETS.lightRetouch.backSvg} alt="" className="size-[13px]" />
            <span>返回</span>
          </motion.button>

          {/* Comparing Original Pill */}
          <AnimatePresence>
            {comparingOriginal && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="pointer-events-none absolute right-[12px] top-[12px] rounded-full border border-white/20 bg-black/70 px-[10px] py-[4px] text-[11px] text-[#f5f5f7] backdrop-blur-md"
              >
                原图直出 · 松手恢复
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Aspect & Texture Pill */}
          <div className="pointer-events-none absolute bottom-[12px] left-[12px] flex items-center gap-[6px] rounded-full border border-[#38383a]/50 bg-[#1c1c1e]/70 px-[11px] py-[5px] backdrop-blur-[12px]">
            <span className="size-[6px] rounded-full bg-[#e8d5b7]" />
            <span className="font-mono-tech text-[12px] font-medium leading-[16px] text-[#f5f5f7]">
              3:4 · 原生肌理
            </span>
          </div>

          {/* Shutter Capture Flash */}
          <AnimatePresence>
            {shutterFlashing && (
              <motion.div
                initial={{ opacity: 0.9 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="pointer-events-none absolute inset-0 bg-white"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Minimal Control Deck */}
      <div className="flex w-full shrink-0 flex-col gap-[14px] bg-[#121212] px-[20px] pb-[24px] pt-[6px]">
        <div className="px-[8px]">
          <PrecisionSlider
            label="原生肌理"
            value={textureLevel}
            min={0}
            max={100}
            onChange={setTextureLevel}
          />
        </div>

        {/* 3-Action Shutter Bar */}
        <div className="flex w-full items-center justify-between px-[30px] py-[4px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenAlbum}
            className="size-[48px] cursor-pointer overflow-hidden rounded-[12px] border border-[#38383a]/80 bg-[#1c1c1e]"
          >
            <img
              src={ASSETS.capture.albumThumb}
              alt="相册"
              className="size-full object-cover"
            />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            onClick={handleShutter}
            aria-label="拍照"
            className="flex size-[76px] cursor-pointer items-center justify-center rounded-full border-[3px] border-white/90 p-[6px]"
          >
            <div className="size-full rounded-full bg-white" />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onPointerDown={() => setComparingOriginal(true)}
            onPointerUp={() => setComparingOriginal(false)}
            onPointerLeave={() => setComparingOriginal(false)}
            onPointerCancel={() => setComparingOriginal(false)}
            className={`flex size-[48px] cursor-pointer flex-col items-center justify-center gap-[2px] rounded-full border backdrop-blur-[24px] select-none ${
              comparingOriginal
                ? 'border-[#e8d5b7] bg-[#e8d5b7]/20'
                : 'border-[#38383a]/60 bg-[#1c1c1e]/80'
            }`}
          >
            <img src={ASSETS.capture.compareSvg} alt="" className="size-[18px]" />
            <span
              className={`text-[10px] leading-[11px] ${
                comparingOriginal ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
              }`}
            >
              原图
            </span>
          </motion.button>
        </div>
      </div>

      {/* Half-Screen AI Contextual Filter Recommendation Sheet */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="scene-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)}
            className="pointer-events-auto absolute inset-0 z-50 flex flex-col justify-end bg-black/45 backdrop-blur-[6px]"
          >
            <motion.div
              key="scene-drawer"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 260 }}
              dragElastic={{ top: 0.04, bottom: 0.4 }}
              onDragEnd={handleDrawerDragEnd}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full flex-col gap-[14px] rounded-t-[26px] border-t border-[#38383a]/70 bg-[#1c1c1e]/95 px-[20px] pb-[34px] pt-[10px] backdrop-blur-[24px]"
            >
              {/* Draggable Grabber Pill */}
              <div className="flex w-full cursor-grab justify-center py-[6px] active:cursor-grabbing">
                <div className="h-[4px] w-[42px] rounded-full bg-white/30" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[17px] font-semibold leading-[22px] text-[#f5f5f7]">
                    AI 情境滤镜推荐
                  </h3>
                  <p className="text-[12px] text-[#a1a1a6]">
                    向下轻滑横条可收起面板
                  </p>
                </div>
                <span className="rounded-full border border-[#e8d5b7]/40 bg-[#e8d5b7]/10 px-[10px] py-[4px] text-[11px] text-[#e8d5b7]">
                  智能识别中
                </span>
              </div>

              <div className="flex flex-col gap-[10px]">
                {SCENE_PRESETS.map((scene) => {
                  const isActive = scene.id === selectedSceneId;
                  return (
                    <motion.button
                      key={scene.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectScene(scene.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[16px] border px-[14px] py-[12px] text-left transition-colors ${
                        isActive
                          ? 'border-[#e8d5b7] bg-[#2c2c2e]'
                          : 'border-[#38383a]/60 bg-[#18181a]'
                      }`}
                    >
                      <div className="flex flex-col gap-[2px]">
                        <div className="flex items-center gap-[8px]">
                          <span
                            className={`text-[14px] font-medium ${
                              isActive ? 'text-[#e8d5b7]' : 'text-[#f5f5f7]'
                            }`}
                          >
                            {scene.label}
                          </span>
                          <span className="rounded-full bg-white/5 px-[7px] py-[2px] text-[10px] text-[#a1a1a6]">
                            {scene.recommendedFor}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#a1a1a6]">
                          {scene.subtitle}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[12px] text-[#e8d5b7]">
                        {scene.textureDefault}%
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setDrawerOpen(false)}
                className="mt-[2px] flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#e8d5b7] text-[14px] font-medium text-[#1c1c1e]"
              >
                应用当前情境取景
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
