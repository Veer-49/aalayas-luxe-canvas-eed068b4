import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let mounted = true;
    (async () => {
      const { default: Lenis } = await import("lenis");
      if (!mounted) return;
      const instance = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        lerp: 0.08,
      });
      lenis = instance as unknown as typeof lenis;
      function loop(time: number) {
        instance.raf(time);
        raf = requestAnimationFrame(loop);
      }
      raf = requestAnimationFrame(loop);
    })();
    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return null;
}
