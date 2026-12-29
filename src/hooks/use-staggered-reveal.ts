import { useEffect, useRef, useState } from "react";

// Reveals `count` items one by one, `delay` ms apart, once the ref'd element scrolls into view.
export function useStaggeredReveal(count: number, delay: number, threshold: number) {
  const ref = useRef<HTMLDivElement>(null);
  // The prerendered HTML has no scroll to trigger the reveal, so everything starts visible there.
  const [visibleCount, setVisibleCount] = useState(import.meta.env.SSR ? count : 0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          for (let i = 0; i < count; i++) {
            setTimeout(() => setVisibleCount(i + 1), i * delay);
          }
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [count, delay, threshold]);

  return { ref, visibleCount };
}
