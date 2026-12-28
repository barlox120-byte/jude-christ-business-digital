export type ResultCategory = 'all' | 'platforms' | 'mobile_money';

export interface MasonryItem {
  id: string | number;
  img: string;
  width?: number;
  height?: number;
  title?: string;
  description?: string;
  alt?: string;
  url?: string;
  span?: number;
  category?: Exclude<ResultCategory, 'all'>;
}

export interface GridMetrics {
  count: number;
  size: number;
}

export interface TilePlacement {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LayoutTile<T extends MasonryItem = MasonryItem> extends TilePlacement {
  item: T;
  id: string;
}

export interface LayoutResult<T extends MasonryItem = MasonryItem> {
  tiles: Array<LayoutTile<T>>;
  height: number;
}

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const keyOf = (item: Pick<MasonryItem, 'id'>): string => String(item.id);

export const aspectOf = (
  item: Pick<MasonryItem, 'id' | 'width' | 'height'>,
  measured: Record<string, number>
): number => {
  const width = item.width ?? 0;
  const height = item.height ?? 0;
  if (width > 0 && height > 0) return height / width;
  const key = keyOf(item);
  if (measured[key]) return measured[key];
  if (height > 0) return height / 600;
  return 1;
};

export const needsMeasure = (item: Pick<MasonryItem, 'height'>): boolean =>
  !((item.height ?? 0) > 0);

export const gridOf = (
  width: number,
  columns: 'auto' | number,
  columnWidth: number,
  gap: number
): GridMetrics => {
  const fixed = Number(columns);
  const count =
    columns !== 'auto' && fixed > 0
      ? Math.max(1, Math.round(fixed))
      : Math.max(1, Math.floor((width + gap) / (Math.max(40, columnWidth) + gap)));
  return { count, size: Math.max(1, (width - gap * (count - 1)) / count) };
};

export const place = (
  heights: number[],
  item: MasonryItem,
  grid: GridMetrics,
  gap: number,
  measured: Record<string, number>,
  commit: boolean
): TilePlacement => {
  const { count, size } = grid;
  const span = Math.min(count, Math.max(1, Math.round(item.span || 1)));
  let column = 0;
  let top = Infinity;
  for (let start = 0; start <= count - span; start++) {
    let y = 0;
    for (let k = start; k < start + span; k++) {
      y = Math.max(y, heights[k]);
    }
    if (y < top - 0.5) {
      top = y;
      column = start;
    }
  }
  const w = size * span + gap * (span - 1);
  const h = Math.max(1, w * aspectOf(item, measured));
  if (commit) {
    for (let k = column; k < column + span; k++) {
      heights[k] = top + h + gap;
    }
  }
  return {
    x: Math.round(column * (size + gap)),
    y: Math.round(top),
    w,
    h,
  };
};

export const layoutOf = <T extends MasonryItem>(
  list: T[],
  width: number,
  columns: 'auto' | number,
  columnWidth: number,
  gap: number,
  measured: Record<string, number>
): LayoutResult<T> => {
  const grid = gridOf(width, columns, columnWidth, gap);
  const heights = new Array<number>(grid.count).fill(0);
  const tiles = list.map((item) => ({
    item,
    id: keyOf(item),
    ...place(heights, item, grid, gap, measured, true),
  }));
  return {
    tiles,
    height: Math.max(0, Math.max(...heights) - gap),
  };
};

export const slotsFor = (
  others: MasonryItem[],
  dragged: MasonryItem,
  width: number,
  columns: 'auto' | number,
  columnWidth: number,
  gap: number,
  measured: Record<string, number>
): Array<{ x: number; y: number }> => {
  const grid = gridOf(width, columns, columnWidth, gap);
  const heights = new Array<number>(grid.count).fill(0);
  const slots: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= others.length; i++) {
    const slot = place(heights, dragged, grid, gap, measured, false);
    slots.push({ x: slot.x + slot.w / 2, y: slot.y + slot.h / 2 });
    if (i < others.length) {
      place(heights, others[i], grid, gap, measured, true);
    }
  }
  return slots;
};

export const filterResultItems = <T extends { category?: Exclude<ResultCategory, 'all'> }>(
  items: T[],
  category: ResultCategory
): T[] => {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
};
