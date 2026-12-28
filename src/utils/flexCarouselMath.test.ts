import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeGoalForIndex,
  computeMetrics,
  computeSnapPoint,
  computeSteppedGoal,
  easeInOut,
  easeOut,
  easeOutQuint,
  findNearestIndex,
  remapPosition,
  wrap,
} from './flexCarouselMath';

test('wrap normalizes offsets symmetrically around zero', () => {
  assert.equal(wrap(0, 100), 0);
  assert.equal(wrap(60, 100), -40);
  assert.equal(wrap(-60, 100), 40);
  assert.equal(wrap(225, 100), 25);
  assert.equal(wrap(10, 0), 0);
});

test('clamp01 and easing curves stay bounded and monotonic at endpoints', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.4), 0.4);
  assert.equal(clamp01(2), 1);

  assert.equal(easeOut(0), 0);
  assert.equal(easeOut(1), 1);
  assert.equal(easeOutQuint(0), 0);
  assert.equal(easeOutQuint(1), 1);
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(0.5), 0.5);
  assert.equal(easeInOut(1), 1);
});

test('computeMetrics computes natural and fixed aspect widths accurately', () => {
  const natural = computeMetrics([0.5, 1.0, 0.75], 600, 0.5, 20, 'natural');
  assert.equal(natural.cardH, 300);
  assert.deepEqual(natural.widths, [150, 300, 225]);
  assert.deepEqual(natural.centers, [75, 320, 602.5]);
  assert.equal(natural.loop, 735);

  const square = computeMetrics([0.5, 1.5], 400, 0.5, 10, 'square');
  assert.deepEqual(square.widths, [200, 200]);
  assert.deepEqual(square.centers, [100, 310]);
  assert.equal(square.loop, 420);
});

test('findNearestIndex and computeSnapPoint wrap across loop boundaries', () => {
  const m = computeMetrics([1, 1, 1], 400, 0.5, 20, 'natural');
  // widths: [200, 200, 200], centers: [100, 320, 540], loop: 660
  assert.equal(findNearestIndex(m, 110), 0);
  assert.equal(findNearestIndex(m, 330), 1);
  assert.equal(findNearestIndex(m, -120), 2);
  assert.equal(computeSnapPoint(m, -110), -120);
  assert.equal(computeSnapPoint(m, 765), 760);
});

test('computeSteppedGoal and computeGoalForIndex step seamlessly around the loop', () => {
  const m = computeMetrics([0.5, 1, 0.5], 400, 0.5, 20, 'natural');
  // widths: [100, 200, 100], centers: [50, 220, 390], loop: 460
  const next1 = computeSteppedGoal(m, m.centers[0], 1);
  assert.equal(findNearestIndex(m, next1), 1);
  assert.equal(next1, 220);

  const prevFrom0 = computeSteppedGoal(m, m.centers[0], -1);
  assert.equal(findNearestIndex(m, prevFrom0), 2);
  assert.equal(prevFrom0, -70);

  const direct2 = computeGoalForIndex(m, m.centers[0], 2);
  assert.equal(direct2, -70);
  assert.equal(findNearestIndex(m, direct2), 2);
});

test('remapPosition preserves active card index when container resizes', () => {
  const small = computeMetrics([0.6, 1, 0.5], 400, 0.5, 16, 'natural');
  const large = computeMetrics([0.6, 1, 0.5], 700, 0.5, 16, 'natural');
  const mapped = remapPosition(small, large, small.centers[1]);
  assert.equal(findNearestIndex(large, mapped), 1);
  assert.ok(Math.abs(mapped - large.centers[1]) < 0.001);
});
