import { useEffect, useRef, useState } from "react";

interface PerfMetrics {
  fps: number;
  scrollLatency: number;
}

export const PerformanceOverlay = () => {
  const [metrics, setMetrics] = useState<PerfMetrics>({ fps: 0, scrollLatency: 0 });
  const frameTimes = useRef<number[]>([]);
  const lastScroll = useRef(0);
  const scrollLatencies = useRef<number[]>([]);
  const rafId = useRef(0);

  useEffect(() => {
    let active = true;

    const onScroll = () => {
      lastScroll.current = performance.now();
    };

    const loop = (time: number) => {
      if (!active) return;
      frameTimes.current.push(time);
      if (frameTimes.current.length > 60) frameTimes.current.shift();

      // Scroll latency: time since last scroll event to this frame
      if (lastScroll.current > 0) {
        scrollLatencies.current.push(time - lastScroll.current);
        if (scrollLatencies.current.length > 30) scrollLatencies.current.shift();
        lastScroll.current = 0;
      }

      if (frameTimes.current.length >= 2) {
        const intervals: number[] = [];
        for (let i = 1; i < frameTimes.current.length; i++) {
          intervals.push(frameTimes.current[i] - frameTimes.current[i - 1]);
        }
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const fps = Math.round(1000 / avgInterval);
        const avgScrollLatency =
          scrollLatencies.current.length > 0
            ? Math.round(
                scrollLatencies.current.reduce((a, b) => a + b, 0) /
                  scrollLatencies.current.length
              )
            : 0;
        setMetrics({ fps, scrollLatency: avgScrollLatency });
      }

      rafId.current = requestAnimationFrame(loop);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId.current = requestAnimationFrame(loop);

    return () => {
      active = false;
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="fixed bottom-3 right-3 z-[9999] rounded-md border border-border bg-background/90 px-3 py-1.5 text-[10px] font-mono text-foreground shadow-lg backdrop-blur">
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{
            background:
              metrics.fps >= 55
                ? "hsl(142, 76%, 36%)"
                : metrics.fps >= 30
                  ? "hsl(38, 92%, 50%)"
                  : "hsl(0, 84%, 60%)",
          }}
        />
        <span className="tabular-nums">{metrics.fps} FPS</span>
        <span className="text-muted-foreground">|</span>
        <span className="tabular-nums">{metrics.scrollLatency}ms</span>
      </div>
    </div>
  );
};
