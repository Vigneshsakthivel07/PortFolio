import { type ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

interface TiltMetalCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltMetalCard({ children, className = "" }: TiltMetalCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const reset = () => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }));

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.6 }}
      style={{ transformPerspective: 1000 }}
      className={`metal-glass relative overflow-hidden rounded-[18px] transition-colors duration-300 ${className}`}
    >
      {/* Top anodized hairline rim */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-75"
        style={{
          background: "linear-gradient(90deg, transparent, var(--accent-from), var(--accent-to), transparent)",
        }}
        aria-hidden="true"
      />
      {/* Specular glare */}
      <span
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, color-mix(in srgb, var(--accent-to) 18%, rgba(255,255,255,0.12)), transparent 52%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
