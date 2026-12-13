import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/mockData';
import { TabId } from '../types/prototype';

interface TabBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const TAB_ITEMS: { id: TabId; label: string; activeIcon: string; inactiveIcon: string }[] = [
  {
    id: 'home',
    label: '首页',
    activeIcon: ASSETS.home.tabHomeActive,
    inactiveIcon: ASSETS.recipes.tabHome,
  },
  {
    id: 'recipes',
    label: '配方',
    activeIcon: ASSETS.recipes.tabRecipeActive,
    inactiveIcon: ASSETS.home.tabRecipe,
  },
  {
    id: 'album',
    label: '相册',
    activeIcon: ASSETS.album.tabAlbumActive,
    inactiveIcon: ASSETS.home.tabAlbum,
  },
  {
    id: 'profile',
    label: '我的',
    activeIcon: ASSETS.home.tabProfile,
    inactiveIcon: ASSETS.home.tabProfile,
  },
];

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 border-t border-[#38383a]/60 bg-[#1c1c1e]/80 px-[12px] pb-[22px] pt-[7px] backdrop-blur-[24px]">
      <nav className="flex items-center justify-around">
        {TAB_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onSelectTab(item.id)}
              className="flex min-h-[44px] min-w-[56px] cursor-pointer flex-col items-center justify-center gap-[3px] px-3 py-1"
            >
              <motion.div
                animate={{ scale: isActive ? 1.12 : 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="relative flex size-[20px] items-center justify-center"
              >
                <img
                  src={isActive ? item.activeIcon : item.inactiveIcon}
                  alt={item.label}
                  className="size-[20px]"
                  style={
                    isActive && item.id === 'profile'
                      ? { filter: 'brightness(1.4) sepia(0.6) hue-rotate(-10deg) saturate(1.8)' }
                      : undefined
                  }
                />
              </motion.div>
              <span
                className={`text-[11px] leading-[12px] tracking-[0.1px] transition-colors ${
                  isActive ? 'font-medium text-[#e8d5b7]' : 'text-[#a1a1a6]'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
};
