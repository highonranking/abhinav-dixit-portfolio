"use client";

import { useEffect, useRef } from "react";
import { useViewMode } from "@/components/mode-provider";

type Point = {
  x: number;
  y: number;
  originX: number;
  originY: number;
  phase: number;
};

export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { mode } = useViewMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1000, y: -1000 };
    let points: Point[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const step = width < 700 ? 68 : 92;
      points = [];
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          points.push({ x, y, originX: x, originY: y, phase: x * 0.013 + y * 0.009 });
        }
      }
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const isXray = mode === "xray";
      const elapsed = media.matches ? 0 : time * 0.00018;

      for (const point of points) {
        const dx = point.x - pointer.x;
        const dy = point.y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const influence = media.matches ? 0 : Math.max(0, 1 - distance / 190);
        const targetX = point.originX + Math.sin(elapsed + point.phase) * (isXray ? 3 : 1.2);
        const targetY = point.originY + Math.cos(elapsed + point.phase) * (isXray ? 3 : 1.2);
        point.x += (targetX + (distance ? (dx / distance) * influence * 18 : 0) - point.x) * 0.04;
        point.y += (targetY + (distance ? (dy / distance) * influence * 18 : 0) - point.y) * 0.04;

        context.beginPath();
        context.arc(point.x, point.y, isXray ? 1.25 : 0.8, 0, Math.PI * 2);
        context.fillStyle = isXray
          ? `rgba(199, 255, 60, ${0.32 + influence * 0.7})`
          : `rgba(232, 229, 221, ${0.08 + influence * 0.38})`;
        context.fill();

        if (distance < 190) {
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(point.x, point.y);
          context.strokeStyle = isXray
            ? `rgba(199, 255, 60, ${influence * 0.18})`
            : `rgba(232, 229, 221, ${influence * 0.08})`;
          context.lineWidth = 0.6;
          context.stroke();
        }
      }

      if (!media.matches) frame = requestAnimationFrame(draw);
    };

    const handlePointer = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="ambient-field" aria-hidden="true" />;
}
