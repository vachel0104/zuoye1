import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { StackRoute } from '../types/prototype';

interface TemplateShareScreenProps {
  initialTemplate?: string;
  activePhoto: string;
  activeFilter: string;
  onSetActivePhoto: (photo: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onBack: () => void;
  onPush: (route: StackRoute) => void;
  onShowFeedback: (title: string, description: string) => void;
}

type ShareTemplateId = 'xhs' | 'ins' | 'daily';

export const TemplateShareScreen: React.FC<TemplateShareScreenProps> = ({
  initialTemplate,
  activePhoto,
  activeFilter,
  onSetActivePhoto,
  onSetActiveFilter,
  onBack,
  onPush,
  onShowFeedback,
}) => {
  const [selectedTpl, setSelectedTpl] = useState<ShareTemplateId>(
    initialTemplate === 'ins' || initialTemplate === 'daily'
      ? initialTemplate
      : 'xhs'
  );

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#121212] pt-[44px]">
      {/* Header Navigation */}
      <div className="flex min-h-[44px] w-full shrink-0 items-center justify-between border-b border-[#38383a]/40 bg-[#121212] px-[16px] pb-[9px] pt-[6px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBack}
          className="flex min-h-[44px] cursor-pointer items-center gap-[4px] pr-[12px]"
        >
          <img src={ASSETS.templateShare.backSvg} alt="" className="size-[20px]" />
          <span className="text-[15px] leading-[21px] tracking-[-0.1px] text-[#f5f5f7]">
            返回
          </span>
        </motion.button>

        <h1 className="text-[17px] leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
          一键出片
        </h1>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            onSetActivePhoto(activePhoto);
            onSetActiveFilter(activeFilter);
            onPush({ id: 'export' });
          }}
          className="flex min-h-[44px] cursor-pointer items-center pl-[16px] text-[17px] leading-[22px] tracking-[-0.2px] text-[#e8d5b7]"
        >
          完成
        </motion.button>
      </div>

      {/* Main Upper Finished Photo Preview with Social Frame */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[24px] py-[12px]">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className={`flex w-[296px] flex-col overflow-hidden rounded-[22px] ${
            selectedTpl === 'ins'
              ? 'bg-white p-[18px]'
              : selectedTpl === 'daily'
              ? 'border border-[#38383a]/70 bg-[#1c1c1e] p-[10px]'
              : 'bg-white px-[12px] pb-[14px] pt-[12px]'
          }`}
        >
          <div className="aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-[#18181a]">
            <img
              src={activePhoto}
              alt="成片预览"
              style={{ filter: activeFilter }}
              className="size-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between px-[4px] pt-[10px]">
            <span
              className={`text-[13px] font-semibold leading-[18px] ${
                selectedTpl === 'daily' ? 'text-[#f5f5f7]' : 'text-[#121212]'
              }`}
            >
              {selectedTpl === 'ins'
                ? 'Slow Mornings · Natural'
                : selectedTpl === 'daily'
                ? '日常记录 · 通透原生'
                : 'Dec 03 · 自然原生质感'}
            </span>
            <span className="font-mono-tech text-[12px] font-medium leading-[16px] text-[#636366]">
              3:4
            </span>
          </div>
        </motion.div>
      </div>

      {/* Footer Templates & Direct Social Share Bar */}
      <div className="flex w-full shrink-0 flex-col gap-[14px] rounded-t-[22px] border-t border-[#38383a]/60 bg-[#1c1c1e]/85 px-[16px] pb-[24px] pt-[14px] backdrop-blur-[24px]">
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center justify-between px-[4px]">
            <span className="text-[13px] leading-[18px] text-[#f5f5f7]">情境模板</span>
            <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#e8d5b7]">
              已自动匹配比例
            </span>
          </div>

          <div className="grid grid-cols-3 gap-[10px]">
            {[
              { id: 'xhs' as const, label: '小红书边框', boxCls: 'bg-white p-[4px]' },
              { id: 'ins' as const, label: 'Ins 极简留白', boxCls: 'bg-white p-[7px]' },
              { id: 'daily' as const, label: '朋友圈日常', boxCls: 'bg-[#121212] p-0' },
            ].map((tpl) => {
              const isActive = selectedTpl === tpl.id;
              return (
                <motion.button
                  key={tpl.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedTpl(tpl.id)}
                  className={`flex min-h-[44px] cursor-pointer flex-col items-center gap-[6px] rounded-[16px] border p-[8px] transition-colors ${
                    isActive
                      ? 'border-[#e8d5b7] bg-[#2c2c2e]'
                      : 'border-[#38383a]/60 bg-[#18181a]'
                  }`}
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden rounded-[6px] ${tpl.boxCls}`}
                  >
                    <img
                      src={activePhoto}
                      alt={tpl.label}
                      style={{ filter: activeFilter }}
                      className="size-full rounded-[4px] object-cover"
                    />
                  </div>
                  <span
                    className={`text-[11px] leading-[14px] tracking-[0.1px] ${
                      isActive ? 'text-[#e8d5b7]' : 'text-[#a1a1a6]'
                    }`}
                  >
                    {tpl.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Direct Social Share Dock */}
        <div className="grid grid-cols-4 gap-[8px] border-t border-[#38383a]/40 pt-[10px]">
          {[
            {
              label: '小红书',
              icon: ASSETS.templateShare.xhsSvg,
              ring: 'border-[#ff453a]/40 bg-[#ff453a]/15',
            },
            {
              label: '朋友圈',
              icon: ASSETS.templateShare.momentsSvg,
              ring: 'border-[#34c759]/40 bg-[#34c759]/15',
            },
            {
              label: 'Instagram',
              icon: ASSETS.templateShare.insSvg,
              ring: 'border-[#38383a]/60 bg-[#2c2c2e]',
            },
            {
              label: '保存相册',
              icon: ASSETS.templateShare.saveSvg,
              ring: 'border-[#e8d5b7]/50 bg-[#e8d5b7]/20',
            },
          ].map((btn) => (
            <motion.button
              key={btn.label}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                if (btn.label === '保存相册') {
                  onSetActivePhoto(activePhoto);
                  onSetActiveFilter(activeFilter);
                  onPush({ id: 'export' });
                } else {
                  onShowFeedback(
                    `直享至${btn.label}`,
                    `已按「${
                      selectedTpl === 'xhs'
                        ? '小红书边框'
                        : selectedTpl === 'ins'
                        ? 'Ins 极简留白'
                        : '朋友圈日常'
                    }」生成 4K 无损成片，原型演示中暂不跳转外部 App。`
                  );
                }
              }}
              className="flex cursor-pointer flex-col items-center gap-[6px] py-[4px]"
            >
              <div
                className={`flex size-[44px] items-center justify-center rounded-full border ${btn.ring}`}
              >
                <img src={btn.icon} alt={btn.label} className="size-[20px]" />
              </div>
              <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
                {btn.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
