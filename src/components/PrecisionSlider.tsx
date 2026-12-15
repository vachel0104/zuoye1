import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PrecisionSliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  showPlusSign?: boolean;
  variant?: 'bar' | 'ruler';
  accentColor?: string;
  labelSize?: 'sm' | 'md';
  onChange: (next: number) => void;
}

export const PrecisionSlider: React.FC<PrecisionSliderProps> = ({
  label,
  value,
  min = 0,
  max = 100,
  unit = '%',
  showPlusSign = false,
  variant = 'bar',
  accentColor = '#e8d5b7',
  labelSize = 'md',
  onChange,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const clampRatio = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const nextVal = Math.round(min + ratio * (max - min));
    onChange(nextVal);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    draggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    clampRatio(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    e.stopPropagation();
    clampRatio(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    draggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  const pct = ((value - min) / (max - min)) * 100;
  const formattedValue = `${showPlusSign && value > 0 ? '+' : ''}${value}${unit}`;
  const clampedBubblePct = Math.min(92, Math.max(8, pct));

  const valueBubble = (
    <AnimatePresence>
      {isDragging && (
        <motion.div
          key="slider-live-bubble"
          initial={{ opacity: 0, y: 4, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 460, damping: 28 }}
          style={{ left: `${clampedBubblePct}%` }}
          className="font-mono-tech pointer-events-none absolute -top-[30px] z-30 -translate-x-1/2 rounded-full border border-[#e8d5b7]/50 bg-[#1c1c1e]/95 px-[9px] py-[2px] text-[11px] font-semibold leading-[16px] text-[#e8d5b7] shadow-lg backdrop-blur-[12px]"
        >
          {formattedValue}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex w-full flex-col gap-[6px]"
    >
      <div className="flex w-full items-center justify-between">
        <span
          className={
            labelSize === 'sm'
              ? 'text-[11px] leading-[14px] tracking-[0.1px] text-[#a1a1a6]'
              : 'text-[13px] leading-[18px] text-[#f5f5f7]'
          }
        >
          {label}
        </span>
        <span
          className="font-mono-tech text-[12px] font-medium leading-[16px]"
          style={{ color: accentColor }}
        >
          {formattedValue}
        </span>
      </div>

      {variant === 'ruler' ? (
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex h-[36px] w-full cursor-ew-resize touch-none flex-col justify-center select-none"
        >
          {valueBubble}
          {/* Precision Camera Tick Marks */}
          <div className="flex w-full items-end justify-between px-[4px]">
            {Array.from({ length: 17 }).map((_, i) => {
              const isCenter = i === 8;
              const isQuarter = i % 4 === 0;
              const tickPct = (i / 16) * 100;
              const isActiveTick = tickPct <= pct + 1;
              return (
                <div
                  key={i}
                  className="w-px transition-colors duration-75"
                  style={{
                    height: isCenter ? 12 : isQuarter ? 10 : 6,
                    backgroundColor: isActiveTick
                      ? accentColor
                      : isCenter
                      ? '#a1a1a6'
                      : isQuarter
                      ? '#636366'
                      : '#38383a',
                  }}
                />
              );
            })}
          </div>
          {/* Bottom progress underline + thumb */}
          <div className="relative mt-[6px] h-[3px] w-full rounded-full bg-[#3a3a3c]">
            <div
              className="absolute left-0 top-0 h-[3px] rounded-full"
              style={{ width: `${pct}%`, backgroundColor: accentColor }}
            />
            <div
              className="absolute top-1/2 size-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#121212] shadow"
              style={{ left: `${pct}%`, backgroundColor: accentColor }}
            />
          </div>
        </div>
      ) : (
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex h-[24px] w-full cursor-ew-resize touch-none items-center select-none"
        >
          {valueBubble}
          <div className="relative h-[5px] w-full rounded-full bg-[#3a3a3c]">
            <div
              className="absolute left-0 top-0 h-[5px] rounded-full"
              style={{ width: `${pct}%`, backgroundColor: accentColor }}
            />
            <div
              className="absolute top-1/2 size-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#121212] shadow-md"
              style={{ left: `${pct}%`, backgroundColor: accentColor }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
