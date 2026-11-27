"use client";

import React, { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  MotionValue,
} from "framer-motion";

/* ---------- Theme (matches the rest of the portfolio) ---------- */
const BLUE = "#60a5fa";
const PURPLE = "#a855f7";
const FUCHSIA = "#c026d3";
const PINK = "#e879f9";

const INK = "#ffffff";
const MUTED = "#9ca3af";
const HAIRLINE = "#1f2937";

interface StepLabelPosition {
  leftOffset?: number;
  topOffset?: number;
  translateX?: string;
  translateY?: string;
  width?: number;
}

interface StepWatermarkPosition {
  top?: string;
  left?: string;
  right?: string;
  fontSize?: string;
  opacity?: number;
}

interface Step {
  id: string;
  number: string;
  period: string;
  title: string | readonly string[];
  desc: string;
  color: string;
  pathAt: number;
  label: StepLabelPosition;
  watermark: StepWatermarkPosition;
}

/* ---------- Your 4 milestones (edit text freely) ---------- */
const STEPS: Step[] = [
  {
    id: "education",
    number: "1",
    period: "2024 – 2028",
    title: ["Bachelor of Technology", "CSE · AKTU"],
    desc: "Building strong computer science fundamentals while learning by shipping real projects.",
    color: BLUE,
    pathAt: 0.15,
    label: {
      leftOffset: 0,
      topOffset: 5,
      translateX: "-80%",
      translateY: "40px",
      width: 190,
    },
    watermark: { top: "-3rem", right: "5%", fontSize: "7rem", opacity: 0.1 },
  },
  {
    id: "intern",
    number: "2",
    period: "Jun – Sep 2025",
    title: ["Frontend Developer Intern", "Yelo India"],
    desc: "Developed responsive web applications using React, Next.js and modern CSS frameworks.",
    color: PURPLE,
    pathAt: 0.4,
    label: {
      leftOffset: -2,
      topOffset: 5,
      translateX: "12%",
      translateY: "-190px",
      width: 210,
    },
    watermark: { top: "-4rem", right: "0", fontSize: "7rem", opacity: 0.08 },
  },
  {
    id: "fullstack",
    number: "3",
    period: "Sep 2025 – Jun 2026",
    title: ["Full Stack Developer", "Yelo India"],
    desc: "Built and shipped full stack web applications, owning features from UI to APIs.",
    color: FUCHSIA,
    pathAt: 0.654,
    label: {
      leftOffset: 0,
      topOffset: 5,
      translateX: "-10%",
      translateY: "40px",
      width: 210,
    },
    watermark: { top: "-4rem", right: "5%", fontSize: "7rem", opacity: 0.1 },
  },
  {
    id: "current",
    number: "4",
    period: "Aug 2026 – Present",
    title: ["Full Stack Developer", "VisitingLink"],
    desc: "Developing scalable features across frontend, backend and databases for a live product.",
    color: PINK,
    pathAt: 0.88,
    label: {
      leftOffset: -4,
      topOffset: 5,
      translateX: "40%",
      translateY: "38px",
      width: 200,
    },
    watermark: { top: "-4rem", right: "5%", fontSize: "7rem", opacity: 0.1 },
  },
];

const VB_W = 1100;
const VB_H = 520;

const CURVE_PATH = `
  M 0 330

  C 55 315, 115 460, 200 445

  C 350 430, 360 250, 470 260

  C 565 265, 585 390, 650 390

  C 735 390, 820 130, 900 60

  C 960 -5, 1040 -10, 1100 -30
`;

interface PathPoint {
  x: number;
  y: number;
}

function usePathPoints(pathD: string, fractions: number[]) {
  const pathRef = useRef<SVGPathElement>(null);
  const pointsRef = useRef<PathPoint[]>([]);
  const [, bump] = React.useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const len = path.getTotalLength();
    pointsRef.current = fractions.map((f) => {
      const pt = path.getPointAtLength(len * f);
      return { x: pt.x, y: pt.y };
    });
    bump();
  }, [pathD, fractions]);

  return {
    pathRef,
    points: pointsRef.current,
  };
}

function renderStepTitle(title: string | readonly string[]) {
  if (Array.isArray(title)) {
    return title.map((line, i) => (
      <React.Fragment key={line}>
        {i > 0 && <br />}
        {line}
      </React.Fragment>
    ));
  }
  return title;
}

/* ---------- Progress-driven pieces (all synced to the line) ---------- */

function MarkerDot({
  progress,
  at,
  cx,
  cy,
  color,
}: {
  progress: MotionValue<number>;
  at: number;
  cx: number;
  cy: number;
  color: string;
}) {
  const opacity = useTransform(progress, [at - 0.04, at], [0.25, 1]);
  const scale = useTransform(
    progress,
    [at - 0.04, at, at + 0.05],
    [0.6, 1.25, 1],
  );
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r="5"
      fill={color}
      style={{
        opacity,
        scale,
        transformBox: "fill-box",
        transformOrigin: "center",
      }}
    />
  );
}

function StepLabel({
  progress,
  at,
  style,
  children,
}: {
  progress: MotionValue<number>;
  at: number;
  style: React.CSSProperties;
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, [at - 0.02, at + 0.08], [0, 1]);
  const y = useTransform(progress, [at - 0.02, at + 0.08], [10, 0]);
  return (
    // Outer div: positioning only (left/top/width/transform)
    <div className="absolute" style={style}>
      {/* Inner motion.div: animation only (opacity/y), so transforms never clash */}
      <motion.div className="relative" style={{ opacity, y }}>
        {children}
      </motion.div>
    </div>
  );
}

const CURVE_DURATION = 2.6;

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);
  const isCurveInView = useInView(curveRef, {
    once: true,
    amount: 0.75,
    margin: "0px 0px -10% 0px",
  });

  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const isMobileTimelineInView = useInView(mobileTimelineRef, {
    once: true,
    amount: 0.3,
    margin: "0px 0px -10% 0px",
  });

  const fractions = useMemo(() => STEPS.map((s) => s.pathAt), []);
  const { pathRef, points } = usePathPoints(CURVE_PATH, fractions);

  /* One progress value (0 → 1) drives the line, dots and labels */
  const progress = useMotionValue(0);
  // Hide the round cap at progress 0 so no stray dot shows before the draw starts
  const lineOpacity = useTransform(progress, [0, 0.01], [0, 1]);

  useEffect(() => {
    if (!isCurveInView) return;
    const controls = animate(progress, 1, {
      duration: CURVE_DURATION,
      ease: [0.45, 0, 0.25, 1], // smooth ease-in-out
    });
    return () => controls.stop();
  }, [isCurveInView, progress]);

  const handleContactClick = () => {
    const contact = document.querySelector("#contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
    else window.location.href = "/contact";
  };

  const buttonStyle: React.CSSProperties = {
    backgroundImage: `linear-gradient(135deg, ${BLUE} 0%, ${PURPLE} 55%, ${PINK} 100%)`,
    boxShadow: `0 8px 28px ${PURPLE}55`,
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative w-full overflow-hidden bg-black py-16 md:min-h-screen md:py-32"
    >
      <div className="mx-auto max-w-[95vw] px-4 md:max-w-[90vw] md:px-12">
        {/* Mobile — vertical process timeline */}
        <div className="md:hidden">
          <h2
            className="mb-3 text-2xl font-semibold leading-[1.15] tracking-[-0.02em]"
            style={{ color: INK }}
          >
            My Journey
          </h2>
          <p className="mb-10 text-sm leading-relaxed" style={{ color: MUTED }}>
            Key milestones in my development career, from learning the
            fundamentals to shipping full stack products.
          </p>

          <div ref={mobileTimelineRef} className="relative">
            {STEPS.map((step, index) => {
              const isLast = index === STEPS.length - 1;
              const nextColor = STEPS[index + 1]?.color ?? step.color;
              return (
                <div key={`mob-${step.id}`} className="relative flex gap-4">
                  {/* Rail: numbered marker + connecting segment */}
                  <div className="flex flex-shrink-0 flex-col items-center">
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={
                        isMobileTimelineInView
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0.6, opacity: 0 }
                      }
                      transition={{
                        duration: 0.4,
                        delay: index * 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 bg-black text-[13px] font-bold"
                      style={{
                        borderColor: step.color,
                        color: step.color,
                        boxShadow: `0 0 18px ${step.color}55`,
                      }}
                    >
                      {step.number}
                    </motion.span>
                    {!isLast && (
                      <span
                        className="mt-1 w-px flex-1 overflow-hidden"
                        style={{ minHeight: 64, backgroundColor: HAIRLINE }}
                      >
                        <motion.span
                          className="block w-full origin-top"
                          style={{
                            height: "100%",
                            backgroundImage: `linear-gradient(180deg, ${step.color}, ${nextColor})`,
                          }}
                          initial={{ scaleY: 0 }}
                          animate={
                            isMobileTimelineInView
                              ? { scaleY: 1 }
                              : { scaleY: 0 }
                          }
                          transition={{
                            duration: 0.5,
                            delay: index * 0.22 + 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div
                    className={`relative min-w-0 flex-1 ${isLast ? "pb-0" : "pb-9"}`}
                  >
                    <span
                      className="pointer-events-none absolute -top-3 right-0 select-none font-semibold leading-none"
                      style={{ fontSize: "3.75rem", opacity: 0.07, color: INK }}
                      aria-hidden
                    >
                      {step.number}
                    </span>
                    <p
                      className="relative pt-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
                      style={{ color: step.color }}
                    >
                      {step.period}
                    </p>
                    <h4
                      className="relative mb-1.5 mt-1 text-[15px] font-semibold leading-snug tracking-[-0.01em]"
                      style={{ color: INK }}
                    >
                      {renderStepTitle(step.title)}
                    </h4>
                    <p
                      className="relative max-w-[85%] text-[13px] leading-relaxed"
                      style={{ color: MUTED }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleContactClick}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
            style={buttonStyle}
          >
            Let’s Connect
          </button>
        </div>

        {/* Desktop — curve layout */}
        <div className="relative hidden min-h-[480px] w-full sm:min-h-[520px] md:block">
          <div className="relative z-20 mb-10 max-w-md lg:absolute lg:-top-16 lg:left-0 lg:mb-0">
            <p
              className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em]"
              style={{ color: PINK }}
            >
              Key milestones
            </p>
            <h2
              className="mb-5 text-3xl font-semibold leading-[1.1] tracking-[-0.025em] md:text-4xl lg:text-[42px]"
              style={{ color: INK }}
            >
              My Journey
            </h2>
            <p
              className="mb-8 text-sm leading-relaxed md:text-[15px]"
              style={{ color: MUTED }}
            >
              Key milestones in my development career, from learning the
              fundamentals to shipping full stack products.
            </p>
            <button
              type="button"
              onClick={handleContactClick}
              className="inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
              style={buttonStyle}
            >
              Let’s Connect
            </button>
          </div>

          <div className="relative h-[360px] w-full md:h-[400px] lg:h-[480px]">
            <div
              className="pointer-events-none absolute right-[2%] top-[14%] z-0 h-64 w-64 rounded-full opacity-30 md:h-80 md:w-80"
              style={{
                background: `radial-gradient(circle, ${PURPLE}88 0%, transparent 70%)`,
              }}
              aria-hidden
            />

            <div
              ref={curveRef}
              className="relative h-[420px] w-full lg:h-[500px]"
            >
              <svg
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                className="absolute inset-0 h-full w-full overflow-visible"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient
                    id="journeyCurve"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor={BLUE} stopOpacity="0.25" />
                    <stop offset="8%" stopColor={BLUE} stopOpacity="1" />
                    <stop offset="40%" stopColor={PURPLE} stopOpacity="1" />
                    <stop offset="70%" stopColor={FUCHSIA} stopOpacity="1" />
                    <stop offset="92%" stopColor={PINK} stopOpacity="1" />
                    <stop offset="100%" stopColor={PINK} stopOpacity="0.25" />
                  </linearGradient>
                </defs>

                {/* hidden path used only for measuring points */}
                <path ref={pathRef} d={CURVE_PATH} fill="none" stroke="none" />

                {/* faint track */}
                <path
                  d={CURVE_PATH}
                  fill="none"
                  stroke={HAIRLINE}
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* animated gradient line, driven by progress */}
                <motion.path
                  d={CURVE_PATH}
                  fill="none"
                  stroke="url(#journeyCurve)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ pathLength: progress, opacity: lineOpacity }}
                />

                {points.map((point, index) => {
                  const step = STEPS[index];
                  const isCurrent = index === STEPS.length - 1;
                  return (
                    <g key={step.id}>
                      {isCurrent && (
                        <motion.circle
                          cx={point.x}
                          cy={point.y}
                          fill="none"
                          stroke={step.color}
                          strokeWidth="2"
                          initial={{ r: 14, opacity: 0 }}
                          animate={
                            isCurveInView
                              ? { r: [14, 30], opacity: [0.7, 0] }
                              : { r: 14, opacity: 0 }
                          }
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: CURVE_DURATION,
                          }}
                        />
                      )}
                      <circle cx={point.x} cy={point.y} r="14" fill="#000" />
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="14"
                        fill="none"
                        stroke={step.color}
                        strokeOpacity="0.35"
                        strokeWidth="1.5"
                      />
                      <MarkerDot
                        progress={progress}
                        at={step.pathAt}
                        cx={point.x}
                        cy={point.y}
                        color={step.color}
                      />
                    </g>
                  );
                })}
              </svg>

              {points.map((point, index) => {
                const step = STEPS[index];
                const { label, watermark } = step;
                const left = (point.x / VB_W) * 100 + (label.leftOffset ?? 0);
                const top = (point.y / VB_H) * 100 + (label.topOffset ?? 0);

                return (
                  <StepLabel
                    key={`label-${step.id}`}
                    progress={progress}
                    at={step.pathAt}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      width: label.width ?? 190,
                      transform: `translate(${label.translateX ?? "-15%"}, ${label.translateY ?? "40px"})`,
                    }}
                  >
                    <span
                      className="pointer-events-none absolute select-none font-semibold leading-none"
                      style={{
                        top: watermark.top ?? "-4rem",
                        left: watermark.left,
                        right: watermark.right ?? "0",
                        fontSize: watermark.fontSize ?? "7rem",
                        opacity: watermark.opacity ?? 0.1,
                        color: INK,
                      }}
                      aria-hidden
                    >
                      {step.number}
                    </span>

                    <div className="relative text-left">
                      <p
                        className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]"
                        style={{ color: step.color }}
                      >
                        {step.period}
                      </p>
                      <h4
                        className="mb-2 text-sm font-semibold leading-snug tracking-[-0.01em] sm:text-[15px]"
                        style={{ color: INK }}
                      >
                        {renderStepTitle(step.title)}
                      </h4>
                      <p
                        className="text-[11px] leading-relaxed sm:text-xs"
                        style={{ color: MUTED }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </StepLabel>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
