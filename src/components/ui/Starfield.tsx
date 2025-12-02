"use client";
import React, { useRef, useEffect } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  opacity: number;
  pulseSpeed: number;
  pulseOffset: number;
  colorIndex: number;
}

const OptimizedStarfield: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Optimized resize with debouncing
    let resizeTimeout: NodeJS.Timeout;
    const resize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const ratio = Math.min(window.devicePixelRatio, 2); // Cap at 2x for performance
        canvas.width = window.innerWidth * ratio;
        canvas.height = window.innerHeight * ratio;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.scale(ratio, ratio);
        initParticles();
      }, 100);
    };

    resize();
    window.addEventListener("resize", resize);

    // Throttled mouse tracking
    let mouseTimeout: NodeJS.Timeout;
    const handleMouseMove = (e: MouseEvent) => {
      clearTimeout(mouseTimeout);
      mouseTimeout = setTimeout(() => {
        mouseRef.current = { x: e.clientX, y: e.clientY };
      }, 16); // ~60fps throttle
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Optimized color palette
    const colors = [
      { r: 96, g: 165, b: 250, hex: "#60a5fa" },
      { r: 168, g: 85, b: 247, hex: "#a855f7" },
      { r: 147, g: 51, b: 234, hex: "#9333ea" },
      { r: 192, g: 38, b: 211, hex: "#c026d3" },
      { r: 219, g: 39, b: 119, hex: "#db2777" },
      { r: 232, g: 121, b: 249, hex: "#e879f9" },
    ];

    // Adaptive particle count and size based on screen size
    const getParticleCount = () => {
      const width = window.innerWidth;
      if (width < 640) return 25;
      if (width < 1024) return 45;
      return 70;
    };

    const getParticleSize = () => {
      const width = window.innerWidth;
      if (width < 640) return { min: 0.5, max: 1.2 }; // Mobile: smaller
      if (width < 1024) return { min: 0.7, max: 1.5 }; // Tablet: medium
      return { min: 0.8, max: 1.8 }; // Desktop: original size
    };

    const initParticles = () => {
      const count = getParticleCount();
      const sizeRange = getParticleSize();

      particlesRef.current = Array.from({ length: count }, () => {
        const size =
          Math.random() * (sizeRange.max - sizeRange.min) + sizeRange.min;
        return {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size,
          baseSize: size,
          opacity: Math.random() * 0.4 + 0.6,
          pulseSpeed: Math.random() * 0.012 + 0.006,
          pulseOffset: Math.random() * Math.PI * 2,
          colorIndex: Math.floor(Math.random() * colors.length),
        };
      });
    };

    initParticles();

    // Pre-create gradient cache
    const gradientCache = new Map<string, CanvasGradient>();

    const draw = () => {
      timeRef.current += 0.016;

      // Smooth fade effect for trails
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;

      // Responsive connection distance
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth < 1024;
      const connectionDistance = isMobile ? 100 : isTablet ? 130 : 150;
      const connectionDistanceSq = connectionDistance * connectionDistance;

      // Responsive line width
      const lineWidth = isMobile ? 0.3 : 0.5;

      // Draw connections with spatial partitioning optimization
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Only check particles ahead to avoid duplicate lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connectionDistanceSq) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / connectionDistance) * 0.2;

            const c1 = colors[p1.colorIndex];
            const c2 = colors[p2.colorIndex];

            // Use cached gradient or create new one
            const gradKey = `${p1.x}-${p1.y}-${p2.x}-${p2.y}`;
            let grad = gradientCache.get(gradKey);

            if (!grad) {
              grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
              grad.addColorStop(0, `rgba(${c1.r},${c1.g},${c1.b},${opacity})`);
              grad.addColorStop(1, `rgba(${c2.r},${c2.g},${c2.b},${opacity})`);
              if (gradientCache.size < 100) gradientCache.set(gradKey, grad);
            }

            ctx.strokeStyle = grad;
            ctx.lineWidth = lineWidth;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      // Responsive glow multiplier
      const glowMultiplier = isMobile ? 3 : 4;
      const shadowBlurMultiplier = isMobile ? 10 : 15;

      for (const p of particles) {
        // Mouse interaction with optimized distance check
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const distSq = dx * dx + dy * dy;
        const interactionDistSq = 160 * 160;

        if (distSq < interactionDistSq) {
          const dist = Math.sqrt(distSq);
          const force = (160 - dist) / 160;
          p.vx -= (dx / dist) * force * 0.025;
          p.vy -= (dy / dist) * force * 0.025;
        }

        // Smooth deceleration with minimum speed to keep particles moving
        p.vx *= 0.995;
        p.vy *= 0.995;

        // Add slight random drift to keep particles in motion
        p.vx += (Math.random() - 0.5) * 0.01;
        p.vy += (Math.random() - 0.5) * 0.01;

        // Limit max speed
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const maxSpeed = 1.5;
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges with smooth transition
        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = window.innerHeight + 10;
        if (p.y > window.innerHeight + 10) p.y = -10;

        // Smooth pulse animation
        const pulse =
          Math.sin(timeRef.current * 60 * p.pulseSpeed + p.pulseOffset) * 0.2 +
          0.8;
        const size = p.baseSize * pulse;
        const color = colors[p.colorIndex];

        // Outer glow (responsive size)
        const glowGrad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          size * glowMultiplier
        );
        glowGrad.addColorStop(
          0,
          `rgba(${color.r},${color.g},${color.b},${p.opacity * 0.8})`
        );
        glowGrad.addColorStop(
          0.4,
          `rgba(${color.r},${color.g},${color.b},${p.opacity * 0.3})`
        );
        glowGrad.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, size * glowMultiplier), 0, Math.PI * 2);
        ctx.fill();

        // Main particle with soft shadow (responsive)
        ctx.shadowBlur = shadowBlurMultiplier * pulse;
        ctx.shadowColor = color.hex;
        ctx.globalAlpha = p.opacity * pulse;

        // Particle core gradient
        const coreGrad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          Math.max(0.5, size)
        );
        coreGrad.addColorStop(0, "#ffffff");
        coreGrad.addColorStop(0.3, color.hex);
        coreGrad.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0.5)`);

        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
      }

      ctx.shadowBlur = 0;

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      clearTimeout(resizeTimeout);
      clearTimeout(mouseTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 bg-black"
      style={{
        display: "block",
        touchAction: "none",
      }}
    />
  );
};

export default OptimizedStarfield;
