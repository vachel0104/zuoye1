import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS, ONBOARDING_OPTIONS } from '../data/mockData';
import { OnboardingStyleId } from '../types/prototype';

interface OnboardingScreenProps {
  selectedStyle: OnboardingStyleId;
  onSelectStyle: (id: OnboardingStyleId) => void;
  onComplete: () => void;
  onShowFeedback: (title: string, description: string) => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  selectedStyle,
  onSelectStyle,
  onComplete,
  onShowFeedback,
}) => {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Skip Button Row */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-end px-[20px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onComplete}
          className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-[9px] text-[13px] leading-[18px] text-[#a1a1a6] transition-colors hover:text-[#f5f5f7]"
        >
          跳过
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col justify-center gap-[28px] overflow-y-auto px-[20px]">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[28px] font-medium leading-[34px] tracking-[-0.3px] text-[#f5f5f7]">
            定制你的原生镜头
          </h1>
          <p className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#a1a1a6]">
            选择常用风格，为你匹配专属首页与默认质感，随时可更改
          </p>
        </div>

        <div className="flex flex-col gap-[16px]">
          {ONBOARDING_OPTIONS.map((opt) => {
            const isSelected = selectedStyle === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectStyle(opt.id)}
                className={`flex min-h-[104px] w-full cursor-pointer items-center gap-[14px] rounded-[22px] border p-[15px] text-left transition-colors ${
                  isSelected
                    ? 'border-[#e8d5b7] bg-[#1c1c1e]'
                    : 'border-[#38383b] bg-[#1c1c1e] hover:border-[#525256]'
                }`}
              >
                <div className="size-[80px] shrink-0 overflow-hidden rounded-[12px] bg-[#18181a]">
                  <img
                    src={opt.image}
                    alt={opt.title}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <span className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
                    {opt.title}
                  </span>
                  <span className="text-[11px] leading-[15.13px] tracking-[0.1px] text-[#a1a1a6]">
                    {opt.subtitle}
                  </span>
                </div>
                <motion.div
                  initial={false}
                  animate={{
                    scale: isSelected ? 1 : 0.94,
                    backgroundColor: isSelected ? '#e8d5b7' : '#38383b',
                    borderColor: isSelected ? '#e8d5b7' : '#636366',
                  }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className="flex size-[24px] shrink-0 items-center justify-center rounded-full border"
                >
                  {isSelected && (
                    <motion.img
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                      src={ASSETS.onboarding.checkSvg}
                      alt=""
                      className="size-[14px]"
                    />
                  )}
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="flex shrink-0 flex-col gap-[10px] bg-[#121212] px-[20px] pb-[22px] pt-[12px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onComplete}
          className="flex h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-[#e8d5b7] text-[15px] font-medium tracking-[-0.1px] text-[#1c1c1e]"
        >
          开启专属体验
        </motion.button>

        <div className="flex min-h-[44px] items-center justify-center gap-[4px] text-[11px] tracking-[0.1px]">
          <span className="text-[#a1a1a6]">无需注册即可体验 · 已有账号？</span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              onShowFeedback('账号登录', '当前为交互原型演示，无需登录即可体验全部拍照与修图功能。')
            }
            className="cursor-pointer px-[4px] py-[8px] text-[#e8d5b7]"
          >
            立即登录
          </motion.button>
        </div>
      </div>
    </div>
  );
};
