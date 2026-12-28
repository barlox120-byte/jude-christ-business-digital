import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  clamp01,
  computeGoalForIndex,
  computeMetrics,
  computeSnapPoint,
  computeSteppedGoal,
  easeOutQuint,
  findNearestIndex,
  wrap,
  type FlexCarouselCurl,
  type FlexCarouselFit,
  type FlexCarouselItem,
} from '../utils/flexCarouselMath';

export interface FlexCarouselFallbackControls {
  wake: () => void;
  setItems: (next: FlexCarouselItem[]) => void;
  stepBy: (delta: number) => void;
  goTo: (index: number) => void;
  closeFocus: () => void;
}

interface FlexCarouselFallbackProps {
  items: FlexCarouselItem[];
  cardHeight: number;
  gap: number;
  radius: number;
  fit: FlexCarouselFit;
  bend: number;
  reach: number;
  curl: FlexCarouselCurl;
  squeeze: number;
  autoplay: boolean;
  interval: number;
  captions: boolean;
  dots: boolean;
  captureWheel: boolean;
  ariaLabel: string;
  className?: string;
  style?: CSSProperties;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  onRegisterControls?: (controls: FlexCarouselFallbackControls | null) => void;
  renderDigits: (value: number) => ReactNode;
}

interface CardTransform {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateZ: number;
  rotateY: number;
  skewY: number;
  scale: number;
  alpha: number;
  zIndex: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(edge1 - edge0, 1e-5));
  return t * t * (3 - 2 * t);
}

export function FlexCarouselFallback({
  items,
  cardHeight,
  gap,
  radius,
  fit,
  bend,
  reach,
  curl,
  squeeze,
  autoplay,
  interval,
  captions,
  dots,
  captureWheel,
  ariaLabel,
  className = '',
  style,
  onChange,
  onSelect,
  onRegisterControls,
  renderDigits,
}: FlexCarouselFallbackProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardElsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const itemsRef = useRef(items);
  const callbacksRef = useRef({ onChange, onSelect });
  const settingsRef = useRef({
    cardHeight,
    gap,
    radius,
    fit,
    bend,
    reach,
    curl,
    squeeze,
    autoplay,
    interval,
    captureWheel,
  });

  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const wakeRef = useRef<(() => void) | null>(null);
  const goToRef = useRef<((index: number) => void) | null>(null);

  useEffect(() => {
    itemsRef.current = items;
    callbacksRef.current = { onChange, onSelect };
    settingsRef.current = {
      cardHeight,
      gap,
      radius,
      fit,
      bend,
      reach,
      curl,
      squeeze,
      autoplay,
      interval,
      captureWheel,
    };
    wakeRef.current?.();
  });

  const itemsKey = items.map((i) => i.src).join('|');

  // We render 3 looped copies only for smooth infinite drag wrapping
  const copies = items.length > 0 ? [-1, 0, 1] : [];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let width = Math.max(1, container.clientWidth);
    let height = Math.max(1, container.clientHeight);
    let pos = 0;
    let vel = 0;
    let goal = 0;
    let lastPos = 0;
    let energy = 0;
    let raf = 0;
    let last = performance.now();
    let alive = true;
    let dirty = true;
    let activeIndex = -1;
    let interactedAt = -Infinity;
    let autoplayAt = performance.now();
    let hasFocus = false;
    let wheelMode = false;
    let wheelAt = 0;
    let introT = reducedMotion ? 1 : 0;
    let introDone = reducedMotion;
    let aspects = itemsRef.current.map((item) =>
      item.aspect && item.aspect > 0 ? item.aspect : 0.62,
    );
    let initialized = false;

    if (reducedMotion) {
      setRevealed(true);
    }

    let hoverTiltX = 0;
    let hoverTiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const pointer = {
      down: false,
      dragging: false,
      id: -1,
      startX: 0,
      startY: 0,
      startPos: 0,
      x: 0,
      touch: false,
      over: false,
      samples: [] as Array<{ x: number; t: number }>,
    };

    const getMetrics = () => {
      const s = settingsRef.current;
      return computeMetrics(aspects, height, s.cardHeight, s.gap, s.fit);
    };

    const computeTransform = (
      rel: number,
      cw: number,
      ch: number,
      s: typeof settingsRef.current,
      energyVal: number,
      introProgress: number,
      tiltX: number,
      tiltY: number,
    ): CardTransform => {
      const halfSpan = Math.max(width * 0.5, 1);
      const u = rel / halfSpan;
      const absU = Math.abs(u);
      const band = Math.max(0.24, s.reach * 2.0);
      const edge = smoothstep(0.04, 0.92, absU / band);
      const strength = reducedMotion ? 0 : s.bend * 1.35;

      let y = 0;
      let z = (1 - smoothstep(0, 0.85, absU)) * 120 - edge * 75;
      let rotateX = reducedMotion ? 0 : tiltY * -7;
      let rotateZ = 0;
      let rotateY = reducedMotion ? 0 : tiltX * 6;
      let skewY = 0;
      let scale = 1 - clamp01(s.squeeze) * energyVal * 0.45;

      if (s.curl === 'rise') {
        y = -edge * Math.abs(strength) * height * 0.16;
        rotateZ = Math.sign(u) * edge * strength * 11;
      } else if (s.curl === 'fall') {
        y = edge * Math.abs(strength) * height * 0.16;
        rotateZ = -Math.sign(u) * edge * strength * 11;
      } else {
        // Pronounced 3D liquid S-wave twist matching the React Bits "liquid" preset
        const signX = u === 0 ? 0 : Math.sign(u);
        const wave = Math.sin(clamp01(absU / 1.1) * Math.PI * 0.72) * signX;
        y = -wave * strength * height * 0.165;
        skewY = wave * strength * 13.5;
        rotateZ = wave * strength * 5.2;
        rotateY += -clamp01(absU) * signX * strength * 30;
      }

      // Strong pro center prominence
      const focusBoost = (1 - smoothstep(0, 0.42, absU)) * 0.085;
      scale *= 1 + focusBoost - edge * 0.08;

      // Intro rise animation
      let alpha = 1 - smoothstep(0.92, 1.55, absU) * 0.42;
      if (introProgress < 1) {
        const delay = Math.min(absU, 1) * 0.3;
        const local = clamp01((introProgress - delay) / 0.65);
        const eased = easeOutQuint(local);
        alpha *= clamp01(local * 3.5);
        y += (1 - eased) * height * 0.5;
        z -= (1 - eased) * 140;
        scale *= 0.7 + 0.3 * eased;
      }

      // Hide far offscreen cards cleanly
      const offscreen = Math.abs(rel) - cw / 2 > width * 0.8 + cw;
      if (offscreen) alpha = 0;
      if (ch <= 0) alpha = 0;

      return {
        x: rel,
        y,
        z,
        rotateX,
        rotateZ,
        rotateY,
        skewY,
        scale,
        alpha,
        zIndex: Math.round(100 - Math.min(absU * 45, 85)),
      };
    };

    const start = () => {
      if (raf || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = () => {
      dirty = true;
      start();
    };

    const stepBy = (delta: number) => {
      const m = getMetrics();
      if (!m.centers.length) return;
      goal = computeSteppedGoal(m, goal, delta);
      wheelMode = false;
      interactedAt = performance.now();
      dirty = true;
      start();
    };

    const goTo = (index: number) => {
      const m = getMetrics();
      if (!m.centers.length) return;
      goal = computeGoalForIndex(m, goal, index);
      wheelMode = false;
      interactedAt = performance.now();
      dirty = true;
      start();
    };
    goToRef.current = goTo;

    onRegisterControls?.({
      wake: () => {
        dirty = true;
        start();
      },
      setItems: (next) => {
        aspects = next.map((item) =>
          item.aspect && item.aspect > 0 ? item.aspect : 0.62,
        );
        initialized = false;
        activeIndex = -1;
        dirty = true;
        start();
      },
      stepBy,
      goTo,
      closeFocus: () => {},
    });

    const frame = (now: number) => {
      raf = 0;
      if (!alive) return;

      const s = settingsRef.current;
      const list = itemsRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!list.length) return;

      const m = getMetrics();
      if (!initialized) {
        goal = computeSnapPoint(m, 0);
        pos = goal;
        vel = 0;
        lastPos = pos;
        initialized = true;
      }

      let animating = false;

      if (!introDone) {
        introT = Math.min(1, introT + dt / 1.15);
        if (introT >= 1) {
          introDone = true;
          setRevealed(true);
        }
        animating = true;
      }

      if (wheelMode && now - wheelAt > 150) {
        goal = computeSnapPoint(m, goal);
        wheelMode = false;
      }

      if (!pointer.dragging) {
        const stiffness = wheelMode ? 80 : 58;
        const damping = 2 * Math.sqrt(stiffness);
        const steps = Math.ceil(dt / (1 / 240));
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
          const acc = stiffness * (goal - pos) - damping * vel;
          vel += acc * h;
          pos += vel * h;
        }
        if (Math.abs(goal - pos) < 0.08 && Math.abs(vel) < 0.6) {
          pos = goal;
          vel = 0;
        } else {
          animating = true;
        }
      } else {
        animating = true;
      }

      if (Math.abs(pos) > m.loop * 6) {
        const shift = Math.round(pos / m.loop) * m.loop;
        pos -= shift;
        goal -= shift;
        pointer.startPos -= shift;
        lastPos -= shift;
      }

      const current = findNearestIndex(m, pos);
      if (current !== activeIndex) {
        activeIndex = current;
        setActive(current);
        callbacksRef.current.onChange?.(current, list[current]);
      }

      if (
        s.autoplay &&
        !reducedMotion &&
        introDone &&
        !pointer.over &&
        !pointer.down &&
        !hasFocus &&
        !wheelMode &&
        Math.abs(goal - pos) < 1 &&
        now - interactedAt > 3000 &&
        now - autoplayAt > s.interval * 1000
      ) {
        autoplayAt = now;
        goal = computeSteppedGoal(m, goal, 1);
        animating = true;
      }
      if (s.autoplay && !reducedMotion) animating = true;

      const travel = Math.abs(pos - lastPos) / dt;
      lastPos = pos;
      const energyTarget = reducedMotion ? 0 : Math.min(travel / 2200, 1);
      energy +=
        (energyTarget - energy) *
        (1 - Math.exp(-dt / (energyTarget > energy ? 0.07 : 0.35)));
      if (energy > 0.001) animating = true;

      const tiltLerp = 1 - Math.exp(-dt / 0.14);
      hoverTiltX += (targetTiltX - hoverTiltX) * tiltLerp;
      hoverTiltY += (targetTiltY - hoverTiltY) * tiltLerp;
      if (
        Math.abs(targetTiltX - hoverTiltX) > 0.002 ||
        Math.abs(targetTiltY - hoverTiltY) > 0.002
      ) {
        animating = true;
      }

      if (dirty || animating || pointer.dragging) {
        dirty = false;
        const n = list.length;
        for (let copy = -1; copy <= 1; copy++) {
          for (let i = 0; i < n; i++) {
            const key = `${copy}:${i}`;
            const el = cardElsRef.current.get(key);
            if (!el) continue;
            const cw = m.widths[i];
            const ch = m.cardH;
            const baseRel = wrap(m.centers[i] - pos, m.loop);
            const rel = baseRel + copy * m.loop;
            const fx = computeTransform(
              rel,
              cw,
              ch,
              s,
              energy,
              introT,
              hoverTiltX,
              hoverTiltY,
            );
            const dragSkew = reducedMotion
              ? 0
              : Math.max(-7.5, Math.min(7.5, (vel / 850) * 4.2));

            el.style.width = `${cw.toFixed(1)}px`;
            el.style.height = `${ch.toFixed(1)}px`;
            el.style.borderRadius = `${s.radius}px`;
            el.style.opacity = fx.alpha.toFixed(3);
            el.style.zIndex = String(fx.zIndex);
            el.style.pointerEvents = fx.alpha > 0.08 ? 'auto' : 'none';
            el.style.transform =
              `translate3d(-50%, -50%, 0) ` +
              `perspective(1200px) ` +
              `translate3d(${fx.x.toFixed(1)}px, ${fx.y.toFixed(1)}px, ${fx.z.toFixed(1)}px) ` +
              `rotateX(${fx.rotateX.toFixed(2)}deg) ` +
              `rotateY(${fx.rotateY.toFixed(2)}deg) ` +
              `rotateZ(${fx.rotateZ.toFixed(2)}deg) ` +
              `skewY(${fx.skewY.toFixed(2)}deg) ` +
              `skewX(${dragSkew.toFixed(2)}deg) ` +
              `scale(${fx.scale.toFixed(4)})`;
            el.setAttribute('data-active', i === current && copy === 0 ? 'true' : 'false');
          }
        }
      }

      if (animating) {
        raf = requestAnimationFrame(frame);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dirty = true;
      start();
    });
    resizeObserver.observe(container);

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-carousel-nav]')) return;
      pointer.down = true;
      pointer.dragging = false;
      pointer.id = e.pointerId;
      pointer.startX = e.clientX;
      pointer.startY = e.clientY;
      pointer.x = e.clientX;
      pointer.startPos = pos;
      pointer.touch = e.pointerType === 'touch';
      pointer.samples = [{ x: e.clientX, t: performance.now() }];
      interactedAt = performance.now();
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.over = true;
      if (e.pointerType === 'mouse' && !pointer.dragging) {
        const rect = container.getBoundingClientRect();
        targetTiltX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        targetTiltY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        start();
      }
      if (!pointer.down || e.pointerId !== pointer.id) return;
      const dx = e.clientX - pointer.startX;
      const dy = e.clientY - pointer.startY;
      if (!pointer.dragging) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (pointer.touch && Math.abs(dy) > Math.abs(dx) * 1.15) {
          pointer.down = false;
          return;
        }
        pointer.dragging = true;
        container.setAttribute('data-dragging', '');
        try {
          container.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      pointer.x = e.clientX;
      pos = pointer.startPos - dx;
      goal = pos;
      vel = 0;
      const now = performance.now();
      pointer.samples.push({ x: e.clientX, t: now });
      if (pointer.samples.length > 6) pointer.samples.shift();
      dirty = true;
      start();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointer.down || e.pointerId !== pointer.id) return;
      const wasDragging = pointer.dragging;
      pointer.down = false;
      pointer.dragging = false;
      container.removeAttribute('data-dragging');

      const m = getMetrics();
      if (wasDragging) {
        const now = performance.now();
        const recent = pointer.samples.filter((sample) => now - sample.t < 110);
        let vx = 0;
        if (recent.length >= 2) {
          const first = recent[0];
          const lastSample = recent[recent.length - 1];
          const span = Math.max(16, lastSample.t - first.t);
          vx = (-(lastSample.x - first.x) / span) * 1000;
        }
        vel = Math.max(-3200, Math.min(3200, vx));
        const projected = pos + vel * 0.24;
        goal = computeSnapPoint(m, projected);
        dirty = true;
        start();
        return;
      }

      // Click on a card
      const cardBtn = (e.target as HTMLElement | null)?.closest(
        '[data-card-index]',
      ) as HTMLElement | null;
      if (cardBtn) {
        const idx = Number(cardBtn.getAttribute('data-card-index'));
        if (!Number.isNaN(idx) && itemsRef.current[idx]) {
          if (idx === activeIndex) {
            callbacksRef.current.onSelect?.(idx, itemsRef.current[idx]);
          } else {
            goTo(idx);
          }
        }
      }
    };

    const onPointerLeave = () => {
      pointer.over = false;
      targetTiltX = 0;
      targetTiltY = 0;
      start();
    };

    const onWheel = (e: WheelEvent) => {
      const s = settingsRef.current;
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!isHorizontal && !s.captureWheel) return;
      e.preventDefault();
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      goal += delta * 1.15;
      wheelMode = true;
      wheelAt = performance.now();
      interactedAt = wheelAt;
      dirty = true;
      start();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        const item = itemsRef.current[activeIndex];
        if (item && !(e.target as HTMLElement | null)?.closest('button')) {
          e.preventDefault();
          callbacksRef.current.onSelect?.(activeIndex, item);
        }
      }
    };

    const onFocus = () => {
      hasFocus = true;
    };
    const onBlur = () => {
      hasFocus = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('keydown', onKeyDown);
    container.addEventListener('focus', onFocus);
    container.addEventListener('blur', onBlur);

    start();

    return () => {
      alive = false;
      wakeRef.current = null;
      goToRef.current = null;
      onRegisterControls?.(null);
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('keydown', onKeyDown);
      container.removeEventListener('focus', onFocus);
      container.removeEventListener('blur', onBlur);
    };
  }, [itemsKey, onRegisterControls]);

  const current = items[active] || items[0];
  const label = current
    ? current.title || current.alt || `Capture ${active + 1}`
    : '';

  return (
    <div
      ref={containerRef}
      data-testid="student-flex-carousel"
      data-renderer="css-flex"
      data-active-index={active}
      className={`flex-carousel flex-carousel--css ${className}`.trim()}
      style={
        {
          ...style,
          '--flex-carousel-half': `${Math.min(Math.max(cardHeight, 0.05), 1) * 50}%`,
        } as CSSProperties
      }
      role="region"
      aria-roledescription="carrousel"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <div className="flex-carousel__stage">
        {copies.map((copy) =>
          items.map((item, idx) => {
            const key = `${copy}:${idx}`;
            return (
              <button
                key={key}
                ref={(node) => {
                  if (node) cardElsRef.current.set(key, node);
                  else cardElsRef.current.delete(key);
                }}
                type="button"
                tabIndex={copy === 0 ? -1 : -1}
                data-card-index={idx}
                aria-hidden={copy !== 0 ? 'true' : undefined}
                aria-label={item.title || item.alt || `Capture ${idx + 1}`}
                className="flex-carousel__css-card"
              >
                <img
                  src={item.src}
                  alt={item.alt || item.title || ''}
                  draggable={false}
                />
              </button>
            );
          }),
        )}
      </div>

      {captions && current && revealed && (
        <div className="flex-carousel__caption" aria-hidden="true">
          <span key={active} className="flex-carousel__title">
            {current.title || current.alt}
            {current.subtitle && (
              <span className="flex-carousel__subtitle">
                {current.subtitle}
              </span>
            )}
          </span>
          <span className="flex-carousel__count">
            {renderDigits(active + 1)}
            <span className="flex-carousel__slash">/</span>
            <span>{String(items.length).padStart(2, '0')}</span>
          </span>
        </div>
      )}

      {dots && revealed && items.length > 1 && (
        <div
          className="flex-carousel__dots"
          data-carousel-nav=""
          role="tablist"
          aria-label="Accéder directement à une capture"
        >
          {items.map((item, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={item.id ?? item.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Aller à la capture ${idx + 1} sur ${items.length}`}
                data-active={isActive ? 'true' : 'false'}
                className="flex-carousel__dot"
                onClick={(e) => {
                  e.stopPropagation();
                  goToRef.current?.(idx);
                }}
              />
            );
          })}
        </div>
      )}

      <div className="flex-carousel__live" aria-live="polite" aria-atomic="true">
        {`${label}, ${active + 1} sur ${items.length}`}
      </div>
    </div>
  );
}
