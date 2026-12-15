import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { OnboardingStyleId, StackRoute } from '../types/prototype';

interface ProfileScreenProps {
  preferredStyle: OnboardingStyleId;
  onChangePreferredStyle: (id: OnboardingStyleId) => void;
  onPush: (route: StackRoute) => void;
  onShowFeedback: (title: string, description: string) => void;
}

const STYLE_LABELS: { id: OnboardingStyleId; label: string }[] = [
  { id: 'natural', label: '自然原生' },
  { id: 'mens', label: '男士清爽' },
  { id: 'beginner', label: '极简一键拍' },
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  preferredStyle,
  onChangePreferredStyle,
  onPush,
  onShowFeedback,
}) => {
  return (
    <div className="flex h-full w-full flex-col bg-[#121212] pt-[44px]">
      <div className="flex min-h-[44px] shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <h1 className="text-[20px] font-medium leading-[26px] tracking-[-0.2px] text-[#f5f5f7]">
          我的
        </h1>
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() =>
            onShowFeedback('账号与存储', '当前所有成片与 4K 原图均保存在本地安全沙盒相册中。')
          }
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
        >
          <img src={ASSETS.home.settingsSvg} alt="设置" className="size-[20px]" />
        </motion.button>
      </div>

      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-[16px] overflow-y-auto px-[16px] pb-[96px] pt-[4px]">
        {/* User Summary Card */}
        <div className="flex items-center gap-[14px] rounded-[22px] border border-[#2c2c2e] bg-[#1c1c1e] p-[16px]">
          <div className="size-[56px] overflow-hidden rounded-full border border-[#e8d5b7]/50 bg-[#18181a]">
            <img
              src={ASSETS.onboarding.naturalImg}
              alt="头像"
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col gap-[3px]">
            <span className="text-[17px] font-semibold text-[#f5f5f7]">
              Lumina 创作者
            </span>
            <span className="text-[12px] text-[#a1a1a6]">
              已备份 12 张 4K 无损原图 · 3 个常用配方
            </span>
          </div>
        </div>

        {/* Pro Banner */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => onPush({ id: 'pro' })}
          className="flex w-full cursor-pointer items-center justify-between rounded-[22px] border border-[#e8d5b7]/45 bg-gradient-to-r from-[#231f18] to-[#1c1c1e] p-[16px] text-left"
        >
          <div className="flex flex-col gap-[3px]">
            <span className="text-[15px] font-semibold text-[#e8d5b7]">
              Lumina Pro · 电影级原生质感
            </span>
            <span className="text-[11px] text-[#a1a1a6]">
              解锁设计师配方库与 4K 无损胶片边框
            </span>
          </div>
          <span className="rounded-full bg-[#e8d5b7] px-[12px] py-[6px] text-[12px] font-medium text-[#1c1c1e]">
            查看权益
          </span>
        </motion.button>

        {/* Preferred Lens Style Switcher (replaces need to re-visit onboarding) */}
        <div className="flex flex-col gap-[10px] rounded-[18px] border border-[#2c2c2e] bg-[#1c1c1e] p-[15px]">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-medium text-[#f5f5f7]">
              默认镜头偏好
            </span>
            <span className="text-[11px] text-[#a1a1a6]">随时可更改</span>
          </div>
          <div className="grid grid-cols-3 gap-[8px] rounded-full border border-[#38383a]/60 bg-[#141416] p-[4px]">
            {STYLE_LABELS.map((item) => {
              const isActive = preferredStyle === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChangePreferredStyle(item.id)}
                  className={`relative min-h-[36px] cursor-pointer rounded-full text-[12px] transition-colors ${
                    isActive ? 'font-medium text-[#e8d5b7]' : 'text-[#a1a1a6]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="profile-style-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-[#e8d5b7]/60 bg-[#e8d5b7]/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Settings Items */}
        <div className="flex flex-col overflow-hidden rounded-[18px] border border-[#2c2c2e] bg-[#1c1c1e]">
          {[
            {
              title: '拍摄画质与格式',
              value: '4K HEIF + 原图双存',
              desc: '已开启智能双存，每张精修照片均可随时回溯无损原图。',
            },
            {
              title: '默认排版水印',
              value: 'LUMINA · 35MM',
              desc: '导出页默认展示 35mm 胶片参数与日期水印，支持切换无边框。',
            },
            {
              title: '人像肌理保护',
              value: '高保真保留毛孔',
              desc: 'AI 仅均匀肤色与局部瑕疵，避免磨皮失真与假白。',
            },
          ].map((row, idx) => (
            <motion.button
              key={row.title}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onShowFeedback(row.title, row.desc)}
              className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between px-[16px] text-left ${
                idx > 0 ? 'border-t border-[#2c2c2e]' : ''
              }`}
            >
              <span className="text-[14px] text-[#f5f5f7]">{row.title}</span>
              <div className="flex items-center gap-[6px]">
                <span className="text-[12px] text-[#a1a1a6]">{row.value}</span>
                <img src={ASSETS.home.chevronRightSvg} alt="" className="size-[14px]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
