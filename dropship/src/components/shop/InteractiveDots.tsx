"use client";

import { useEffect, useRef } from "react";

export default function InteractiveDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    // Grid of dots
    const SPACING = 38;
    let cols: number, rows: number;
    type Dot = { bx: number; by: number; x: number; y: number; vx: number; vy: number };
    let dots: Dot[] = [];

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      cols = Math.ceil(canvas.width / SPACING) + 1;
      rows = Math.ceil(canvas.height / SPACING) + 1;
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ bx: c * SPACING, by: r * SPACING, x: c * SPACING, y: r * SPACING, vx: 0, vy: 0 });
        }
      }
    }
    resize();

    function onMouseMove(e: MouseEvent) {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function onMouseLeave() { mouse.current = { x: -9999, y: -9999 }; }
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const d of dots) {
        const dx = d.x - mouse.current.x;
        const dy = d.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 90;
        const force = Math.max(0, (radius - dist) / radius);

        // Spring back to base position
        const springX = (d.bx - d.x) * 0.12;
        const springY = (d.by - d.y) * 0.12;

        // Repel from cursor
        const repelX = dist > 0 ? (dx / dist) * force * 18 : 0;
        const repelY = dist > 0 ? (dy / dist) * force * 18 : 0;

        d.vx = (d.vx + springX + repelX) * 0.72;
        d.vy = (d.vy + springY + repelY) * 0.72;
        d.x += d.vx;
        d.y += d.vy;

        // Dot opacity reacts to proximity
        const alpha = 0.18 + force * 0.55;
        const r = 2 + force * 2.5;

        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 237, 179, ${alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
      style={{ zIndex: 1 }}
    />
  );
}
