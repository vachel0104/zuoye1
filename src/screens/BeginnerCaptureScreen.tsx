import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { StackRoute } from '../types/prototype';

interface BeginnerCaptureScreenProps {
  activePhoto: string;
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
  onOpenAlbum: () => void;
  onShowFeedback: (title: string, description: string) => void;
}

export const BeginnerCaptureScreen: React.FC<BeginnerCaptureScreenProps> = ({
  activePhoto,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
  onOpenAlbum,
  onShowFeedback,
}) => {
  const [beautyOn, setBeautyOn] = useState(true);
  const [flashOn, setFlashOn] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [shutterFlash, setShutterFlash] = useState(false);

  const liveFilter = beautyOn
    ? 'brightness(1.05) contrast(1.01) saturate(1.06)'
    : 'brightness(0.97) contrast(0.98) saturate(0.95)';

  const handleCapture = () => {
    setShutterFlash(true);
    setTimeout(() => {
      setShutterFlash(false);
      onSetActivePhoto(activePhoto, activePhoto);
      onSetActiveFilter(liveFilter);
      onPush({ id: 'export' });
    }, 180);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Simplified Large-Label Header */}
      <div className="flex w-full shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => setFlashOn((v) => !v)}
          onDoubleClick={onBack}
          className={`flex min-h-[48px] min-w-[48px] cursor-pointer flex-col items-center justify-center rounded-[16px] border px-[9px] py-[6px] ${
            flashOn
              ? 'border-[#e8d5b7] bg-[#e8d5b7]/15'
              : 'border-[#38383b] bg-[#1c1c1e]/80'
          }`}
        >
          <img src={ASSETS.beginner.flashSvg} alt="闪光灯" className="size-[20px]" />
          <span className="text-[11px] leading-[14px] text-[#f5f5f7]">
            {flashOn ? '补光开' : '闪光灯'}
          </span>
        </motion.button>

        {/* Soft Green AI Status Pill (Tap to go back or toggle hint) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onBack}
          title="点击返回首页"
          className="flex min-h-[44px] cursor-pointer items-center gap-[6px] rounded-full border border-[#34c759]/40 bg-[#34c759]/15 px-[15px]"
        >
          <span className="size-[8px] rounded-full bg-[#34c759]" />
          <span className="text-[13px] font-semibold leading-[18px] text-[#34c759]">
            {beautyOn ? 'AI 已自动调光 · 亲子人像' : '原相机直出 · 点击返回'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => setFlipped((v) => !v)}
          className="flex min-h-[48px] min-w-[48px] cursor-pointer flex-col items-center justify-center rounded-[16px] border border-[#38383a]/60 bg-[#1c1c1e]/80 px-[12px] py-[6px]"
        >
          <motion.img
            animate={{ rotate: flipped ? 180 : 0 }}
            src={ASSETS.beginner.flipSvg}
            alt="翻转"
            className="size-[20px]"
          />
          <span className="text-[11px] leading-[14px] text-[#f5f5f7]">翻转</span>
        </motion.button>
      </div>

      {/* Main Outdoor Portrait Viewfinder */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[12px] py-[8px]">
        <div className="relative aspect-[3/4] max-h-full w-full overflow-hidden rounded-[22px] border border-[#38383a]/40 bg-[#18181a]">
          <motion.img
            src={activePhoto}
            alt="亲子合照取景"
            animate={{
              scaleX: flipped ? -1 : 1,
              filter: liveFilter,
            }}
            transition={{ duration: 0.22 }}
            className="size-full object-cover"
          />

          <AnimatePresence>
            {shutterFlash && (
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

      {/* Zero-Learning-Curve Action Dock */}
      <div className="flex w-full shrink-0 flex-col items-center gap-[14px] bg-[#121212] px-[20px] pb-[24px] pt-[6px]">
        {/* Mode Toggle Capsule */}
        <div className="flex items-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/85 p-[5px] backdrop-blur-[24px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setBeautyOn(true)}
            className={`relative min-h-[44px] cursor-pointer rounded-full px-[20px] text-[18px] leading-[24px] tracking-[-0.15px] transition-colors ${
              beautyOn ? 'text-[#1c1c1e]' : 'text-[#a1a1a6]'
            }`}
          >
            {beautyOn && (
              <motion.div
                layoutId="beginner-mode-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#e8d5b7]"
              />
            )}
            <span className="relative z-10 font-medium">自然美颜：开</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setBeautyOn(false)}
            className={`relative min-h-[44px] cursor-pointer rounded-full px-[20px] text-[18px] leading-[24px] tracking-[-0.15px] transition-colors ${
              !beautyOn ? 'text-[#1c1c1e]' : 'text-[#a1a1a6]'
            }`}
          >
            {!beautyOn && (
              <motion.div
                layoutId="beginner-mode-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#e8d5b7]"
              />
            )}
            <span className="relative z-10 font-medium">原相机</span>
          </motion.button>
        </div>

        {/* Large 3-Column Bottom Bar */}
        <div className="flex w-full items-center justify-around px-[8px] py-[4px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenAlbum}
            className="flex cursor-pointer flex-col items-center gap-[6px]"
          >
            <div className="size-[56px] overflow-hidden rounded-[12px] border border-[#38383a]/80 bg-[#1c1c1e]">
              <img
                src={ASSETS.beginner.albumThumb}
                alt="相册"
                className="size-full object-cover"
              />
            </div>
            <span className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#f5f5f7]">
              相册
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            onClick={handleCapture}
            className="flex cursor-pointer flex-col items-center gap-[6px]"
          >
            <div className="flex size-[80px] items-center justify-center rounded-full border-4 border-[#e8d5b7]/50 bg-white/10 p-[8px]">
              <div className="size-full rounded-full bg-white" />
            </div>
            <span className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#f5f5f7]">
              点击拍照
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              onShowFeedback('一键发微信', '已自动将高清亲子成片排版并调起微信好友分享。')
            }
            className="flex cursor-pointer flex-col items-center gap-[6px]"
          >
            <div className="flex size-[56px] items-center justify-center rounded-full border border-[#34c759]/50 bg-[#34c759]/20">
              <img src={ASSETS.beginner.wechatSvg} alt="" className="size-[28px]" />
            </div>
            <span className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#f5f5f7]">
              一键发微信
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
};
