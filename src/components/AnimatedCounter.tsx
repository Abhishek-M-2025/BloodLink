import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  className?: string;
}

/**
 * Smooth animated counter for localStorage-backed statistics.
 * When `value` is 0, it renders 0 immediately with zero fabrication.
 */
export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || prefersReducedMotion || value <= 0) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString('en-IN')}
    </span>
  );
}
