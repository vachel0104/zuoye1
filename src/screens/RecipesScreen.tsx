import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS, COMMUNITY_RECIPES } from '../data/mockData';
import { StackRoute } from '../types/prototype';

interface RecipesScreenProps {
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onPush: (route: StackRoute) => void;
  onShowFeedback: (title: string, description: string) => void;
}

const CATEGORIES = ['精选', '原生肌理', '男士清爽', '日杂胶片', '氛围夜景'];
const FREQUENT_RECIPES = [
  { id: 'daily-skin', label: '日常原生肌理' },
  { id: 'mens-office', label: '职场男士提亮' },
  { id: 'cafe-soft', label: '咖啡馆柔光' },
];

export const RecipesScreen: React.FC<RecipesScreenProps> = ({
  onSetActivePhoto,
  onSetActiveFilter,
  onPush,
  onShowFeedback,
}) => {
  const [selectedFrequent, setSelectedFrequent] = useState('daily-skin');
  const [activeCategory, setActiveCategory] = useState('精选');

  const visibleRecipes =
    activeCategory === '精选'
      ? COMMUNITY_RECIPES
      : COMMUNITY_RECIPES.filter((r) => r.category === activeCategory);

  const displayedRecipes =
    visibleRecipes.length > 0 ? visibleRecipes : COMMUNITY_RECIPES;

  return (
    <div className="flex h-full w-full flex-col bg-[#121212] pt-[44px]">
      {/* Top Navigation */}
      <div className="flex min-h-[44px] shrink-0 items-center justify-between px-[16px] pb-[8px] pt-[6px]">
        <h1 className="text-[20px] font-medium leading-[26px] tracking-[-0.2px] text-[#f5f5f7]">
          风格配方
        </h1>

        <div className="flex items-center gap-[8px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              onShowFeedback('搜索配方', '支持按肤质、光线场景或摄影师名称搜索精选配方。')
            }
            className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
          >
            <img src={ASSETS.recipes.searchSvg} alt="搜索" className="size-[20px]" />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onSetActivePhoto(
                ASSETS.proRetouch.portrait,
                ASSETS.proRetouch.portrait
              );
              onSetActiveFilter('none');
              onPush({ id: 'pro-retouch' });
            }}
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/80 bg-[#1c1c1e] px-[15px] text-[13px] font-medium leading-[18px] text-[#f5f5f7]"
          >
            + 创建配方
          </motion.button>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-[16px] overflow-y-auto px-[16px] pb-[96px]">
        {/* Section: My Frequent Recipes */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-medium leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
              我的常用配方
            </h2>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() =>
                onShowFeedback('管理常用配方', '可拖拽排序或置顶最多 5 个常用拍摄配方。')
              }
              className="cursor-pointer px-[4px] py-[6px] text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]"
            >
              管理
            </motion.button>
          </div>

          <div className="no-scrollbar -mx-[16px] flex gap-[10px] overflow-x-auto px-[16px]">
            {FREQUENT_RECIPES.map((item) => {
              const isActive = selectedFrequent === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setSelectedFrequent(item.id);
                    onSetActivePhoto(
                      ASSETS.capture.portrait,
                      ASSETS.capture.portrait
                    );
                    onSetActiveFilter('none');
                    onPush({ id: 'capture' });
                  }}
                  className={`flex min-h-[52px] shrink-0 cursor-pointer items-center gap-[10px] rounded-full border py-[8px] pl-[16px] pr-[14px] ${
                    isActive
                      ? 'border-[#e8d5b7]/70 bg-[#1c1c1e]'
                      : 'border-[#2c2c2e] bg-[#1c1c1e]'
                  }`}
                >
                  <span className="text-[13px] leading-[18px] text-[#f5f5f7]">
                    {item.label}
                  </span>
                  <img
                    src={
                      isActive
                        ? ASSETS.recipes.cameraActiveSvg
                        : ASSETS.recipes.cameraMutedSvg
                    }
                    alt=""
                    className="size-[16px]"
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar -mx-[16px] flex gap-[8px] overflow-x-auto px-[16px]">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`relative min-h-[40px] shrink-0 cursor-pointer rounded-full px-[16px] text-[13px] leading-[18px] transition-colors ${
                  isActive
                    ? 'font-medium text-[#1c1c1e]'
                    : 'bg-[#2c2c2e] text-[#a1a1a6]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="recipes-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#e8d5b7]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            );
          })}
        </div>

        {/* 2-Column Recipe Grid */}
        <div className="grid grid-cols-2 gap-[12px]">
          {displayedRecipes.map((recipe) => (
            <motion.div
              key={recipe.id}
              layout
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                if (recipe.isPro) {
                  onPush({ id: 'pro' });
                } else {
                  onSetActivePhoto(recipe.image, recipe.image);
                  onSetActiveFilter('none');
                  onPush({ id: recipe.targetRoute });
                }
              }}
              className="flex cursor-pointer flex-col overflow-hidden rounded-[16px] border border-[#2c2c2e] bg-[#1c1c1e]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#18181a]">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="size-full object-cover"
                />
                {recipe.isPro && (
                  <div className="absolute left-[8px] top-[8px] rounded-full border border-[#e8d5b7]/70 bg-[#1c1c1e]/85 px-[9px] py-[3px] text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#e8d5b7] backdrop-blur-[12px]">
                    Pro 精选
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-[8px] p-[10px]">
                <h3 className="text-[16px] font-medium leading-[21px] tracking-[-0.2px] text-[#f5f5f7]">
                  {recipe.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                    {recipe.author}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetActivePhoto(recipe.image, recipe.image);
                      onSetActiveFilter('none');
                      onPush({ id: recipe.targetRoute });
                    }}
                    className="cursor-pointer rounded-full px-[8px] py-[3px] text-[11px] leading-[14px] tracking-[0.1px] text-[#e8d5b7]"
                  >
                    套用
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
