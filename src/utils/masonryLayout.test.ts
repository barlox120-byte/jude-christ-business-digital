import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aspectOf,
  clamp,
  filterResultItems,
  gridOf,
  layoutOf,
  needsMeasure,
  slotsFor,
  type MasonryItem,
} from './masonryLayout';

test('clamp restricts numbers within bounds', () => {
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(4, 0, 10), 4);
  assert.equal(clamp(15, 0, 10), 10);
});

test('aspectOf uses explicit dimensions, then measured map, then fallback', () => {
  assert.equal(aspectOf({ id: 'a', width: 540, height: 1080 }, {}), 2);
  assert.equal(aspectOf({ id: 'b' }, { b: 1.5 }), 1.5);
  assert.equal(aspectOf({ id: 'c' }, {}), 1);
  assert.equal(needsMeasure({ height: 520 }), false);
  assert.equal(needsMeasure({}), true);
});

test('gridOf computes auto column count and exact column width', () => {
  const auto = gridOf(960, 'auto', 280, 16);
  assert.equal(auto.count, 3);
  assert.equal(auto.size, (960 - 32) / 3);

  const fixed = gridOf(900, 2, 240, 20);
  assert.equal(fixed.count, 2);
  assert.equal(fixed.size, 440);
});

test('layoutOf places tiles in shortest column and respects span', () => {
  const items: MasonryItem[] = [
    { id: '1', img: '/1.jpg', width: 400, height: 400 },
    { id: '2', img: '/2.jpg', width: 400, height: 800 },
    { id: '3', img: '/3.jpg', width: 400, height: 200 },
    { id: 'wide', img: '/4.jpg', width: 800, height: 200, span: 2 },
  ];

  const result = layoutOf(items, 820, 2, 240, 20, {});
  assert.equal(result.tiles.length, 4);

  const [t1, t2, t3, tWide] = result.tiles;
  assert.equal(t1.x, 0);
  assert.equal(t1.y, 0);
  assert.equal(t2.x, 420);
  assert.equal(t2.y, 0);
  // Tile 3 goes into column 0 (shorter: 400 vs 800)
  assert.equal(t3.x, 0);
  assert.equal(t3.y, 420);
  // Span 2 tile spans full width below the tallest column
  assert.equal(tWide.x, 0);
  assert.equal(tWide.w, 820);
  assert.equal(tWide.y, 820);
  assert.equal(result.height, Math.round(tWide.y + tWide.h));
});

test('slotsFor returns one candidate slot per insertion index', () => {
  const others: MasonryItem[] = [
    { id: '1', img: '/1.jpg', width: 400, height: 400 },
    { id: '2', img: '/2.jpg', width: 400, height: 400 },
  ];
  const dragged: MasonryItem = { id: 'd', img: '/d.jpg', width: 400, height: 300 };
  const slots = slotsFor(others, dragged, 820, 2, 240, 20, {});
  assert.equal(slots.length, others.length + 1);
  assert.ok(slots.every((s) => Number.isFinite(s.x) && Number.isFinite(s.y)));
});

test('filterResultItems filters accurately by category', () => {
  const sample = [
    { id: 'a', category: 'platforms' as const },
    { id: 'b', category: 'mobile_money' as const },
    { id: 'c', category: 'platforms' as const },
  ];
  assert.equal(filterResultItems(sample, 'all').length, 3);
  assert.equal(filterResultItems(sample, 'platforms').length, 2);
  assert.equal(filterResultItems(sample, 'mobile_money').length, 1);
});
