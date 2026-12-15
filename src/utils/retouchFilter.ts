export interface RetouchParams {
  /** 0-100 (50 = neutral 1.0): maps 0 -> 0.85, 50 -> 1.00, 100 -> 1.38 */
  brightness?: number;
  /** 0-100 (50 = neutral 1.0): maps 0 -> 0.85, 50 -> 1.00, 100 -> 1.42 */
  contrast?: number;
  /** 0-100 (50 = neutral 1.0): maps 0 -> 0.65, 50 -> 1.00, 100 -> 1.55 */
  saturate?: number;
  /** 0-100 (50 = neutral): <50 cool blue soft-light, >50 warm sepia(0->35%) + warm gold soft-light */
  warmth?: number;
  /** 0-100: maps blur(4px) brightness(1.06) overlay opacity 0 -> 0.45 */
  smooth?: number;
}

export interface ComputedRetouchEffect {
  cssFilter: string;
  warmthOverlayColor: string;
  smoothOpacity: number;
}

function mapPiecewise(val: number, low: number, mid: number, high: number): number {
  const clamped = Math.min(100, Math.max(0, val));
  if (clamped <= 50) {
    return low + ((mid - low) * clamped) / 50;
  }
  return mid + ((high - mid) * (clamped - 50)) / 50;
}

/**
 * Computes amplified, visually unmistakable CSS filter + soft-light warmth tint + smooth blur opacity.
 */
export function computeRetouchEffect(
  params: RetouchParams,
  baseFilter?: string
): ComputedRetouchEffect {
  const b = mapPiecewise(params.brightness ?? 50, 0.85, 1.0, 1.38);
  const c = mapPiecewise(params.contrast ?? 50, 0.85, 1.0, 1.42);
  const s = mapPiecewise(params.saturate ?? 50, 0.65, 1.0, 1.55);

  const warmthVal = Math.min(100, Math.max(0, params.warmth ?? 50));
  const sepiaPct = warmthVal >= 50 ? ((warmthVal - 50) / 50) * 35 : 0;

  let warmthOverlayColor = 'transparent';
  if (warmthVal > 50) {
    const warmAlpha = (((warmthVal - 50) / 50) * 0.28).toFixed(3);
    warmthOverlayColor = `rgba(246, 189, 118, ${warmAlpha})`;
  } else if (warmthVal < 50) {
    const coolAlpha = (((50 - warmthVal) / 50) * 0.26).toFixed(3);
    warmthOverlayColor = `rgba(110, 168, 254, ${coolAlpha})`;
  }

  const smoothVal = Math.min(100, Math.max(0, params.smooth ?? 0));
  const smoothOpacity = Number(((smoothVal / 100) * 0.45).toFixed(3));

  const dynamicFilter = `brightness(${b.toFixed(3)}) contrast(${c.toFixed(
    3
  )}) saturate(${s.toFixed(3)}) sepia(${sepiaPct.toFixed(1)}%)`;

  const prefix = baseFilter && baseFilter !== 'none' ? `${baseFilter} ` : '';
  return {
    cssFilter: `${prefix}${dynamicFilter}`,
    warmthOverlayColor,
    smoothOpacity,
  };
}
