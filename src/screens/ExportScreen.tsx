import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { ASSETS, EXPORT_PRESET_PHOTOS, getDefaultFrameForPhoto } from '../data/mockData';
import { ExportFrameId, PhotoPreset } from '../types/prototype';

interface ExportScreenProps {
  activePhoto: string;
  activeFrame: ExportFrameId;
  activeFilter: string;
  onSelectPhoto: (photo: PhotoPreset) => void;
  onSelectFrame: (frame: ExportFrameId) => void;
  onBack: () => void;
  onGoHome: () => void;
  onContinueShooting: () => void;
  onShowFeedback: (title: string, description: string) => void;
}

type WatermarkMode = 'params' | 'date' | 'hidden';

const EXPORT_TEMPLATES: {
  id: ExportFrameId;
  label: string;
  supportsInvert?: boolean;
}[] = [
  { id: 'none', label: '无边框' },
  { id: 'editorial', label: '小红书质感', supportsInvert: true },
  { id: 'minimal', label: 'Ins 极简留白', supportsInvert: true },
  { id: 'film', label: '胶片边框' },
  { id: 'polaroid', label: '拍立得经典' },
  { id: 'glass', label: '毛玻璃氛围' },
  { id: 'leica', label: '专业参数框', supportsInvert: true },
];

interface FrameStyleConfig {
  backgroundColor: string;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;
  borderRadius: number;
  borderColor: string;
  boxShadow: string;
  photoRadius: number;
}

function getFrameStyle(frame: ExportFrameId, isDarkInverted: boolean): FrameStyleConfig {
  const useDark = isDarkInverted && (frame === 'editorial' || frame === 'minimal' || frame === 'leica');

  switch (frame) {
    case 'none':
      return {
        backgroundColor: 'rgba(0, 0, 0, 0)',
        paddingTop: 0,
        paddingRight: 0,
        paddingBottom: 0,
        paddingLeft: 0,
        borderRadius: 20,
        borderColor: 'rgba(255, 255, 255, 0)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35)',
        photoRadius: 20,
      };
    case 'editorial':
      return {
        backgroundColor: useDark ? '#1C1C1E' : '#FFFFFF',
        paddingTop: 12,
        paddingRight: 12,
        paddingBottom: 44,
        paddingLeft: 12,
        borderRadius: 20,
        borderColor: useDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        photoRadius: 12,
      };
    case 'minimal':
      return {
        backgroundColor: useDark ? '#1C1C1E' : '#FAFAFA',
        paddingTop: 24,
        paddingRight: 24,
        paddingBottom: 56,
        paddingLeft: 24,
        borderRadius: 8,
        borderColor: useDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0)',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
        photoRadius: 2,
      };
    case 'film':
      return {
        backgroundColor: '#161618',
        paddingTop: 28,
        paddingRight: 14,
        paddingBottom: 28,
        paddingLeft: 14,
        borderRadius: 12,
        borderColor: '#2C2C2E',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.58)',
        photoRadius: 4,
      };
    case 'polaroid':
      return {
        backgroundColor: '#F4F1EA',
        paddingTop: 14,
        paddingRight: 14,
        paddingBottom: 58,
        paddingLeft: 14,
        borderRadius: 6,
        borderColor: 'rgba(218, 211, 198, 0.6)',
        boxShadow:
          'inset 0 1px 2px rgba(255, 255, 255, 0.85), inset 0 -2px 6px rgba(74, 69, 63, 0.12), 0 16px 36px rgba(0, 0, 0, 0.5)',
        photoRadius: 2,
      };
    case 'glass':
      return {
        backgroundColor: 'rgba(28, 28, 30, 0.5)',
        paddingTop: 14,
        paddingRight: 14,
        paddingBottom: 44,
        paddingLeft: 14,
        borderRadius: 20,
        borderColor: 'rgba(255, 255, 255, 0.22)',
        boxShadow: '0 18px 42px rgba(0, 0, 0, 0.55)',
        photoRadius: 12,
      };
    case 'leica':
      return {
        backgroundColor: useDark ? '#1C1C1E' : '#FFFFFF',
        paddingTop: 14,
        paddingRight: 14,
        paddingBottom: 52,
        paddingLeft: 14,
        borderRadius: 12,
        borderColor: useDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.06)',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.48)',
        photoRadius: 6,
      };
  }
}

const FILM_SPROCKETS = Array.from({ length: 8 });

export const ExportScreen: React.FC<ExportScreenProps> = ({
  activePhoto,
  activeFrame,
  activeFilter,
  onSelectPhoto,
  onSelectFrame,
  onBack,
  onGoHome,
  onContinueShooting,
  onShowFeedback,
}) => {
  const [saveRecipe, setSaveRecipe] = useState(true);
  const [isDarkFrame, setIsDarkFrame] = useState(false);
  const [watermarkMode, setWatermarkMode] = useState<WatermarkMode>('params');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const templateScrollRef = useRef<HTMLDivElement | null>(null);
  const templateItemRefs = useRef<Partial<Record<ExportFrameId, HTMLButtonElement | null>>>({});

  const photoChoices = useMemo(() => {
    const exists = EXPORT_PRESET_PHOTOS.some((p) => p.url === activePhoto);
    if (exists) return EXPORT_PRESET_PHOTOS;
    return [
      {
        id: 'current',
        url: activePhoto,
        label: '当前成片',
        defaultFrame: getDefaultFrameForPhoto(activePhoto),
      },
      ...EXPORT_PRESET_PHOTOS,
    ];
  }, [activePhoto]);

  const currentTemplateMeta =
    EXPORT_TEMPLATES.find((t) => t.id === activeFrame) ?? EXPORT_TEMPLATES[1];
  const supportsInvert = Boolean(currentTemplateMeta.supportsInvert);
  const effectiveDark = supportsInvert && isDarkFrame;
  const currentFrameStyle = getFrameStyle(activeFrame, effectiveDark);

  // Auto-center the selected template card inside the horizontal template strip
  useEffect(() => {
    const container = templateScrollRef.current;
    const activeCard = templateItemRefs.current[activeFrame];
    if (!container || !activeCard) return;

    const targetLeft =
      activeCard.offsetLeft - container.clientWidth / 2 + activeCard.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeFrame]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 1600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  // Horizontal swipe on main preview cycles previous/next Frame Layer
  const handleFrameSwipe = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const currentIndex = EXPORT_TEMPLATES.findIndex((t) => t.id === activeFrame);
    if (info.offset.x < -42 || info.velocity.x < -280) {
      const next = EXPORT_TEMPLATES[(currentIndex + 1) % EXPORT_TEMPLATES.length];
      onSelectFrame(next.id);
    } else if (info.offset.x > 42 || info.velocity.x > 280) {
      const prev =
        EXPORT_TEMPLATES[(currentIndex - 1 + EXPORT_TEMPLATES.length) % EXPORT_TEMPLATES.length];
      onSelectFrame(prev.id);
    }
  };

  const handleCycleWatermark = () => {
    const nextOrder: Record<WatermarkMode, WatermarkMode> = {
      params: 'date',
      date: 'hidden',
      hidden: 'params',
    };
    const labels: Record<WatermarkMode, string> = {
      params: '已切换为相机参数水印',
      date: '已切换为日期水印',
      hidden: '已隐藏底部水印（轻点底边可恢复）',
    };
    const nextMode = nextOrder[watermarkMode];
    setWatermarkMode(nextMode);
    setToastMsg(labels[nextMode]);
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Lightweight Floating Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            key={toastMsg}
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute left-1/2 top-[96px] z-40 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e8d5b7]/40 bg-[#1c1c1e]/90 px-[14px] py-[6px] text-[11px] font-medium text-[#e8d5b7] shadow-xl backdrop-blur-[16px]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-between px-[16px] pb-[4px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.exportPage.backSvg} alt="返回" className="size-[20px]" />
        </motion.button>

        <div className="flex items-center gap-[6px]">
          <img src={ASSETS.exportPage.savedCheckSvg} alt="" className="size-[16px]" />
          <span className="text-[17px] leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
            已保存至相册
          </span>
        </div>

        {/* Home Hub Reset Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onGoHome}
          aria-label="回到首页"
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.exportPage.homeSvg} alt="首页" className="size-[20px]" />
        </motion.button>
      </div>

      {/* Main Framed Portrait Preview + Template Selector */}
      <div className="flex min-h-0 flex-1 flex-col justify-between px-[16px] py-[4px]">
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-[8px]">
          <motion.div
            layout
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={handleFrameSwipe}
            initial={false}
            whileHover={activeFrame === 'polaroid' ? { rotate: 0 } : undefined}
            whileTap={activeFrame === 'polaroid' ? { rotate: 0, scale: 0.99 } : undefined}
            animate={{
              backgroundColor: currentFrameStyle.backgroundColor,
              paddingTop: currentFrameStyle.paddingTop,
              paddingRight: currentFrameStyle.paddingRight,
              paddingBottom: currentFrameStyle.paddingBottom,
              paddingLeft: currentFrameStyle.paddingLeft,
              borderRadius: currentFrameStyle.borderRadius,
              borderColor: currentFrameStyle.borderColor,
              boxShadow: currentFrameStyle.boxShadow,
              rotate: activeFrame === 'polaroid' ? -1 : 0,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative flex w-[216px] cursor-grab flex-col overflow-hidden border active:cursor-grabbing"
          >
            {/* 样式 6 (glass)：动态高模糊放大主图背景图层 */}
            <AnimatePresence>
              {activeFrame === 'glass' && (
                <motion.div
                  key={`glass-bg-${activePhoto}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <img
                    src={activePhoto}
                    alt=""
                    style={{
                      filter: 'blur(28px) brightness(0.65)',
                      transform: 'scale(1.15)',
                    }}
                    className="size-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/15" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* 样式 4 (film)：顶部胶片齿孔装饰图层 */}
            <AnimatePresence>
              {activeFrame === 'film' && (
                <motion.div
                  key="film-sprockets-top"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none relative z-10 mb-[6px] flex items-center justify-between px-[2px]"
                  style={{ position: 'absolute', left: 14, right: 14, top: 10 }}
                >
                  {FILM_SPROCKETS.map((_, idx) => (
                    <span
                      key={idx}
                      className="h-2 w-3 rounded-[2px] bg-[#09090B]"
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Inner Photo Container */}
            <motion.div
              layout
              animate={{ borderRadius: currentFrameStyle.photoRadius }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className={`relative z-10 aspect-[3/4] w-full overflow-hidden bg-[#18181a] ${
                activeFrame === 'glass' ? 'shadow-2xl' : ''
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto}
                  src={activePhoto}
                  alt="成片预览"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ filter: activeFilter }}
                  className="pointer-events-none size-full select-none object-cover"
                />
              </AnimatePresence>

              {/* Anchored 4K Lossless Badge */}
              <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-[4px] rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/80 px-[9px] py-[3px] backdrop-blur-[12px]">
                <span className="size-[6px] rounded-full bg-[#e8d5b7]" />
                <span className="text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
                  4K 无损 · 原图已备份
                </span>
              </div>

              {/* 样式 4 (film)：照片右下角复古暖橘色电子日期水印 */}
              <AnimatePresence>
                {activeFrame === 'film' && watermarkMode !== 'hidden' && (
                  <motion.button
                    key={`film-date-${watermarkMode}`}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCycleWatermark();
                    }}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="font-mono-tech absolute bottom-[8px] right-[10px] z-20 cursor-pointer text-[12px] font-semibold leading-none tracking-[0.12em] text-[#FF8A3D] drop-shadow-[0_0_6px_rgba(255,138,61,0.65)]"
                  >
                    &lsquo;26 12 05
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>

            {/* 样式 4 (film)：底部胶片齿孔装饰图层 */}
            <AnimatePresence>
              {activeFrame === 'film' && (
                <motion.div
                  key="film-sprockets-bottom"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none z-10 flex items-center justify-between px-[2px]"
                  style={{ position: 'absolute', left: 14, right: 14, bottom: 10 }}
                >
                  {FILM_SPROCKETS.map((_, idx) => (
                    <span
                      key={idx}
                      className="h-2 w-3 rounded-[2px] bg-[#09090B]"
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Interactive Clickable Bottom Chin Watermark Zone */}
            {activeFrame !== 'none' && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCycleWatermark();
                }}
                aria-label="点击切换底部水印样式"
                className="absolute inset-x-0 bottom-0 z-20 flex cursor-pointer items-center justify-center focus:outline-none"
                style={{
                  height:
                    activeFrame === 'polaroid'
                      ? 58
                      : activeFrame === 'minimal'
                      ? 56
                      : activeFrame === 'leica'
                      ? 52
                      : activeFrame === 'film'
                      ? 28
                      : 44,
                }}
              >
                <AnimatePresence mode="wait">
                  {watermarkMode === 'hidden' ? (
                    <motion.span
                      key="wm-hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.35 }}
                      exit={{ opacity: 0 }}
                      className="text-[9px] tracking-[0.12em] text-[#8E8E93]"
                    >
                      ·
                    </motion.span>
                  ) : activeFrame === 'editorial' ? (
                    <motion.div
                      key={`wm-ed-${watermarkMode}-${effectiveDark}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className={`flex w-full items-center px-[12px] ${
                        watermarkMode === 'date' ? 'justify-center' : 'justify-between'
                      }`}
                    >
                      {watermarkMode === 'params' && (
                        <span
                          className={`font-mono-tech text-[11px] font-medium leading-[14px] tracking-widest ${
                            effectiveDark ? 'text-[#E5E5EA]' : 'text-[#3A3A3C]'
                          }`}
                        >
                          LUMINA · 35MM
                        </span>
                      )}
                      <span
                        className={`font-mono-tech text-[11px] font-medium leading-[14px] tracking-widest ${
                          effectiveDark ? 'text-[#E5E5EA]' : 'text-[#3A3A3C]'
                        }`}
                      >
                        2026.12.05
                      </span>
                    </motion.div>
                  ) : activeFrame === 'minimal' ? (
                    <motion.div
                      key={`wm-min-${watermarkMode}-${effectiveDark}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="flex w-full items-center justify-center px-[24px]"
                    >
                      <span
                        className={`text-[10px] font-normal leading-[14px] tracking-[0.25em] ${
                          effectiveDark ? 'text-[#A1A1A6]' : 'text-[#8E8E93]'
                        }`}
                      >
                        {watermarkMode === 'date' ? '2026.12.05' : 'LUMINA STUDIO'}
                      </span>
                    </motion.div>
                  ) : activeFrame === 'polaroid' ? (
                    <motion.div
                      key={`wm-pol-${watermarkMode}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="flex w-full items-center justify-center px-[14px]"
                    >
                      <span
                        style={{
                          fontFamily: "'Georgia', 'Times New Roman', cursive, serif",
                        }}
                        className="text-[12px] italic leading-[16px] tracking-[0.03em] text-[#4A453F]"
                      >
                        {watermarkMode === 'date'
                          ? '2026.12.05'
                          : '2026.12.05 · Golden Hour'}
                      </span>
                    </motion.div>
                  ) : activeFrame === 'glass' ? (
                    <motion.div
                      key={`wm-glass-${watermarkMode}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="flex w-full items-center justify-center px-[14px]"
                    >
                      <span className="font-mono-tech text-[10px] font-medium tracking-[0.22em] text-white/90">
                        {watermarkMode === 'date' ? '2026.12.05' : 'LUMINA PRO · RAW'}
                      </span>
                    </motion.div>
                  ) : activeFrame === 'leica' ? (
                    <motion.div
                      key={`wm-leica-${watermarkMode}-${effectiveDark}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="flex w-full items-center justify-between px-[14px]"
                    >
                      <div className="flex items-center gap-[5px]">
                        <span
                          className={`text-[13px] font-bold tracking-[0.08em] ${
                            effectiveDark ? 'text-[#F5F5F7]' : 'text-[#121212]'
                          }`}
                        >
                          LUMINA
                        </span>
                        <span className="size-[7px] rounded-full bg-[#E53935]" />
                      </div>
                      <div className="flex flex-col items-end">
                        <span
                          className={`font-mono-tech text-[9px] font-semibold leading-[12px] tracking-[0.04em] ${
                            effectiveDark ? 'text-[#E5E5EA]' : 'text-[#1C1C1E]'
                          }`}
                        >
                          {watermarkMode === 'date'
                            ? '2026.12.05'
                            : '35mm  f/1.4  1/250s  ISO100'}
                        </span>
                        <span className="text-[8px] leading-[11px] tracking-[0.04em] text-[#8E8E93]">
                          Shot on Lumina Camera
                        </span>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.button>
            )}
          </motion.div>

          {/* Compact Quick-Switch Photo Thumbnails */}
          <div className="flex items-center gap-[8px] rounded-full border border-[#38383a]/50 bg-[#1c1c1e]/75 px-[8px] py-[4px] backdrop-blur-[12px]">
            {photoChoices.map((p) => {
              const isCurrent = p.url === activePhoto;
              return (
                <motion.button
                  key={p.id ?? p.url}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => onSelectPhoto(p)}
                  title={p.label ?? '切换成片'}
                  className={`relative size-[28px] shrink-0 cursor-pointer overflow-hidden rounded-[7px] transition-opacity ${
                    isCurrent ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  <img
                    src={p.url}
                    alt={p.label ?? ''}
                    className="size-full object-cover"
                  />
                  {isCurrent && (
                    <motion.div
                      layoutId="export-photo-thumb-ring"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-[7px] border-[1.5px] border-[#e8d5b7]"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Social Layout Template Strip (7 Horizontal Scrollable Cards) */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-[8px]">
              <span className="text-[13px] leading-[18px] text-[#f5f5f7]">社交排版模板</span>
              <AnimatePresence>
                {supportsInvert && (
                  <motion.button
                    key="invert-bg-pill"
                    type="button"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.16 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setIsDarkFrame((v) => !v)}
                    className="flex cursor-pointer items-center gap-[4px] rounded-full border border-[#38383a]/80 bg-[#1c1c1e] px-[8px] py-[2px] text-[10px] leading-[14px] text-[#f5f5f7]"
                  >
                    <span
                      className={`size-[8px] rounded-full border border-[#e8d5b7]/70 transition-colors ${
                        isDarkFrame ? 'bg-[#1C1C1E]' : 'bg-white'
                      }`}
                    />
                    <span>{isDarkFrame ? '黑底' : '白底'}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.span
                key={activeFrame}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="text-[11px] leading-[14px] tracking-[0.1px] text-[#e8d5b7]"
              >
                {currentTemplateMeta.label}
              </motion.span>
            </AnimatePresence>
          </div>

          <div
            ref={templateScrollRef}
            className="no-scrollbar -mx-[16px] flex gap-[8px] overflow-x-auto px-[16px] pb-[2px]"
          >
            {EXPORT_TEMPLATES.map((item) => {
              const isSelected = activeFrame === item.id;
              return (
                <motion.button
                  key={item.id}
                  ref={(el) => {
                    templateItemRefs.current[item.id] = el;
                  }}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectFrame(item.id)}
                  className={`relative flex h-[80px] w-[76px] shrink-0 cursor-pointer flex-col items-center justify-between rounded-xl border border-[#38383a]/60 p-[6px] transition-colors ${
                    isSelected ? 'bg-[#2c2c2e]' : 'bg-[#1c1c1e]'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="export-frame-active"
                      className="pointer-events-none absolute inset-0 z-10 rounded-xl border-2 border-[#E8D5B7]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <TemplateThumbPreview
                    frame={item.id}
                    photo={activePhoto}
                    filter={activeFilter}
                    isDark={isDarkFrame && Boolean(item.supportsInvert)}
                  />
                  <span
                    className={`w-full truncate text-center text-[10px] leading-[14px] tracking-[0.1px] transition-colors ${
                      isSelected ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom One-Tap Direct Share Panel */}
      <div className="flex w-full shrink-0 flex-col gap-[10px] rounded-t-[22px] border-t border-[#38383a]/60 bg-[#1c1c1e] px-[16px] pb-[22px] pt-[12px]">
        <p className="text-center text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
          一键直享至社交平台（自动匹配最佳画幅）
        </p>

        <div className="grid grid-cols-5 gap-[6px]">
          {[
            { label: '小红书', icon: ASSETS.exportPage.xhsSvg },
            { label: '朋友圈', icon: ASSETS.exportPage.momentsSvg },
            { label: '微信好友', icon: ASSETS.exportPage.wechatSvg },
            { label: 'Instagram', icon: ASSETS.exportPage.insSvg },
            { label: '更多', icon: ASSETS.exportPage.moreSvg },
          ].map((item) => (
            <motion.button
              key={item.label}
              type="button"
              whileTap={{ scale: 0.93 }}
              onClick={() =>
                onShowFeedback(
                  `分享至${item.label}`,
                  `已使用「${currentTemplateMeta.label}」导出 4K 无损图片并准备调起 ${item.label}。`
                )
              }
              className="flex cursor-pointer flex-col items-center gap-[4px]"
            >
              <div className="flex size-[44px] items-center justify-center rounded-[12px] border border-[#38383a]/60 bg-[#2c2c2e]">
                <img src={item.icon} alt={item.label} className="size-[20px]" />
              </div>
              <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Quick Loop Row */}
        <div className="flex items-center justify-between border-t border-[#38383a]/40 pt-[8px]">
          <button
            type="button"
            onClick={() => setSaveRecipe((v) => !v)}
            className="flex min-h-[44px] cursor-pointer items-center gap-[8px]"
          >
            <div
              className={`flex h-[24px] w-[40px] items-center rounded-full p-[2px] transition-colors ${
                saveRecipe ? 'bg-[#e8d5b7]' : 'bg-[#3a3a3c]'
              }`}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 480, damping: 28 }}
                className={`size-[20px] rounded-full bg-white shadow ${
                  saveRecipe ? 'ml-auto' : 'mr-auto'
                }`}
              />
            </div>
            <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
              存为我的常用配方
            </span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={onContinueShooting}
            className="flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border border-[#e8d5b7]/80 px-[17px] text-[13px] leading-[18px] text-[#e8d5b7]"
          >
            继续拍摄
          </motion.button>
        </div>
      </div>
    </div>
  );
};

interface TemplateThumbPreviewProps {
  frame: ExportFrameId;
  photo: string;
  filter: string;
  isDark: boolean;
}

const TemplateThumbPreview: React.FC<TemplateThumbPreviewProps> = ({
  frame,
  photo,
  filter,
  isDark,
}) => {
  const thumbMap: Record<ExportFrameId, { wrap: string; img: string }> = {
    none: { wrap: 'bg-transparent p-0 rounded-[7px]', img: 'rounded-[7px]' },
    editorial: {
      wrap: `${isDark ? 'bg-[#1C1C1E]' : 'bg-white'} px-[4px] pb-[7px] pt-[3px] rounded-[6px]`,
      img: 'rounded-[3px]',
    },
    minimal: {
      wrap: `${isDark ? 'bg-[#1C1C1E]' : 'bg-[#FAFAFA]'} px-[7px] pb-[9px] pt-[5px] rounded-[4px]`,
      img: 'rounded-[1px]',
    },
    film: {
      wrap: 'border border-[#2C2C2E] bg-[#161618] px-[4px] py-[5px] rounded-[5px]',
      img: 'rounded-[2px]',
    },
    polaroid: {
      wrap: 'bg-[#F4F1EA] px-[4px] pb-[9px] pt-[3px] rounded-[3px] -rotate-2',
      img: 'rounded-[1px]',
    },
    glass: {
      wrap: 'relative border border-white/25 bg-black/40 p-[5px] rounded-[6px]',
      img: 'rounded-[3px]',
    },
    leica: {
      wrap: `${isDark ? 'bg-[#1C1C1E]' : 'bg-white'} px-[4px] pb-[8px] pt-[3px] rounded-[4px]`,
      img: 'rounded-[2px]',
    },
  };

  const cls = thumbMap[frame];

  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden ${cls.wrap}`}>
      {frame === 'glass' && (
        <img
          src={photo}
          alt=""
          style={{ filter: 'blur(6px) brightness(0.65)' }}
          className="absolute inset-0 size-full scale-110 object-cover"
        />
      )}
      <img
        src={photo}
        alt={frame}
        style={{ filter }}
        className={`relative z-[1] size-full object-cover ${cls.img}`}
      />
      {frame === 'leica' && (
        <span className="absolute bottom-[3px] left-[5px] z-[2] size-[3px] rounded-full bg-[#E53935]" />
      )}
    </div>
  );
};
