import { useEffect, useRef } from 'react';

type StarfieldProps = {
  starColor?: string;
  bgColor?: string;
  opacity?: number;
  speed?: number;
  quantity?: number;
};

type Star = { x: number; y: number; z: number; px: number; py: number };

export function Starfield({
  starColor = 'rgba(137,170,204,.72)',
  bgColor = 'rgb(10,10,10)',
  opacity = 0.24,
  speed = 0.65,
  quantity = 260,
}: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let depth = 1;
    let stars: Star[] = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const makeStar = (): Star => ({
      x: (Math.random() - .5) * width * 2,
      y: (Math.random() - .5) * height * 2,
      z: Math.random() * depth + 1,
      px: 0,
      py: 0,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      depth = (width + height) / 2;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: quantity }, makeStar);
    };

    const draw = () => {
      context.fillStyle = reducedMotion ? bgColor : `rgba(10,10,10,${opacity})`;
      context.fillRect(0, 0, width, height);
      context.strokeStyle = starColor;
      const cx = width / 2;
      const cy = height / 2;

      for (const star of stars) {
        const x = cx + (star.x / star.z) * (quantity / 2);
        const y = cy + (star.y / star.z) * (quantity / 2);
        if (star.px && x > 0 && x < width && y > 0 && y < height) {
          context.globalAlpha = Math.max(.12, 1 - star.z / depth);
          context.lineWidth = Math.max(.35, (1 - star.z / depth) * 1.35);
          context.beginPath();
          context.moveTo(star.px, star.py);
          context.lineTo(x, y);
          context.stroke();
        }
        star.px = x;
        star.py = y;
        if (!reducedMotion) star.z -= speed;
        if (star.z < 1 || x < -40 || x > width + 40 || y < -40 || y > height + 40) Object.assign(star, makeStar(), { px: 0, py: 0 });
      }
      context.globalAlpha = 1;
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    resize();
    draw();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [bgColor, opacity, quantity, speed, starColor]);

  return <canvas ref={canvasRef} aria-hidden="true" className="block pointer-events-none" />;
}
