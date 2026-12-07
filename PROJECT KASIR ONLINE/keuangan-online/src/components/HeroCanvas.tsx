'use client';

import React, { useEffect, useRef } from 'react';
import { BgMode } from '@/lib/types';

export function HeroCanvas({ bgMode }: { bgMode: BgMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || bgMode === 'OFF') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let w = 0;
    let h = 0;
    let tick = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = Math.max(320, parent.offsetWidth);
      h = Math.max(150, parent.offsetHeight);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodes = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
    }));

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      tick += 0.02;

      if (bgMode === 'NET') {
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 130) {
              ctx.strokeStyle = `rgba(5, 150, 105, ${(1 - dist / 130) * 0.14})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
          ctx.fillStyle = 'rgba(5, 150, 105, 0.25)';
          ctx.beginPath();
          ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (bgMode === 'WAVES') {
        for (let line = 0; line < 4; line++) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(5, 150, 105, ${0.08 + line * 0.03})`;
          ctx.lineWidth = 1.5;
          for (let x = 0; x <= w; x += 12) {
            const y = h * 0.55 + Math.sin(x * 0.012 + tick + line * 0.9) * (16 + line * 5);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(frame);
    };

    animId = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [bgMode]);

  if (bgMode === 'OFF') return null;
  return <canvas ref={canvasRef} id="hero-3d-canvas" />;
}
