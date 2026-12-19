"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { useViewMode } from "@/components/mode-provider";

type Region = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  aspectRatio: number;
  visible: boolean;
};

type RuntimeMetrics = {
  fps: number | null;
  fcp: number | null;
  domReady: number | null;
  load: number | null;
  response: number | null;
  transfer: number | null;
  viewport: string;
  breakpoint: string;
};

const initialMetrics: RuntimeMetrics = {
  fps: null,
  fcp: null,
  domReady: null,
  load: null,
  response: null,
  transfer: null,
  viewport: "—",
  breakpoint: "—",
};

function getBreakpoint(width: number) {
  if (width >= 1536) return "2xl · 1536+";
  if (width >= 1280) return "xl · 1280+";
  if (width >= 1024) return "lg · 1024+";
  if (width >= 768) return "md · 768+";
  if (width >= 640) return "sm · 640+";
  return "base · <640";
}

function subscribeToReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

function milliseconds(value: number) {
  return Number.isFinite(value) && value >= 0 ? Math.round(value) : null;
}

function readPerformanceMetrics(): Omit<RuntimeMetrics, "fps"> {
  const [navigation] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  const paints = performance.getEntriesByType("paint");
  const firstContentfulPaint = paints.find(
    (entry) => entry.name === "first-contentful-paint",
  );

  return {
    fcp: firstContentfulPaint ? milliseconds(firstContentfulPaint.startTime) : null,
    domReady: navigation
      ? milliseconds(navigation.domContentLoadedEventEnd - navigation.startTime)
      : null,
    load: navigation
      ? milliseconds(navigation.loadEventEnd - navigation.startTime)
      : null,
    response: navigation ? milliseconds(navigation.responseEnd) : null,
    transfer: navigation ? Math.round(navigation.transferSize / 1024) : null,
    viewport: `${window.innerWidth} × ${window.innerHeight}`,
    breakpoint: getBreakpoint(window.innerWidth),
  };
}

function formatMetric(value: number | null, suffix = "ms") {
  return value === null ? "—" : `${value}${suffix}`;
}

export function XrayOverlay() {
  const { isXray } = useViewMode();
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const [regions, setRegions] = useState<Region[]>([]);
  const [metrics, setMetrics] = useState<RuntimeMetrics>(initialMetrics);
  const hasSample = regions.length > 0 && metrics.viewport !== "—";

  useEffect(() => {
    if (!isXray) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-xray]"),
    );
    let resizeObserver: ResizeObserver | null = null;
    let measurementFrame = 0;
    let fpsFrame = 0;
    let lastFpsSample = performance.now();
    let frameCount = 0;

    const measureRegions = () => {
      measurementFrame = 0;
      setRegions(
        elements.map((element, index) => {
          const rect = element.getBoundingClientRect();
          return {
            id: `${element.id || element.dataset.xray || "region"}-${index}`,
            label: element.dataset.xray || element.tagName.toLowerCase(),
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
            aspectRatio: rect.height ? rect.width / rect.height : 0,
            visible:
              rect.bottom > 0 &&
              rect.right > 0 &&
              rect.top < window.innerHeight &&
              rect.left < window.innerWidth,
          };
        }),
      );
      setMetrics((current) => ({
        ...current,
        ...readPerformanceMetrics(),
        fps: reducedMotion ? null : current.fps,
      }));
    };

    const scheduleMeasurement = () => {
      if (measurementFrame) return;
      measurementFrame = requestAnimationFrame(measureRegions);
    };

    resizeObserver = new ResizeObserver(scheduleMeasurement);
    elements.forEach((element) => resizeObserver?.observe(element));
    window.addEventListener("scroll", scheduleMeasurement, { passive: true });
    window.addEventListener("resize", scheduleMeasurement, { passive: true });
    scheduleMeasurement();

    const sampleFrame = (now: number) => {
      frameCount += 1;
      const elapsed = now - lastFpsSample;

      if (elapsed >= 500) {
        const performanceMetrics = readPerformanceMetrics();
        setMetrics((current) => ({
          ...current,
          ...performanceMetrics,
          fps: Math.round((frameCount * 1000) / elapsed),
        }));
        frameCount = 0;
        lastFpsSample = now;
      }

      fpsFrame = requestAnimationFrame(sampleFrame);
    };

    if (!reducedMotion) fpsFrame = requestAnimationFrame(sampleFrame);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleMeasurement);
      window.removeEventListener("resize", scheduleMeasurement);
      cancelAnimationFrame(measurementFrame);
      cancelAnimationFrame(fpsFrame);
    };
  }, [isXray, reducedMotion]);

  return (
    <div
      className="xray-overlay"
      data-active={isXray && hasSample}
      aria-hidden={!isXray || !hasSample}
    >
      <div className="xray-regions">
        {regions.map((region) => (
          <div
            key={region.id}
            className="xray-region"
            data-visible={region.visible}
            style={
              {
                width: region.width,
                height: region.height,
                transform: `translate3d(${region.x}px, ${region.y}px, 0)`,
              } as CSSProperties
            }
          >
            <i className="region-register register-tl" />
            <i className="region-register register-tr" />
            <i className="region-register register-bl" />
            <i className="region-register register-br" />
            <div className="xray-region-label">
              <span>{region.label}</span>
              <b>
                {Math.round(region.width)}×{Math.round(region.height)} ·{" "}
                {region.aspectRatio.toFixed(2)}:1
              </b>
            </div>
          </div>
        ))}
      </div>

      <aside className="xray-telemetry" aria-label="Live rendering telemetry">
        <header>
          <span>DOM / Performance</span>
          <span className="xray-live-dot" />
        </header>
        <div className="xray-primary-metric">
          <span>Frame rate</span>
          <strong>
            {reducedMotion
              ? "Reduced"
              : metrics.fps === null || metrics.fps > 0
                ? `${metrics.fps ?? "—"} FPS`
                : "Paused"}
          </strong>
        </div>
        <div>
          <span>Viewport</span>
          <b>{metrics.viewport}</b>
        </div>
        <div>
          <span>Breakpoint</span>
          <b>{metrics.breakpoint}</b>
        </div>
        <div>
          <span>FCP</span>
          <b>{formatMetric(metrics.fcp)}</b>
        </div>
        <div>
          <span>DOM ready</span>
          <b>{formatMetric(metrics.domReady)}</b>
        </div>
        <div>
          <span>Load</span>
          <b>{formatMetric(metrics.load)}</b>
        </div>
        <div>
          <span>Response</span>
          <b>{formatMetric(metrics.response)}</b>
        </div>
        <div>
          <span>Transfer</span>
          <b>{formatMetric(metrics.transfer, "kb")}</b>
        </div>
        <footer>{regions.length} observed regions · ResizeObserver active</footer>
      </aside>
    </div>
  );
}
