export type FlexCarouselPreset = 'liquid' | 'ribbon' | 'vortex' | 'arch';
export type FlexCarouselIntro = 'rise' | 'bloom' | 'spin' | 'deal' | 'none';
export type FlexCarouselFit = 'natural' | 'portrait' | 'square' | 'landscape';
export type FlexCarouselCurl = 'twist' | 'rise' | 'fall';

export interface FlexCarouselItem {
  id?: string;
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
  /** Optional known natural aspect ratio (width / height) before image decode. */
  aspect?: number;
}

export interface CarouselPresetConfig {
  lensWidth: number;
  lensHeight: number;
  tilt: number;
  roundness: number;
  bend: number;
  reach: number;
  curl: FlexCarouselCurl;
  dispersion: number;
  liquid: number;
  followCursor: boolean;
}

export const BEND_PRESETS: Record<FlexCarouselPreset, CarouselPresetConfig> = {
  liquid: {
    lensWidth: 0.74,
    lensHeight: 1.18,
    tilt: 62,
    roundness: 1,
    bend: 0.34,
    reach: 0.38,
    curl: 'twist',
    dispersion: 0.45,
    liquid: 0,
    followCursor: false,
  },
  ribbon: {
    lensWidth: 0.8,
    lensHeight: 0.8,
    tilt: 0,
    roundness: 1,
    bend: 0.34,
    reach: 0.34,
    curl: 'twist',
    dispersion: 0.4,
    liquid: 0,
    followCursor: false,
  },
  vortex: {
    lensWidth: 0.7,
    lensHeight: 0.95,
    tilt: 30,
    roundness: 1,
    bend: 0.46,
    reach: 0.3,
    curl: 'twist',
    dispersion: 0.5,
    liquid: 0,
    followCursor: false,
  },
  arch: {
    lensWidth: 0.8,
    lensHeight: 0.8,
    tilt: 0,
    roundness: 1,
    bend: 0.3,
    reach: 0.36,
    curl: 'rise',
    dispersion: 0.4,
    liquid: 0,
    followCursor: false,
  },
};

export const FIT_ASPECT: Partial<Record<FlexCarouselFit, number>> = {
  portrait: 0.75,
  square: 1,
  landscape: 4 / 3,
};

export interface CarouselMetrics {
  cardH: number;
  widths: number[];
  centers: number[];
  gap: number;
  loop: number;
}

export function wrap(value: number, size: number): number {
  if (size <= 0) return 0;
  return ((((value + size / 2) % size) + size) % size) - size / 2;
}

export function clamp01(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}

export function easeOut(value: number): number {
  return 1 - Math.pow(1 - clamp01(value), 3);
}

export function easeOutQuint(value: number): number {
  return 1 - Math.pow(1 - clamp01(value), 5);
}

export function easeInOut(value: number): number {
  const t = clamp01(value);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function computeMetrics(
  aspects: number[],
  containerHeight: number,
  cardHeightRatio: number,
  gap: number,
  fit: FlexCarouselFit = 'natural',
): CarouselMetrics {
  const cardH = Math.max(24, cardHeightRatio * containerHeight);
  const fixed = FIT_ASPECT[fit];
  const widths = aspects.map((aspect) => (fixed ?? aspect) * cardH);
  const centers: number[] = [];
  let cursor = 0;
  for (let i = 0; i < widths.length; i++) {
    centers.push(cursor + widths[i] / 2);
    cursor += widths[i] + gap;
  }
  return { cardH, widths, centers, gap, loop: Math.max(cursor, 1) };
}

export function findNearestIndex(metrics: CarouselMetrics, at: number): number {
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < metrics.centers.length; i++) {
    const dist = Math.abs(wrap(metrics.centers[i] - at, metrics.loop));
    if (dist < bestDist) {
      bestDist = dist;
      best = i;
    }
  }
  return best;
}

export function computeSnapPoint(metrics: CarouselMetrics, at: number): number {
  if (!metrics.centers.length) return at;
  const i = findNearestIndex(metrics, at);
  return at + wrap(metrics.centers[i] - at, metrics.loop);
}

export function remapPosition(
  from: CarouselMetrics,
  to: CarouselMetrics,
  at: number,
): number {
  if (!from.centers.length || !to.centers.length) return at;
  const i = findNearestIndex(from, at);
  const offset = wrap(at - from.centers[i], from.loop);
  const cycles = Math.round((at - offset - from.centers[i]) / from.loop);
  const ratio = from.widths[i] > 0 ? to.widths[i] / from.widths[i] : 1;
  return cycles * to.loop + to.centers[i] + offset * ratio;
}

export function computeSteppedGoal(
  metrics: CarouselMetrics,
  goal: number,
  delta: number,
): number {
  const n = metrics.centers.length;
  if (n === 0 || delta === 0) return goal;
  let at = computeSnapPoint(metrics, goal);
  let index = findNearestIndex(metrics, at);
  const steps = Math.abs(delta);
  for (let k = 0; k < steps; k++) {
    const next = (index + (delta > 0 ? 1 : n - 1)) % n;
    const distance =
      delta > 0
        ? metrics.widths[index] / 2 + metrics.gap + metrics.widths[next] / 2
        : -(metrics.widths[next] / 2 + metrics.gap + metrics.widths[index] / 2);
    at += distance;
    index = next;
  }
  return at;
}

export function computeGoalForIndex(
  metrics: CarouselMetrics,
  goal: number,
  index: number,
): number {
  const n = metrics.centers.length;
  if (n === 0) return goal;
  const i = ((index % n) + n) % n;
  return goal + wrap(metrics.centers[i] - goal, metrics.loop);
}
