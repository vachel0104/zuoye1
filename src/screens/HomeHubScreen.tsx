import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { OnboardingStyleId, StackRoute } from '../types/prototype';

interface HomeHubScreenProps {
  preferredStyle: OnboardingStyleId;
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onPush: (route: StackRoute) => void;
  onShowFeedback: (title: string, description: string) => void;
}

const STYLE_BADGE_MAP: Record<OnboardingStyleId, string> = {
  natural: '自然光 · 3:4',
  mens: '男士清爽 · 3:4',
  beginner: '极简智能 · 3:4',
};

export const HomeHubScreen: React.FC<HomeHubScreenProps> = ({
  preferredStyle,
  onSetActivePhoto,
  onSetActiveFilter,
  onPush,
  onShowFeedback,
}) => {
  return (
    <div className="flex h-full w-full flex-col bg-[#121212] pt-[44px]">
      {/* Top Navigation Bar */}
      <div className="flex shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <h1 className="text-[20px] font-semibold leading-[26px] tracking-[-0.5px] text-[#f5f5f7]">
          BeautyCam
        </h1>
        <div className="flex items-center gap-[6px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onPush({ id: 'pro' })}
            className="flex min-h-[44px] cursor-pointer items-center justify-center px-[4px]"
          >
            <span className="rounded-full border border-[#e8d5b7]/70 px-[13px] py-[5px] text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#e8d5b7]">
              Pro
            </span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              onShowFeedback('相机与画质设置', '已开启 4K 原图自动双存与 Apple ProRAW 肌理保留引擎。')
            }
            className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
          >
            <img src={ASSETS.home.settingsSvg} alt="设置" className="size-[20px]" />
          </motion.button>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-[16px] overflow-y-auto px-[16px] pb-[92px] pt-[2px]">
        {/* Hero Shoot Card */}
        <motion.div
          role="button"
          tabIndex={0}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onSetActivePhoto(ASSETS.capture.portrait, ASSETS.capture.portrait);
            onSetActiveFilter('none');
            onPush({ id: 'capture' });
          }}
          className="relative flex h-[186px] w-full shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border border-[#2c2c2e] bg-[#1c1c1e] p-[17px]"
        >
          <img
            src={ASSETS.home.heroPortrait}
            alt=""
            className="pointer-events-none absolute inset-0 size-full scale-105 object-cover blur-[2px]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.75) 50%, rgba(10,10,10,0.3) 100%)',
            }}
          />

          <div className="relative z-10 flex max-w-[240px] flex-col gap-[4px]">
            <h2 className="text-[20px] font-semibold leading-[26px] tracking-[-0.2px] text-[#f5f5f7]">
              立即拍摄 · 原生质感
            </h2>
            <p className="text-[13px] leading-[18px] text-[#f5f5f7]">
              保留真实肤质，极速出片
            </p>
          </div>

          <div className="relative z-10 flex w-full items-end justify-between">
            <div className="flex items-center gap-[6px] rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 px-[11px] py-[5px] backdrop-blur-[12px]">
              <span className="size-[6px] rounded-full bg-[#e8d5b7]" />
              <span className="text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#e8d5b7]">
                {STYLE_BADGE_MAP[preferredStyle]}
              </span>
            </div>

            <div className="flex size-[48px] items-center justify-center rounded-full bg-[#e8d5b7] shadow-lg">
              <img src={ASSETS.home.cameraSvg} alt="进入相机" className="size-[20px]" />
            </div>
          </div>
        </motion.div>

        {/* 4 Scene Mode Cards + Group Entry */}
        <div className="flex flex-col gap-[12px]">
          <div className="grid grid-cols-2 gap-[12px]">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                onSetActivePhoto(ASSETS.capture.portrait, ASSETS.capture.portrait);
                onSetActiveFilter('none');
                onPush({ id: 'capture', openSceneDrawer: true });
              }}
              className="flex min-h-[108px] cursor-pointer flex-col items-start justify-between rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e] p-[15px] text-left"
            >
              <div className="flex size-[32px] items-center justify-center rounded-full bg-[#2c2c2e]">
                <img src={ASSETS.home.aiSparkleSvg} alt="" className="size-[16px]" />
              </div>
              <div className="flex flex-col gap-[2px] pt-[8px]">
                <span className="text-[17px] font-semibold leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
                  AI 情境推荐
                </span>
                <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                  自动匹配约会/通勤/聚会
                </span>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                onSetActivePhoto(ASSETS.mensRetouch.portrait, ASSETS.mensRetouch.portrait);
                onSetActiveFilter('none');
                onPush({ id: 'mens-retouch' });
              }}
              className="flex min-h-[108px] cursor-pointer flex-col items-start justify-between rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e] p-[15px] text-left"
            >
              <div className="flex size-[32px] items-center justify-center rounded-full bg-[#2c2c2e]">
                <img src={ASSETS.home.mensSunSvg} alt="" className="size-[16px]" />
              </div>
              <div className="flex flex-col gap-[2px] pt-[8px]">
                <span className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
                  男士自然模式
                </span>
                <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                  去油光自然提亮，拒绝假白
                </span>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                onSetActivePhoto(
                  ASSETS.lightRetouch.afterImg,
                  ASSETS.lightRetouch.beforeImg
                );
                onSetActiveFilter('none');
                onPush({ id: 'light-retouch' });
              }}
              className="flex min-h-[108px] cursor-pointer flex-col items-start justify-between rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e] p-[15px] text-left"
            >
              <div className="flex size-[32px] items-center justify-center rounded-full bg-[#2c2c2e]">
                <img src={ASSETS.home.slidersSvg} alt="" className="size-[16px]" />
              </div>
              <div className="flex flex-col gap-[2px] pt-[8px]">
                <span className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
                  原生肌理精修
                </span>
                <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                  保留毛孔细节，博主级调色
                </span>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                onSetActivePhoto(ASSETS.beginner.portrait, ASSETS.beginner.portrait);
                onSetActiveFilter('none');
                onPush({ id: 'beginner-capture' });
              }}
              className="flex min-h-[108px] cursor-pointer flex-col items-start justify-between rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e] p-[15px] text-left"
            >
              <div className="flex size-[32px] items-center justify-center rounded-full bg-[#2c2c2e]">
                <img src={ASSETS.home.shutterRingSvg} alt="" className="size-[16px]" />
              </div>
              <div className="flex flex-col gap-[2px] pt-[8px]">
                <span className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
                  极简一键拍
                </span>
                <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                  零参数，打开即拍自动好看
                </span>
              </div>
            </motion.button>
          </div>

          {/* Group Retouch Full-Width Entry */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onSetActivePhoto(ASSETS.groupRetouch.portrait, ASSETS.groupRetouch.portrait);
              onSetActiveFilter('none');
              onPush({ id: 'group-retouch' });
            }}
            className="flex min-h-[56px] w-full cursor-pointer items-center justify-between rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e] px-[15px] py-[11px] text-left"
          >
            <div className="flex items-center gap-[12px]">
              <div className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#2c2c2e]">
                <img src={ASSETS.home.groupUsersSvg} alt="" className="size-[16px]" />
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
                  多人合照分人美颜
                </span>
                <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                  自动识别人脸，各自独立微调不违和
                </span>
              </div>
            </div>
            <img src={ASSETS.home.chevronRightSvg} alt="" className="size-[16px] shrink-0" />
          </motion.button>
        </div>

        {/* One-Tap Direct Share Templates */}
        <div className="flex flex-col gap-[10px]">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
              一键直享模板
            </h3>
            <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
              左右滑动
            </span>
          </div>

          <div className="no-scrollbar -mx-[16px] flex gap-[12px] overflow-x-auto px-[16px]">
            {[
              { id: 'xhs', title: '小红书质感', img: ASSETS.home.tplXiaohongshu },
              { id: 'ins', title: 'Ins 极简', img: ASSETS.home.tplIns },
              { id: 'daily', title: '日常记录', img: ASSETS.home.tplDaily },
              { id: 'magazine', title: '杂志大片', img: ASSETS.home.tplMagazine },
            ].map((tpl) => (
              <motion.button
                key={tpl.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  onSetActivePhoto(tpl.img, tpl.img);
                  onSetActiveFilter('none');
                  onPush({ id: 'template-share', initialTemplate: tpl.id });
                }}
                className="relative h-[138px] w-[104px] shrink-0 cursor-pointer overflow-hidden rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e]"
              >
                <img
                  src={tpl.img}
                  alt={tpl.title}
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-[56px]"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0) 100%)',
                  }}
                />
                <span className="absolute inset-x-[8px] bottom-[8px] text-left text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
                  {tpl.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
