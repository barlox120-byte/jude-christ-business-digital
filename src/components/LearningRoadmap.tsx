import { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface RoadmapStep {
  num: string;
  title: string;
  description: string;
  tiltClass: string;
  side: 'left' | 'right';
}

const ROADMAP_STEPS: RoadmapStep[] = [
  {
    num: '01',
    title: 'Te lancer dans le business digital',
    description:
      'Pose des bases simples et concrètes pour démarrer en ligne avec méthode, même si tu pars de zéro.',
    tiltClass: 'md:-rotate-[1.5deg]',
    side: 'left',
  },
  {
    num: '02',
    title: 'Créer et vendre des produits digitaux',
    description:
      'Conçois tes propres produits digitaux et structure une offre claire prête à être vendue en ligne.',
    tiltClass: 'md:rotate-[1.5deg]',
    side: 'right',
  },
  {
    num: '03',
    title: 'Trouver des clients et les fidéliser',
    description:
      'Attire tes premiers acheteurs et garde-les sur la durée grâce à une approche simple sur WhatsApp, TikTok et Instagram.',
    tiltClass: 'md:-rotate-[1.2deg]',
    side: 'left',
  },
  {
    num: '04',
    title: 'Maîtriser la publicité Facebook Ads',
    description:
      'Utilise la publicité Facebook pour amplifier ta visibilité, toucher de nouvelles audiences et générer plus de ventes.',
    tiltClass: 'md:rotate-[1.3deg]',
    side: 'right',
  },
  {
    num: '05',
    title: 'Automatiser tes ventes',
    description:
      'Mets en place un système automatisé qui présente ton offre et vend pour toi, même quand tu dors.',
    tiltClass: 'md:-rotate-[1.2deg]',
    side: 'left',
  },
];

interface AnchorPoint {
  x: number;
  y: number;
}

interface ConnectorCurve {
  d: string;
  arrowD: string;
}

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function cubicPoint(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
): number {
  const mt = 1 - t;
  return (
    mt * mt * mt * p0 +
    3 * mt * mt * t * p1 +
    3 * mt * t * t * p2 +
    t * t * t * p3
  );
}

function cubicTangent(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
): number {
  const mt = 1 - t;
  return (
    3 * mt * mt * (p1 - p0) +
    6 * mt * t * (p2 - p1) +
    3 * t * t * (p3 - p2)
  );
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function findTrimT(
  p0: AnchorPoint,
  p1: AnchorPoint,
  p2: AnchorPoint,
  p3: AnchorPoint,
  gapPx: number
): number {
  // Binary search from t=1 backward to place arrowhead tip at exact gapPx from destination dot center
  let lo = 0.72;
  let hi = 1.0;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) * 0.5;
    const x = cubicPoint(mid, p0.x, p1.x, p2.x, p3.x);
    const y = cubicPoint(mid, p0.y, p1.y, p2.y, p3.y);
    const dist = Math.hypot(p3.x - x, p3.y - y);
    if (dist > gapPx) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return lo;
}

function computeConnectorCurve(
  from: AnchorPoint,
  to: AnchorPoint,
  fromSide: 'left' | 'right'
): ConnectorCurve {
  const isRightward = fromSide === 'left';
  const dx = Math.abs(to.x - from.x);
  const dy = to.y - from.y;
  const cpOffset = Math.max(dx * 0.62, 82);

  // Subtle upward departure arch matching the requested curve feel before descending cleanly
  const arch = Math.min(Math.max(dy * 0.08, 12), 26);

  const p0 = from;
  const p1: AnchorPoint = {
    x: isRightward ? from.x + cpOffset : from.x - cpOffset,
    y: from.y - arch,
  };
  const p2: AnchorPoint = {
    x: isRightward ? to.x - cpOffset : to.x + cpOffset,
    y: to.y,
  };
  const p3 = to;

  // Trim curve smoothly so the dashed stroke ends cleanly right at the arrowhead tip outside the orb ring
  const tipGapPx = 13.5;
  const tEnd = findTrimT(p0, p1, p2, p3, tipGapPx);

  // De Casteljau split for exact sub-curve [0..tEnd]
  const ax = lerp(p0.x, p1.x, tEnd);
  const ay = lerp(p0.y, p1.y, tEnd);
  const bx = lerp(p1.x, p2.x, tEnd);
  const by = lerp(p1.y, p2.y, tEnd);
  const cx = lerp(p2.x, p3.x, tEnd);
  const cy = lerp(p2.y, p3.y, tEnd);
  const dx1 = lerp(ax, bx, tEnd);
  const dy1 = lerp(ay, by, tEnd);
  const ex1 = lerp(bx, cx, tEnd);
  const ey1 = lerp(by, cy, tEnd);
  const tipX = lerp(dx1, ex1, tEnd);
  const tipY = lerp(dy1, ey1, tEnd);

  const d = `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} C ${ax.toFixed(1)} ${ay.toFixed(1)}, ${dx1.toFixed(1)} ${dy1.toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`;

  // Crisp arrowhead chevron tangent-aligned right into the incoming border dot
  const tx = cubicTangent(tEnd, p0.x, p1.x, p2.x, p3.x);
  const ty = cubicTangent(tEnd, p0.y, p1.y, p2.y, p3.y);
  const angle = Math.atan2(ty, tx);

  const size = 8.5;
  const wingAngle = 2.52;
  const x1 = tipX + Math.cos(angle + wingAngle) * size;
  const y1 = tipY + Math.sin(angle + wingAngle) * size;
  const x2 = tipX + Math.cos(angle - wingAngle) * size;
  const y2 = tipY + Math.sin(angle - wingAngle) * size;

  const arrowD = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;

  return { d, arrowD };
}

interface ConnectorPalette {
  line: string;
  arrow: string;
}

const CONNECTOR_PALETTES: ConnectorPalette[] = [
  { line: '#0099ff', arrow: '#0f5ecc' },
  { line: '#10b981', arrow: '#047857' },
  { line: '#f59e0b', arrow: '#b45309' },
  { line: '#8b5cf6', arrow: '#6d28d9' },
];

function MobileConnector({
  progress,
  index,
}: {
  progress: number;
  index: number;
}) {
  const arrowOpacity = clamp01((progress - 0.72) / 0.28);
  const maskId = `jc-mob-mask-${index}`;
  const palette = CONNECTOR_PALETTES[index % CONNECTOR_PALETTES.length];

  return (
    <div
      aria-hidden="true"
      className="md:hidden flex flex-col items-center h-[68px] justify-center"
    >
      <svg viewBox="0 0 24 44" fill="none" className="w-6 h-[44px] overflow-visible">
        <defs>
          <mask id={maskId}>
            <path
              d="M12 0 L12 36"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - progress}
            />
          </mask>
        </defs>
        <path
          d="M12 0 L12 34"
          stroke={palette.line}
          strokeOpacity="0.88"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="5 5"
          mask={`url(#${maskId})`}
          className="jc-connector-flow"
        />
        <path
          d="M7 29 L12 35 L17 29"
          stroke={palette.arrow}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: arrowOpacity }}
        />
      </svg>
    </div>
  );
}

const CONNECTOR_COUNT = ROADMAP_STEPS.length - 1;

export function LearningRoadmap() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inDotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const outDotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Direct SVG path refs updated synchronously after React commits card transforms
  const maskPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dashPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const arrowHaloRefs = useRef<(SVGPathElement | null)[]>([]);
  const arrowPathRefs = useRef<(SVGPathElement | null)[]>([]);

  const [cardProgress, setCardProgress] = useState<number[]>(() =>
    ROADMAP_STEPS.map(() => 0)
  );
  const [lineProgress, setLineProgress] = useState<number[]>(() =>
    Array.from({ length: CONNECTOR_COUNT }, () => 0)
  );

  // Sync SVG paths straight to real DOM dot centers AFTER every committed transform (zero frame lag!)
  const syncSvgPaths = () => {
    const track = trackRef.current;
    const svg = svgRef.current;
    if (!track || !svg) return;

    if (window.innerWidth < 768) return;

    const containerRect = track.getBoundingClientRect();
    svg.setAttribute('width', String(containerRect.width));
    svg.setAttribute('height', String(containerRect.height));
    svg.setAttribute(
      'viewBox',
      `0 0 ${containerRect.width} ${containerRect.height}`
    );

    for (let i = 0; i < CONNECTOR_COUNT; i++) {
      const fromEl = outDotRefs.current[i];
      const toEl = inDotRefs.current[i + 1];
      if (!fromEl || !toEl) continue;

      const fr = fromEl.getBoundingClientRect();
      const tr = toEl.getBoundingClientRect();

      const fromPt: AnchorPoint = {
        x: fr.left + fr.width / 2 - containerRect.left,
        y: fr.top + fr.height / 2 - containerRect.top,
      };
      const toPt: AnchorPoint = {
        x: tr.left + tr.width / 2 - containerRect.left,
        y: tr.top + tr.height / 2 - containerRect.top,
      };

      const curve = computeConnectorCurve(fromPt, toPt, ROADMAP_STEPS[i].side);
      maskPathRefs.current[i]?.setAttribute('d', curve.d);
      dashPathRefs.current[i]?.setAttribute('d', curve.d);
      arrowHaloRefs.current[i]?.setAttribute('d', curve.arrowD);
      arrowPathRefs.current[i]?.setAttribute('d', curve.arrowD);
    }
  };

  useLayoutEffect(() => {
    syncSvgPaths();
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ro = new ResizeObserver(syncSvgPaths);
    ro.observe(track);
    window.addEventListener('resize', syncSvgPaths);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncSvgPaths);
    };
  }, []);

  // Scroll-linked progressive choreography (each card lands, pin pops, dashed arrow draws to the next card)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCardProgress(ROADMAP_STEPS.map(() => 1));
      setLineProgress(Array.from({ length: CONNECTOR_COUNT }, () => 1));
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const vh = window.innerHeight || 800;

      const cardRects: (DOMRect | null)[] = [];

      const nextCards = ROADMAP_STEPS.map((_, i) => {
        const el = cardRefs.current[i];
        if (!el) {
          cardRects.push(null);
          return 0;
        }
        const rect = el.getBoundingClientRect();
        cardRects.push(rect);
        const cardCenter = rect.top + rect.height * 0.42;

        // Card fades & lifts in between 94% vh and 66% vh
        const raw = clamp01((vh * 0.94 - cardCenter) / (vh * 0.28));
        return easeOutCubic(raw);
      });

      const nextLines = Array.from({ length: CONNECTOR_COUNT }, (_, i) => {
        const fromRect = cardRects[i];
        const toRect = cardRects[i + 1];
        if (!fromRect || !toRect) return 0;

        // Line draws progressively between card i becoming visible and card i+1 arriving
        const fromCenter = fromRect.top + fromRect.height * 0.5;
        const toCenter = toRect.top + toRect.height * 0.5;
        const span = Math.max(toCenter - fromCenter, 120);
        const trigger = vh * 0.78;
        const raw = clamp01((trigger - fromCenter) / (span * 0.92));
        return easeOutCubic(raw);
      });

      setCardProgress(nextCards);
      setLineProgress(nextLines);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative overflow-x-clip bg-[linear-gradient(180deg,#f6f8fc_0%,#f9fbff_46%,#f3f6fc_100%)] py-16 sm:py-22"
    >
      {/* Subtle decorative radial glow behind roadmap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(780px,95vw)] h-[min(760px,80%)] rounded-full bg-[radial-gradient(circle,rgba(129,181,255,0.15)_0%,rgba(249,251,255,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1060px] mx-auto px-5 sm:px-8">

      {/* Clean centered header echoing the video choreography */}
      <div className="relative z-10 text-center max-w-[680px] mx-auto mb-14 sm:mb-18">
        <h2 className="jc-heading-underline jc-heading-underline-center font-extrabold tracking-[-0.03em] leading-[1.08] text-[clamp(1.85rem,4.8vw,2.85rem)] text-[#0b111e]">
          Ce que tu vas apprendre
        </h2>
        <p className="mt-4 text-[15.5px] sm:text-[16px] text-[#272727]/85">
          Les 5 étapes, dans l&apos;ordre : du premier pas jusqu&apos;à l&apos;automatisation de tes ventes en ligne.
        </p>
      </div>

      {/* Staggered alternating roadmap with scroll-drawn curved dashed connectors & pinned border dots */}
      <div ref={trackRef} className="relative z-10">
        <svg
          ref={svgRef}
          aria-hidden="true"
          fill="none"
          className="hidden md:block pointer-events-none select-none absolute inset-0 overflow-visible z-0"
        >
          <defs>
            {Array.from({ length: CONNECTOR_COUNT }, (_, idx) => (
              <mask key={`mask-${idx}`} id={`jc-curve-mask-${idx}`}>
                <path
                  ref={(el) => {
                    maskPathRefs.current[idx] = el;
                  }}
                  stroke="white"
                  strokeWidth="12"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - (lineProgress[idx] ?? 0)}
                />
              </mask>
            ))}
          </defs>

          {Array.from({ length: CONNECTOR_COUNT }, (_, idx) => {
            const p = lineProgress[idx] ?? 0;
            const arrowOpacity = clamp01((p - 0.78) / 0.22);
            const palette = CONNECTOR_PALETTES[idx % CONNECTOR_PALETTES.length];

            return (
              <g key={`curve-${idx}`}>
                <path
                  ref={(el) => {
                    dashPathRefs.current[idx] = el;
                  }}
                  stroke={palette.line}
                  strokeOpacity="0.88"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeDasharray="6 7"
                  mask={`url(#jc-curve-mask-${idx})`}
                  className="jc-connector-flow"
                />
                <path
                  ref={(el) => {
                    arrowHaloRefs.current[idx] = el;
                  }}
                  stroke="#ffffff"
                  strokeWidth="5.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: arrowOpacity }}
                />
                <path
                  ref={(el) => {
                    arrowPathRefs.current[idx] = el;
                  }}
                  stroke={palette.arrow}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: arrowOpacity }}
                />
              </g>
            );
          })}
        </svg>

        <div className="relative z-10 flex flex-col">
          {ROADMAP_STEPS.map((step, index) => {
            const isLeft = step.side === 'left';
            const isLast = index === ROADMAP_STEPS.length - 1;
            const p = cardProgress[index] ?? 1;

            // Two-beat card choreography from the reference video:
            const shellOpacity = 0.08 + 0.92 * p;
            const shellY = (1 - p) * 26;
            const shellScale = 0.96 + 0.04 * p;

            // Pushpin pops cleanly once card starts settling
            const pinRaw = clamp01((p - 0.32) / 0.55);
            const pinScale = pinRaw <= 0 ? 0 : easeOutCubic(pinRaw);

            // Text sharpens right after card shell enters
            const textOpacity = clamp01((p - 0.14) / 0.72);
            const textY = (1 - textOpacity) * 10;

            return (
              <div
                key={step.num}
                className={`${index > 0 ? 'md:mt-8 lg:mt-10' : ''}`}
              >
                <div
                  className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="w-full md:w-[356px] lg:w-[388px] will-change-transform"
                    style={{
                      opacity: shellOpacity,
                      transform: `translate3d(0, ${shellY.toFixed(1)}px, 0) scale(${shellScale.toFixed(3)})`,
                    }}
                  >
                    <article
                      className={`group relative rounded-[24px] p-[6px] bg-white border border-[#d6e0f2] shadow-[0_14px_34px_rgba(11,17,30,0.065)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:rotate-0 hover:-translate-y-1.5 hover:border-[#81b5ff] hover:shadow-[0_22px_46px_rgba(15,94,204,0.14)] ${step.tiltClass}`}
                    >
                      {/* 3D glossy blue pushpin on top edge — pops in dead-center as card lands */}
                      <span
                        aria-hidden="true"
                        className="jc-pin-orb pointer-events-none absolute -top-[10px] left-1/2 z-20 w-[20px] h-[20px] rounded-full transition-transform duration-200"
                        style={{
                          transform: `translateX(-50%) scale(${pinScale.toFixed(3)})`,
                        }}
                      />

                      {/* Desktop INCOMING anchor dot (unified blue orb, closer to outgoing dot) */}
                      {index > 0 && (
                        <span
                          ref={(el) => {
                            inDotRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className={`hidden md:block jc-pin-orb pointer-events-none absolute -translate-y-1/2 z-30 w-[13px] h-[13px] rounded-full ring-[2.5px] ring-white transition-transform duration-300 group-hover:scale-115 ${
                            isLast ? 'top-1/2' : 'top-[42%]'
                          } ${isLeft ? '-right-[6.5px]' : '-left-[6.5px]'}`}
                        />
                      )}

                      {/* Desktop OUTGOING anchor dot (unified blue orb, closer to incoming dot) */}
                      {!isLast && (
                        <span
                          ref={(el) => {
                            outDotRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className={`hidden md:block jc-pin-orb pointer-events-none absolute -translate-y-1/2 z-30 w-[13px] h-[13px] rounded-full ring-[2.5px] ring-white transition-transform duration-300 group-hover:scale-115 ${
                            index === 0 ? 'top-1/2' : 'top-[56%]'
                          } ${isLeft ? '-right-[6.5px]' : '-left-[6.5px]'}`}
                        />
                      )}

                      {/* Double inner card frame matching the video */}
                      <div className="rounded-[18px] bg-[#f8faff] border border-[#e4ebf8] px-6 py-6 sm:px-7 sm:py-7 transition-colors duration-300 group-hover:bg-white group-hover:border-[#d5e4ff]">
                        <div
                          style={{
                            opacity: textOpacity,
                            transform: `translate3d(0, ${textY.toFixed(1)}px, 0)`,
                          }}
                        >
                          <div className="tabular-nums font-extrabold tracking-[-0.04em] leading-none text-[2.35rem] sm:text-[2.7rem] text-[#81a8e0] group-hover:text-[#0099ff] transition-colors duration-300">
                            {step.num}
                          </div>
                          <h3 className="mt-3 font-extrabold tracking-[-0.025em] leading-[1.18] text-[1.22rem] sm:text-[1.32rem] text-[#0b111e]">
                            {step.title}
                          </h3>
                          <p className="mt-2.5 text-[14.25px] sm:text-[14.75px] leading-[1.58] text-[#272727]/85">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Mobile bottom anchor dot (unified blue orb matching top pushpin) */}
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="md:hidden jc-pin-orb pointer-events-none absolute -bottom-[7px] left-1/2 -translate-x-1/2 z-20 w-[13px] h-[13px] rounded-full ring-[2.5px] ring-white"
                        />
                      )}
                    </article>
                  </div>
                </div>

                {/* Mobile scroll-drawn vertical dashed connector between cards */}
                {!isLast && (
                  <MobileConnector
                    progress={lineProgress[index] ?? 1}
                    index={index}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </div>
  );
}
