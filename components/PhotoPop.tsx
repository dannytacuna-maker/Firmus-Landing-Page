"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type PhotoPopProps = {
  children: ReactNode;
  className?: string;
  /** Extra class applied to the animated frame */
  frameClassName?: string;
  style?: CSSProperties;
  /** Stagger scroll reveal (ms) */
  delayMs?: number;
};

/**
 * Saprissa-style rise + scale pop on scroll. Reverses when leaving view.
 * Static when prefers-reduced-motion.
 */
export function PhotoPop({
  children,
  className = "",
  frameClassName = "",
  style,
  delayMs = 0,
}: PhotoPopProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyReduce = () => setReduceMotion(mq.matches);
    applyReduce();
    mq.addEventListener("change", applyReduce);

    if (mq.matches) {
      setInView(true);
      return () => mq.removeEventListener("change", applyReduce);
    }

    const node = ref.current;
    if (!node) return () => mq.removeEventListener("change", applyReduce);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.22, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", applyReduce);
    };
  }, []);

  const stateClass = reduceMotion || inView ? "is-in" : "is-out";

  const frameStyle: CSSProperties | undefined =
    delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined;

  return (
    <div ref={ref} className={className} style={style}>
      <div
        className={`photo-pop ${stateClass} ${frameClassName}`}
        style={frameStyle}
      >
        {children}
      </div>
    </div>
  );
}
