"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { createNoise3D } from "simplex-noise";
import { cn } from "../../lib/utils";

interface VortexProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  particleCount?: number; // base particle count
  rangeY?: number;
  baseHue?: number;
  baseSpeed?: number;
  rangeSpeed?: number;
  baseRadius?: number;
  rangeRadius?: number;
  backgroundColor?: string;
}

const Vortex: React.FC<VortexProps> = ({
  children,
  className,
  containerClassName,
  particleCount = 700,
  rangeY = 100,
  baseHue = 220,
  baseSpeed = 0.0,
  rangeSpeed = 1.5,
  baseRadius = 1,
  rangeRadius = 2,
  backgroundColor = "#000000",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();
  const noise3D = createNoise3D();

  const particlePropCount = 9;
  let particleProps = new Float32Array(0);
  let particlePropsLength = 0;
  let tick = 0;
  let center: [number, number] = [0, 0];

  const TAU = Math.PI * 2;
  const rangeHue = 100;
  const baseTTL = 50;
  const rangeTTL = 150;
  const noiseSteps = 3;
  const xOff = 0.00125;
  const yOff = 0.00125;
  const zOff = 0.0005;

  const rand = (n: number) => n * Math.random();
  const randRange = (n: number) => n - rand(2 * n);
  const fadeInOut = (t: number, m: number) => {
    const hm = 0.5 * m;
    return Math.abs(((t + hm) % m) - hm) / hm;
  };
  const lerp = (n1: number, n2: number, speed: number) =>
    (1 - speed) * n1 + speed * n2;

  const initParticles = (canvas: HTMLCanvasElement, count: number) => {
    tick = 0;
    particlePropsLength = count * particlePropCount;
    particleProps = new Float32Array(particlePropsLength);
    for (let i = 0; i < particlePropsLength; i += particlePropCount) {
      initParticle(i, canvas);
    }
  };

  const initParticle = (i: number, canvas: HTMLCanvasElement) => {
    const x = rand(canvas.width);
    const y = center[1] + randRange(rangeY);
    const ttl = baseTTL + rand(rangeTTL);
    const speed = baseSpeed + rand(rangeSpeed);
    const radius = baseRadius + rand(rangeRadius);

    // 🎨 Slightly warmer hues on mobile
    const isMobile = window.innerWidth < 768;
    const hue = baseHue + rand(rangeHue) + (isMobile ? 40 : 0);

    particleProps.set([x, y, 0, 0, 0, ttl, speed, radius, hue], i);
  };

  const updateParticle = (
    i: number,
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement
  ) => {
    let [x, y, vx, vy, life, ttl, speed, radius, hue] = particleProps.slice(
      i,
      i + particlePropCount
    );

    const n = noise3D(x * xOff, y * yOff, tick * zOff) * noiseSteps * TAU;
    vx = lerp(vx, Math.cos(n), 0.5);
    vy = lerp(vy, Math.sin(n), 0.5);

    const x2 = x + vx * speed;
    const y2 = y + vy * speed;

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineWidth = radius;
    ctx.strokeStyle = `hsla(${hue},100%,60%,${fadeInOut(life, ttl)})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();

    life++;
    particleProps.set([x2, y2, vx, vy, life, ttl, speed, radius, hue], i);

    if (life > ttl || x2 > canvas.width || x2 < 0 || y2 > canvas.height || y2 < 0) {
      initParticle(i, canvas);
    }
  };

  const renderGlow = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.filter = "blur(6px) brightness(180%)"; // 🌌 smoother glow
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();

    ctx.save();
    ctx.filter = "blur(3px) brightness(150%)";
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
  };

  const renderToScreen = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
  };

  const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    tick++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlePropsLength; i += particlePropCount) {
      updateParticle(i, ctx, canvas);
    }

    renderGlow(canvas, ctx);
    renderToScreen(canvas, ctx);

    animationFrameId.current = requestAnimationFrame(() => draw(canvas, ctx));
  };

  const resize = (canvas: HTMLCanvasElement) => {
    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 🎯 Adjust center per device
    if (width < 768) {
      center = [canvas.width / 2, canvas.height / 2.8]; // closer to middle on mobile
    } else {
      center = [canvas.width / 3, canvas.height / 3.5]; // side-shifted on desktop
    }

    // 🌌 Responsive particle density
    let density;
    if (width < 640) {
      density = Math.floor(particleCount * 1.8); // mobile: +80%
      canvas.style.height = `${height * 1.3}px`; // +30% taller
    } else if (width < 1200) {
      density = Math.floor(particleCount * 1.2); // tablet: +20%
      canvas.style.height = `${height * 1.1}px`; // +10% taller
    } else {
      density = Math.floor(particleCount * 0.6); // desktop: airy
    }

    initParticles(canvas, density);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    resize(canvas);
    draw(canvas, ctx);

    const observer = new ResizeObserver(() => {
      resize(canvas);
    });
    observer.observe(document.body);

    return () => {
      observer.disconnect();
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed -top-1/2 lg:top-0 left-0 w-screen h-screen overflow-hidden bg-black",
        containerClassName
      )}
    >
      <motion.canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-[100dvw] h-[100vh]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      <div
        className={cn(
          "relative z-10 flex items-center justify-center",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default Vortex;
