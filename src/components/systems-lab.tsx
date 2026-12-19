"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Gauge, RotateCcw, Waves } from "lucide-react";

type Strategy = "ssr" | "islands" | "federation";
type Network = "edge" | "broadband" | "mobile";

const strategyProfile = {
  ssr: {
    label: "SSR",
    hydration: 0.82,
    overhead: 0,
    note: "Fast first response; hydrates the full route boundary.",
  },
  islands: {
    label: "Islands",
    hydration: 0.22,
    overhead: 85,
    note: "Lower hydration cost; adds boundary and ownership complexity.",
  },
  federation: {
    label: "Module Federation",
    hydration: 0.58,
    overhead: 260,
    note: "Independent deployment; pays a runtime composition cost.",
  },
} as const;

const networkProfile = {
  edge: { label: "Edge Wi-Fi", kbps: 18_000, latency: 35, factor: 0.68 },
  broadband: { label: "Broadband", kbps: 8_000, latency: 70, factor: 0.82 },
  mobile: { label: "4G mobile", kbps: 2_800, latency: 180, factor: 1 },
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function PhysicsSandbox() {
  const stageRef = useRef<HTMLDivElement>(null);
  const puckRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef<HTMLSpanElement>(null);
  const tensionRef = useRef<HTMLSpanElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const previousTime = useRef(0);
  const loopRef = useRef<(time: number) => void>(() => undefined);

  useEffect(() => {
    const render = (time: number) => {
      const delta = Math.min(0.032, (time - (previousTime.current || time)) / 1000);
      previousTime.current = time;
      const puck = puckRef.current;
      const velocityOutput = velocityRef.current;
      const tensionOutput = tensionRef.current;
      const stage = stageRef.current;
      if (!puck || !velocityOutput || !tensionOutput || !stage) return;

      if (!pointer.current) {
        const stiffness = 34;
        const damping = 9.2;
        velocity.current.x += (-stiffness * position.current.x - damping * velocity.current.x) * delta;
        velocity.current.y += (-stiffness * position.current.y - damping * velocity.current.y) * delta;
        position.current.x += velocity.current.x * delta;
        position.current.y += velocity.current.y * delta;
      } else {
        const x = target.current.x;
        const y = target.current.y;
        velocity.current.x = (x - position.current.x) / Math.max(delta, 0.001);
        velocity.current.y = (y - position.current.y) / Math.max(delta, 0.001);
        position.current.x = x;
        position.current.y = y;
      }

      puck.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0)`;
      const speed = Math.hypot(velocity.current.x, velocity.current.y);
      const tension = Math.hypot(position.current.x, position.current.y);
      velocityOutput.textContent = `${Math.round(speed)} px/s`;
      tensionOutput.textContent = `${Math.round(tension)} px`;

      frame.current =
        pointer.current || speed > 0.4 || tension > 0.4
          ? requestAnimationFrame(render)
          : 0;
    };

    loopRef.current = render;

    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, []);

  const updateTarget = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || pointer.current?.id !== event.pointerId) return;
    const rect = stage.getBoundingClientRect();
    target.current.x = clamp(event.clientX - pointer.current.x, -rect.width * 0.36, rect.width * 0.36);
    target.current.y = clamp(event.clientY - pointer.current.y, -rect.height * 0.3, rect.height * 0.3);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointer.current = {
      id: event.pointerId,
      x: event.clientX - position.current.x,
      y: event.clientY - position.current.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    updateTarget(event);
    previousTime.current = 0;
    if (!frame.current) frame.current = requestAnimationFrame(loopRef.current);
  };

  const reset = () => {
    position.current = { x: 0, y: 0 };
    velocity.current = { x: 0, y: 0 };
    pointer.current = null;
    if (puckRef.current) puckRef.current.style.transform = "translate3d(0, 0, 0)";
    if (velocityRef.current) velocityRef.current.textContent = "0 px/s";
    if (tensionRef.current) tensionRef.current.textContent = "0 px";
  };

  const handleRelease = (event: PointerEvent<HTMLDivElement>) => {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    previousTime.current = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) reset();
    else if (!frame.current) frame.current = requestAnimationFrame(loopRef.current);
  };

  return (
    <div className="physics-panel">
      <div className="physics-stage-meta">
        <div>
          <span>Spring constant</span>
          <b>34 N/m</b>
        </div>
        <div>
          <span>Damping ratio</span>
          <b>0.79 ζ</b>
        </div>
        <button type="button" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      </div>
      <div
        ref={stageRef}
        className="physics-stage"
        role="application"
        aria-label="Draggable spring physics puck"
        onPointerDown={handlePointerDown}
        onPointerMove={updateTarget}
        onPointerUp={handleRelease}
        onPointerCancel={handleRelease}
      >
        <span className="physics-axis physics-axis-x" aria-hidden="true" />
        <span className="physics-axis physics-axis-y" aria-hidden="true" />
        <span className="physics-origin" aria-hidden="true" />
        <div ref={puckRef} className="physics-puck">
          <Waves size={19} />
        </div>
        <p>Drag the puck, then release</p>
      </div>
      <div className="physics-readout">
        <div>
          <span>Velocity</span>
          <strong ref={velocityRef}>0 px/s</strong>
        </div>
        <div>
          <span>Tension / displacement</span>
          <strong ref={tensionRef}>0 px</strong>
        </div>
      </div>
    </div>
  );
}

export function SystemsLab() {
  const [tab, setTab] = useState<"render" | "physics">("render");
  const [bundle, setBundle] = useState(220);
  const [strategy, setStrategy] = useState<Strategy>("islands");
  const [network, setNetwork] = useState<Network>("mobile");

  const estimate = useMemo(() => {
    const strategyData = strategyProfile[strategy];
    const networkData = networkProfile[network];
    const transferMs = (bundle * 8 * 1000) / networkData.kbps;
    const parseMs = bundle * 1.45;
    const tti =
      networkData.latency +
      transferMs +
      parseMs +
      bundle * strategyData.hydration * 0.78 +
      strategyData.overhead;
    const lcp =
      networkData.latency +
      transferMs * networkData.factor +
      410 +
      (strategy === "ssr" ? 0 : 90);

    return {
      tti: Math.round(tti),
      lcp: Math.round(lcp),
      html: strategy === "ssr" ? 92 : strategy === "islands" ? 74 : 66,
    };
  }, [bundle, network, strategy]);

  return (
    <section
      className="systems-lab"
      data-xray="Live Web Systems Bench"
      data-component="systems-lab / client"
    >
      <header className="lab-header">
        <div>
          <p className="section-kicker">04 / Engineering lab</p>
          <h2 className="section-title" data-kinetic>
            Feel the trade-offs.
            <br />
            <em>Not the slogan.</em>
          </h2>
        </div>
        <p>
          Two instruments, one premise: architecture is legible when its costs
          are visible.
        </p>
      </header>

      <div className="lab-shell">
        <div className="lab-tabs" role="tablist" aria-label="Engineering lab instruments">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "render"}
            onClick={() => setTab("render")}
          >
            <Gauge size={14} /> Render & layout budget
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "physics"}
            onClick={() => setTab("physics")}
          >
            <Waves size={14} /> Micro-interaction physics
          </button>
        </div>

        {tab === "render" ? (
          <div className="render-simulator" role="tabpanel">
            <div className="simulator-controls">
              <label className="bundle-control">
                <span>
                  Client bundle
                  <output>{bundle} kb</output>
                </span>
                <input
                  type="range"
                  min="40"
                  max="500"
                  step="10"
                  value={bundle}
                  onChange={(event) => setBundle(Number(event.target.value))}
                />
                <span className="range-scale">
                  <i>40 kb</i>
                  <i>500 kb</i>
                </span>
              </label>

              <fieldset>
                <legend>Hydration strategy</legend>
                <div className="strategy-switch">
                  {(Object.keys(strategyProfile) as Strategy[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={strategy === key}
                      onClick={() => setStrategy(key)}
                    >
                      {strategyProfile[key].label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend>Network profile</legend>
                <div className="network-switch">
                  {(Object.keys(networkProfile) as Network[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={network === key}
                      onClick={() => setNetwork(key)}
                    >
                      {networkProfile[key].label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="simulator-output" aria-live="polite">
              <div className="budget-metric">
                <span>Estimated LCP</span>
                <strong>{estimate.lcp.toLocaleString()}<small>ms</small></strong>
                <div className="budget-bar">
                  <span style={{ width: `${clamp((estimate.lcp / 5000) * 100, 3, 100)}%` }} />
                </div>
              </div>
              <div className="budget-metric">
                <span>Estimated TTI</span>
                <strong>{estimate.tti.toLocaleString()}<small>ms</small></strong>
                <div className="budget-bar">
                  <span style={{ width: `${clamp((estimate.tti / 6500) * 100, 3, 100)}%` }} />
                </div>
              </div>
              <div className="budget-compromise">
                <span>Architecture compromise</span>
                <p>{strategyProfile[strategy].note}</p>
                <small>
                  HTML / content availability score: {estimate.html}/100.
                  Directional estimate, not a Lighthouse substitute.
                </small>
              </div>
            </div>
          </div>
        ) : (
          <PhysicsSandbox />
        )}
      </div>
    </section>
  );
}
