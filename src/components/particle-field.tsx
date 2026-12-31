"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; phase: number };

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let particles: Particle[] = [];

    function resize() {
      window.cancelAnimationFrame(frame);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(72, Math.max(26, Math.round((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.2,
        radius: 0.8 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      }));
      draw(0);
    }

    function draw(time: number) {
      context!.clearRect(0, 0, width, height);
      if (pointer.x > 0 && pointer.y > 0) {
        const glow = context!.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 210);
        glow.addColorStop(0, "rgba(184, 255, 92, 0.2)");
        glow.addColorStop(0.24, "rgba(157, 231, 70, 0.105)");
        glow.addColorStop(1, "rgba(157, 231, 70, 0)");
        context!.fillStyle = glow;
        context!.fillRect(pointer.x - 210, pointer.y - 210, 420, 420);
      }

      for (const particle of particles) {
        if (!reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < -8) particle.x = width + 8;
          if (particle.x > width + 8) particle.x = -8;
          if (particle.y < -8) particle.y = height + 8;
          if (particle.y > height + 8) particle.y = -8;
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < 130) {
            const force = (130 - distance) / 130;
            particle.x += (dx / distance) * force * 1.4;
            particle.y += (dy / distance) * force * 1.4;
          }
        }

        const pulse = reduceMotion ? 0.62 : 0.45 + ((Math.sin(time * 0.0007 + particle.phase) + 1) * 0.2);
        context!.beginPath();
        context!.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context!.fillStyle = `rgba(193, 245, 105, ${pulse})`;
        context!.shadowColor = "rgba(164, 235, 73, 0.8)";
        context!.shadowBlur = 13;
        context!.fill();
      }
      context!.shadowBlur = 0;

      if (pointer.x > 0 && pointer.y > 0) {
        context!.beginPath();
        context!.arc(pointer.x, pointer.y, 3.2, 0, Math.PI * 2);
        context!.fillStyle = "rgba(221, 255, 167, 0.98)";
        context!.shadowColor = "rgba(180, 255, 92, 1)";
        context!.shadowBlur = 22;
        context!.fill();
        context!.beginPath();
        context!.arc(pointer.x, pointer.y, 8, 0, Math.PI * 2);
        context!.strokeStyle = "rgba(180, 255, 92, 0.62)";
        context!.lineWidth = 1;
        context!.stroke();
        context!.shadowBlur = 0;
      }

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 132) {
            const midpointX = (a.x + b.x) / 2;
            const midpointY = (a.y + b.y) / 2;
            const pointerDistance = Math.hypot(midpointX - pointer.x, midpointY - pointer.y);
            const interaction = Math.max(0, 1 - pointerDistance / 190);
            context!.beginPath();
            context!.moveTo(a.x, a.y);
            context!.lineTo(b.x, b.y);
            context!.strokeStyle = `rgba(178, 255, 93, ${(1 - distance / 132) * (0.14 + interaction * 0.48)})`;
            context!.lineWidth = 0.7 + interaction * 1.05;
            context!.shadowColor = "rgba(165, 255, 80, 0.92)";
            context!.shadowBlur = interaction * 16;
            context!.stroke();
            context!.shadowBlur = 0;
          }
        }
      }
      if (!reduceMotion && !document.hidden) frame = window.requestAnimationFrame(draw);
    }

    function onPointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }
    function onPointerLeave() {
      pointer.x = -1000;
      pointer.y = -1000;
    }
    function onVisibilityChange() {
      if (document.hidden) window.cancelAnimationFrame(frame);
      else if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
