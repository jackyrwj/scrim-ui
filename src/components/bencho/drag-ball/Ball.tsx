"use client";

import "./Ball.css";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const WELL = { w: 300, h: 200 };
const SWELL = 0.06;

export function Ball({
  size = 56,
  grip = 50,
}: {
  stretch?: number;
  give?: number;
  size?: number;
  grip?: number;
} = {}) {
  const g = Math.min(1, Math.max(0, grip / 100));
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const trailX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.7 });
  const trailY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.7 });
  const armed = useRef(false);

  const grab = () => {
    if (armed.current) return;
    armed.current = true;
  };
  const drop = () => {
    if (!armed.current) return;
    armed.current = false;
  };

  const reach = { x: (WELL.w - size) / 2, y: (WELL.h - size) / 2 };

  return (
    <div className="drg-well" style={{ width: WELL.w, height: WELL.h }}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="drg-goo" x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={7} result="smear" />
            <feColorMatrix
              in="smear"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
            />
          </filter>
        </defs>
      </svg>

      <div className="drg-goo" style={{ filter: "url(#drg-goo)" }}>
        <motion.span
          className="drg-trail"
          style={{
            width: Math.round(size * 0.76),
            height: Math.round(size * 0.76),
            x: trailX,
            y: trailY,
          }}
        />
        <motion.span
          className="drg-ball"
          style={{ width: size, height: size, x, y }}
          drag
          dragConstraints={{
            left: -reach.x,
            right: reach.x,
            top: -reach.y,
            bottom: reach.y,
          }}
          dragElastic={0.14}
          dragMomentum={false}
          whileHover={{ scaleX: 1 + SWELL * g, scaleY: 1 + SWELL * g }}
          whileTap={{ scaleX: 1 - 0.16 * g, scaleY: 1 + 0.08 * g }}
          transition={{ type: "spring", stiffness: 500, damping: 18, mass: 0.6 }}
          onPointerDown={grab}
          onDragStart={grab}
          onPointerUp={drop}
          onPointerCancel={drop}
          onDragEnd={drop}
        />
      </div>
    </div>
  );
}

export default Ball;
