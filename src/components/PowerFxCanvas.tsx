import { useEffect, useRef } from "react";
import type { ThemePreset } from "../types/portfolio";

interface PowerFxCanvasProps {
  theme: ThemePreset;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  t: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

interface Bolt {
  pts: { x: number; y: number }[];
  life: number;
}

interface Streak {
  x: number;
  y: number;
  len: number;
  speed: number;
  a: number;
}

export function PowerFxCanvas({ theme }: PowerFxCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const particles: Particle[] = Array.from(
      { length: Math.min(48, Math.max(20, Math.floor(w / 32))) },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: -0.22 - Math.random() * 0.52,
        r: 1 + Math.random() * 2.1,
        a: 0.16 + Math.random() * 0.42,
        t: Math.random(),
      })
    );

    const streaks: Streak[] = Array.from({ length: 14 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 80 + Math.random() * 140,
      speed: 2.8 + Math.random() * 4.4,
      a: 0.08 + Math.random() * 0.2,
    }));

    const ripples: Ripple[] = [];
    const bolts: Bolt[] = [];

    const onClick = (e: MouseEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 8,
        maxR: 170,
        alpha: 0.55,
        color: themeRef.current.to,
      });
    };
    window.addEventListener("click", onClick);

    const spawnBolt = () => {
      const startX = Math.random() * w;
      const pts = [{ x: startX, y: 0 }];
      let cx = startX;
      let cy = 0;
      while (cy < h * 0.72) {
        cx += (Math.random() - 0.5) * 90;
        cy += 38 + Math.random() * 52;
        pts.push({ x: cx, y: cy });
      }
      bolts.push({ pts, life: 1 });
    };

    let rafId = 0;
    let frame = 0;
    let angle = 0;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      frame++;
      angle += 0.008;
      const t = themeRef.current;

      // Ambient energy motes
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = h + 8;
          p.x = Math.random() * w;
        }
        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.t > 0.5 ? t.to : t.from;
        ctx.globalAlpha = p.a;
        ctx.fill();
      }

      // Mode-specific power animations
      if (t.fx === "reactor" || t.fx === "mandala" || t.fx === "steel") {
        ctx.save();
        ctx.translate(w * 0.84, h * 0.52);
        ctx.rotate(angle * (t.fx === "mandala" ? 1.25 : 0.7));
        ctx.strokeStyle = t.to;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([18, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(w, h) * 0.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(-angle * 2.1);
        ctx.strokeStyle = t.from;
        ctx.setLineDash([8, 14]);
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(w, h) * 0.2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (t.fx === "lightning") {
        if (frame % 72 === 0) spawnBolt();
        for (let i = bolts.length - 1; i >= 0; i--) {
          const b = bolts[i];
          ctx.save();
          ctx.beginPath();
          b.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.strokeStyle = t.to;
          ctx.lineWidth = 2.4 * b.life;
          ctx.shadowBlur = 18;
          ctx.shadowColor = t.to;
          ctx.globalAlpha = b.life * 0.58;
          ctx.stroke();
          ctx.restore();
          b.life -= 0.042;
          if (b.life <= 0) bolts.splice(i, 1);
        }
      } else if (t.fx === "photon") {
        for (const s of streaks) {
          s.x += s.speed;
          s.y -= s.speed * 0.32;
          if (s.x > w + s.len || s.y < -s.len) {
            s.x = -s.len;
            s.y = Math.random() * h * 1.15;
          }
          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.32);
          grad.addColorStop(0, t.to);
          grad.addColorStop(1, "transparent");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = s.a;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.len, s.y + s.len * 0.32);
          ctx.stroke();
        }
      } else if (t.fx === "aurora") {
        ctx.save();
        ctx.strokeStyle = t.to;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.16;
        for (let line = 0; line < 3; line++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 40) {
            const y = h * (0.28 + line * 0.22) + Math.sin(x * 0.004 + angle * 3 + line * 1.4) * 48;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      } else if (t.fx === "kinetic" && frame % 92 === 0) {
        ripples.push({
          x: w * 0.78,
          y: h * 0.5,
          r: 18,
          maxR: Math.min(w, h) * 0.54,
          alpha: 0.28,
          color: t.to,
        });
      }

      // Click & kinetic shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.8;
        rp.alpha *= 0.96;
        if (rp.alpha < 0.015 || rp.r > rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color || t.to;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = rp.alpha;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    tick();
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else tick();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
      aria-hidden="true"
    />
  );
}
