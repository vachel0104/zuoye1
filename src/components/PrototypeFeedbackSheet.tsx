import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FeedbackModalState } from '../types/prototype';

interface PrototypeFeedbackSheetProps {
  modal: FeedbackModalState;
  onClose: () => void;
}

export const PrototypeFeedbackSheet: React.FC<PrototypeFeedbackSheetProps> = ({
  modal,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {modal.open && (
        <motion.div
          key="feedback-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="pointer-events-auto absolute inset-0 z-50 flex flex-col justify-end bg-black/55 backdrop-blur-[2px]"
        >
          <motion.div
            key="feedback-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="flex w-full flex-col gap-[16px] rounded-t-[24px] border-t border-white/10 bg-[#1c1c1f] px-[24px] pb-[34px] pt-[24px]"
          >
            <p className="text-[20px] font-normal leading-[1.5] text-[#f0e0c4]">
              {modal.title || '操作预览'}
            </p>
            <p className="text-[14px] leading-[1.5] text-[#cccccf]">
              {modal.description || '这是交互原型演示，不会执行实际操作。'}
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onClose}
              className="flex h-[48px] w-full cursor-pointer items-center justify-center rounded-[24px] bg-[#e8d6b5] text-[15px] font-medium text-[#1f1c1a]"
            >
              返回继续
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
