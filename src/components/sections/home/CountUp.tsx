"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1300;

// Cuenta de 0 al valor cuando el número entra en pantalla
export default function CountUp({ value, prefix = "" }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // con movimiento reducido muestra el valor final directamente
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DURATION_MS;
    let frame = 0;
    const animate = (startedAt: number) => (now: number) => {
      const progress = duration ? Math.min((now - startedAt) / duration, 1) : 1;
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(animate(startedAt));
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      frame = requestAnimationFrame(animate(performance.now()));
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <b ref={ref} className="font-display text-[21px] leading-none font-extrabold tracking-[-0.02em] md:text-[30px]">
      {prefix}
      {count}
    </b>
  );
}
