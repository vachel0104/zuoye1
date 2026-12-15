import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ALBUM_PHOTOS, ASSETS } from '../data/mockData';
import { StackRoute } from '../types/prototype';

interface AlbumScreenProps {
  onSetActivePhoto: (photo: string, original?: string) => void;
  onSetActiveFilter: (filter: string) => void;
  onPush: (route: StackRoute) => void;
  onShowFeedback: (title: string, description: string) => void;
}

type AlbumFilter = '全部' | '成片+原图' | '仅看原图' | '人像';
const FILTERS: AlbumFilter[] = ['全部', '成片+原图', '仅看原图', '人像'];

export const AlbumScreen: React.FC<AlbumScreenProps> = ({
  onSetActivePhoto,
  onSetActiveFilter,
  onPush,
  onShowFeedback,
}) => {
  const [filter, setFilter] = useState<AlbumFilter>('全部');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    ALBUM_PHOTOS.filter((p) => p.defaultSelected).map((p) => p.id)
  );
  const [revertedIds, setRevertedIds] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    const clicked = ALBUM_PHOTOS.find((p) => p.id === id);
    setSelectedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      if (!prev.includes(id) && clicked) {
        onSetActivePhoto(clicked.src, clicked.src);
        onSetActiveFilter('none');
      }
      return next;
    });
  };

  const clearSelection = () => setSelectedIds([]);

  const filteredPhotos = ALBUM_PHOTOS.filter((photo) => {
    if (filter === '成片+原图') return photo.hasOriginal;
    if (filter === '仅看原图') return !photo.hasOriginal;
    if (filter === '人像') return photo.isPortrait;
    return true;
  });

  const handleBatchRevert = () => {
    setRevertedIds((prev) => Array.from(new Set([...prev, ...selectedIds])));
    onShowFeedback(
      '已回溯至无损原图',
      `已将选中的 ${selectedIds.length} 张照片临时回溯至 4K 无损原图对比视图。`
    );
  };

  return (
    <div className="relative flex h-full w-full flex-col bg-[#121212] pt-[44px]">
      {/* Header + Segmented Filter */}
      <div className="flex shrink-0 flex-col gap-[10px] border-b border-[#38383a]/40 bg-[#121212] px-[16px] pb-[11px] pt-[6px]">
        <div className="flex items-center justify-between">
          <h1 className="text-[20px] font-medium leading-[26px] tracking-[-0.2px] text-[#f5f5f7]">
            智能相册
          </h1>

          <div className="flex items-center gap-[8px]">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={
                selectedIds.length > 0
                  ? clearSelection
                  : () => setSelectedIds(ALBUM_PHOTOS.slice(0, 3).map((p) => p.id))
              }
              className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/80 bg-[#2c2c2e] px-[15px] text-[13px] leading-[18px] text-[#f5f5f7]"
            >
              {selectedIds.length > 0 ? '取消选择' : '全选示例'}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() =>
                onShowFeedback('相册智能检索', '支持按拍摄时间、人物分组与配方名称快速检索。')
              }
              className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/60 bg-[#1c1c1e]/75 backdrop-blur-[24px]"
            >
              <img src={ASSETS.album.searchSvg} alt="搜索" className="size-[20px]" />
            </motion.button>
          </div>
        </div>

        {/* Segmented Control */}
        <div className="grid grid-cols-4 gap-[4px] rounded-[12px] border border-[#38383a]/60 bg-[#1c1c1e] p-[4px]">
          {FILTERS.map((item) => {
            const isActive = filter === item;
            return (
              <motion.button
                key={item}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setFilter(item)}
                className={`relative flex min-h-[38px] cursor-pointer items-center justify-center rounded-[7px] text-[11px] leading-[14px] tracking-[0.1px] ${
                  isActive ? 'font-medium text-[#f5f5f7]' : 'text-[#a1a1a6]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="album-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-[7px] bg-[#2c2c2e]"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Main 3-Column Smart Photo Grid */}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-[12px] overflow-y-auto px-[12px] pb-[154px] pt-[12px]">
        <div className="flex items-center justify-between px-[4px]">
          <h2 className="text-[17px] font-semibold leading-[22px] tracking-[-0.2px] text-[#f5f5f7]">
            今天 · {filteredPhotos.length}张
          </h2>
          <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
            成片与原图已自动关联
          </span>
        </div>

        <div className="grid grid-cols-3 gap-[8px]">
          {filteredPhotos.map((photo) => {
            const isSelected = selectedIds.includes(photo.id);
            const isReverted = revertedIds.includes(photo.id);
            return (
              <motion.button
                key={photo.id}
                type="button"
                layout
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSelect(photo.id)}
                className="relative box-border aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[12px] border-0 bg-[#1c1c1e] p-0"
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  style={
                    isReverted
                      ? { filter: 'brightness(0.95) contrast(0.96) saturate(0.92)' }
                      : undefined
                  }
                  className="block h-full w-full object-cover"
                />

                {/* Top-Level Inset Selection Border */}
                {isSelected && (
                  <div className="pointer-events-none absolute inset-0 z-10 rounded-[12px] border-[2.5px] border-[#E8D5B7]" />
                )}

                {/* Top-Right Checkmark */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                      className="absolute right-[8px] top-[8px] z-20 flex size-[24px] items-center justify-center rounded-full bg-[#e8d5b7]"
                    >
                      <img
                        src={ASSETS.album.checkDarkSvg}
                        alt=""
                        className="size-[14px]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom-Left Tag (Tap to open directly in Retouch) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSetActivePhoto(photo.src, photo.src);
                    onSetActiveFilter('none');
                    onPush({ id: 'light-retouch' });
                  }}
                  className="absolute bottom-[6px] left-[6px] z-[5] flex items-center gap-[4px] rounded-[6px] bg-[#0a0a0a]/80 px-[6px] py-[2px] backdrop-blur-[12px]"
                >
                  {photo.hasOriginal && !isReverted ? (
                    <>
                      <img
                        src={ASSETS.album.layersBadgeSvg}
                        alt=""
                        className="size-[12px]"
                      />
                      <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
                        含原图
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]">
                      原图
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Floating Frosted Glass Batch Action Bar Above TabBar */}
      <AnimatePresence>
        {selectedIds.length >= 1 && (
          <motion.div
            key="batch-bar"
            initial={{ y: 72, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 72, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="absolute inset-x-[13px] bottom-[84px] z-20 flex items-center justify-between rounded-full border border-[#38383a]/70 bg-[#1c1c1e]/85 px-[13px] py-[7px] shadow-2xl backdrop-blur-[24px]"
          >
            <span className="pl-[4px] text-[11px] font-medium leading-[14px] tracking-[0.1px] text-[#f5f5f7]">
              已选 {selectedIds.length} 张
            </span>

            <div className="flex items-center gap-[6px]">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const firstPhoto = ALBUM_PHOTOS.find((p) => p.id === selectedIds[0]);
                  if (firstPhoto) {
                    onSetActivePhoto(firstPhoto.src, firstPhoto.src);
                    onSetActiveFilter('none');
                  }
                  onPush({ id: 'light-retouch' });
                }}
                className="flex min-h-[44px] cursor-pointer items-center gap-[4px] rounded-full bg-[#e8d5b7] px-[14px] text-[13px] font-medium leading-[18px] text-[#1c1c1e]"
              >
                <img
                  src={ASSETS.album.sparkleDarkSvg}
                  alt=""
                  className="size-[14px]"
                />
                <span>批量套用配方</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleBatchRevert}
                className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/80 px-[11px] text-[11px] leading-[14px] tracking-[0.1px] text-[#f5f5f7]"
              >
                回溯原图
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  const firstPhoto = ALBUM_PHOTOS.find((p) => p.id === selectedIds[0]);
                  if (firstPhoto) {
                    onSetActivePhoto(firstPhoto.src, firstPhoto.src);
                    onSetActiveFilter('none');
                  }
                  onPush({ id: 'export' });
                }}
                className="flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-[#38383a]/80"
              >
                <img src={ASSETS.album.shareSvg} alt="分享" className="size-[16px]" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
