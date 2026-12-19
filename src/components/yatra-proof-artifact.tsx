"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight, GripVertical } from "lucide-react";
import { ArchitectureReceipt } from "@/components/architecture-receipt";
import { SpecularCard } from "@/components/specular-card";

const architecture = [
  {
    id: "shell",
    label: "Shell",
    role: "Composition host",
    responsibility: "Owns navigation, shared tokens, and runtime contracts.",
    boundary: "No booking domain logic.",
  },
  {
    id: "microfrontends",
    label: "Microfrontends",
    role: "Independent product surfaces",
    responsibility: "Flights, Hotels, and Holidays deploy without lockstep releases.",
    boundary: "Communicate through versioned contracts.",
  },
  {
    id: "rtk-query",
    label: "RTK Query",
    role: "Data orchestration",
    responsibility: "Deduplicates requests and coordinates supplier caches.",
    boundary: "UI consumes normalized state, not transport details.",
  },
  {
    id: "edge-ssr",
    label: "Edge SSR",
    role: "Delivery boundary",
    responsibility: "Renders route-critical checkout content near the traveller.",
    boundary: "Static shell remains independently cacheable.",
  },
] as const;

function clamp(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

const legacyTimeline = [
  { name: "HTML", start: 0, end: 260, lane: "Network", note: "Shell response" },
  { name: "JS bundle", start: 260, end: 2_340, lane: "Main thread", note: "Monolithic parse + execute" },
  { name: "Hydration", start: 2_340, end: 3_050, lane: "Main thread", note: "Full client bootstrap" },
  { name: "Supplier API", start: 1_720, end: 3_720, lane: "Off path", note: "Booking data waits behind UI" },
  { name: "Interactive / LCP", start: 3_720, end: 4_120, lane: "Main thread", note: "Checkout usable" },
] as const;

const edgeTimeline = [
  { name: "HTML", start: 0, end: 180, lane: "Edge SSR", note: "Streamed critical shell" },
  { name: "JS bundle", start: 180, end: 780, lane: "Off path", note: "Routed + cacheable chunks" },
  { name: "Hydration", start: 780, end: 1_080, lane: "Main thread", note: "Isolated checkout islands" },
  { name: "Supplier API", start: 320, end: 1_430, lane: "Off path", note: "Parallel cached request" },
  { name: "Interactive / LCP", start: 1_430, end: 1_600, lane: "Main thread", note: "Checkout usable" },
] as const;

const timelineMax = 4_200;

type TimelinePhase = (typeof legacyTimeline)[number] | (typeof edgeTimeline)[number];

export function YatraProofArtifact() {
  const [split, setSplit] = useState(52);
  const [activeNode, setActiveNode] = useState(0);
  const [timelinePercent, setTimelinePercent] = useState(68);
  const sliderRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const pointerIdRef = useRef<number | null>(null);
  const timelinePointerRef = useRef<number | null>(null);
  const active = architecture[activeNode];
  const timelineTime = Math.round((timelinePercent / 100) * timelineMax);
  const allPhases: TimelinePhase[] = [...legacyTimeline, ...edgeTimeline];
  const activePhases = allPhases.filter(
    (phase) => timelineTime >= phase.start && timelineTime <= phase.end,
  );
  const activeTimelinePhase =
    activePhases.sort((a, b) => {
      const aPriority = a.name === "Interactive / LCP" ? 2 : 1;
      const bPriority = b.name === "Interactive / LCP" ? 2 : 1;
      return bPriority - aPriority;
    })[0] ?? null;

  const updateFromPointer = (clientX: number) => {
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setSplit(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    updateFromPointer(event.clientX);
  };

  const releasePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    pointerIdRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next =
      event.key === "ArrowLeft"
        ? split - (event.shiftKey ? 10 : 1)
        : event.key === "ArrowRight"
          ? split + (event.shiftKey ? 10 : 1)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? 100
              : null;

    if (next === null) return;
    event.preventDefault();
    setSplit(clamp(next));
  };

  const updateTimeline = (clientX: number) => {
    const rect = timelineRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setTimelinePercent(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const handleTimelineDown = (event: PointerEvent<HTMLDivElement>) => {
    timelinePointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateTimeline(event.clientX);
  };

  const handleTimelineMove = (event: PointerEvent<HTMLDivElement>) => {
    if (timelinePointerRef.current !== event.pointerId) return;
    updateTimeline(event.clientX);
  };

  const releaseTimeline = (event: PointerEvent<HTMLDivElement>) => {
    if (timelinePointerRef.current !== event.pointerId) return;
    timelinePointerRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleTimelineKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const increment = event.shiftKey ? 10 : 1;
    const next =
      event.key === "ArrowLeft"
        ? timelinePercent - increment
        : event.key === "ArrowRight"
          ? timelinePercent + increment
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? 100
              : null;
    if (next === null) return;
    event.preventDefault();
    setTimelinePercent(clamp(next));
  };

  return (
    <SpecularCard
      className="proof-card yatra-artifact"
      data-component="yatra-proof-artifact / client"
      data-xray="Yatra migration artifact"
    >
      <div className="proof-id">
        <span>01 / Featured artifact</span>
        <span>Yatra · B2C flights</span>
      </div>

      <div className="artifact-heading">
        <div>
          <p className="artifact-kicker">Checkout migration</p>
          <h3>AngularJS 1.x → Next.js 15</h3>
          <p className="artifact-summary">
            I rebuilt Yatra&apos;s high-traffic flight checkout into smaller,
            independently deployable surfaces—without interrupting bookings.
          </p>
        </div>
        <p className="artifact-delta">+48 Lighthouse points</p>
      </div>

      <div className="comparison-instruction">
        <span>Interactive comparison</span>
        <p>Drag the green handle to reveal the legacy and migrated checkout.</p>
      </div>
      <div
        ref={sliderRef}
        className="comparison-slider"
        style={{ "--split": `${split}%` } as React.CSSProperties}
        role="slider"
        tabIndex={0}
        aria-label="Compare legacy and migrated checkout"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={split}
        aria-valuetext={`${split}% legacy view, ${100 - split}% migrated view`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={releasePointer}
        onPointerCancel={releasePointer}
        onKeyDown={handleKeyDown}
      >
        <div className="comparison-layer comparison-legacy" aria-hidden="true">
          <div className="comparison-grid-head">
            <span>Before / Legacy</span>
            <strong>One bundled AngularJS application</strong>
          </div>
          <div className="checkout-wireframe legacy-wireframe">
            <div className="wire-caption">Flight checkout · single bundle</div>
            <div className="wire-fields">
              <span>Flight selection</span>
              <span>Traveller details</span>
              <span>Payment</span>
            </div>
            <div className="wire-system-note">Shared client code · supplier calls coupled to UI</div>
            <div className="wire-button muted">Confirm booking</div>
          </div>
          <div className="comparison-metrics">
            <span>Performance <b>44</b></span>
            <span>SEO <b>72</b></span>
          </div>
        </div>

        <div className="comparison-layer comparison-modern" aria-hidden="true">
          <div className="comparison-grid-head">
            <span>After / Next.js 15</span>
            <strong>Independent, edge-rendered booking surfaces</strong>
          </div>
          <div className="checkout-wireframe modern-wireframe">
            <div className="wire-caption">Flight checkout · streamed route shell</div>
            <div className="wire-fields">
              <span>Booking shell</span>
              <span>Traveller MFE</span>
              <span>Payment boundary</span>
            </div>
            <div className="wire-system-note">Cached data · isolated failure boundaries · faster paint</div>
            <div className="wire-button">Confirm booking</div>
          </div>
          <div className="comparison-metrics">
            <span>Performance <b>92</b></span>
            <span>SEO / A11Y <b>100 / 100</b></span>
          </div>
        </div>

        <div className="comparison-divider" aria-hidden="true">
          <span className="comparison-grab">
            <GripVertical size={14} />
          </span>
        </div>
      </div>

      <section className="boot-waterfall" aria-labelledby="boot-waterfall-title">
        <header className="waterfall-header">
          <div>
            <p id="boot-waterfall-title">Boot sequence / critical path</p>
            <span>Scrub to inspect where the main thread was actually occupied.</span>
          </div>
          <output>
            <span>{timelineTime.toLocaleString()}ms</span>
            <small>
              {activeTimelinePhase
                ? `${activeTimelinePhase.name} · ${activeTimelinePhase.lane}`
                : "Between phases"}
            </small>
          </output>
        </header>

        <div
          ref={timelineRef}
          className="waterfall-track"
          style={{ "--timeline": `${timelinePercent}%` } as React.CSSProperties}
          role="slider"
          tabIndex={0}
          aria-label="Scrub checkout boot sequence"
          aria-valuemin={0}
          aria-valuemax={timelineMax}
          aria-valuenow={timelineTime}
          aria-valuetext={
            activeTimelinePhase
              ? `${timelineTime} milliseconds, ${activeTimelinePhase.name}, ${activeTimelinePhase.lane}`
              : `${timelineTime} milliseconds, between phases`
          }
          onPointerDown={handleTimelineDown}
          onPointerMove={handleTimelineMove}
          onPointerUp={releaseTimeline}
          onPointerCancel={releaseTimeline}
          onKeyDown={handleTimelineKey}
        >
          <div className="waterfall-scale" aria-hidden="true">
            <span>0ms</span>
            <span>1.0s</span>
            <span>2.0s</span>
            <span>3.0s</span>
            <span>4.2s</span>
          </div>
          <div className="waterfall-row waterfall-legacy">
            <span className="waterfall-row-label">AngularJS 1.x</span>
            <div className="waterfall-lanes">
              {legacyTimeline.map((phase) => {
                const active =
                  activePhases.some(
                    (candidate) =>
                      candidate === phase && timelineTime >= phase.start && timelineTime <= phase.end,
                  ) && activeTimelinePhase === phase;
                return (
                  <span
                    key={phase.name}
                    className={`waterfall-segment lane-${phase.lane
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                    data-active={active}
                    style={{
                      left: `${(phase.start / timelineMax) * 100}%`,
                      width: `${((phase.end - phase.start) / timelineMax) * 100}%`,
                    }}
                    title={`${phase.name}: ${phase.start}–${phase.end}ms · ${phase.lane}`}
                  >
                    {phase.name}
                  </span>
                );
              })}
            </div>
            <b>4,120ms</b>
          </div>
          <div className="waterfall-row waterfall-modern">
            <span className="waterfall-row-label">Next.js 15</span>
            <div className="waterfall-lanes">
              {edgeTimeline.map((phase) => {
                const active =
                  activePhases.some(
                    (candidate) =>
                      candidate === phase && timelineTime >= phase.start && timelineTime <= phase.end,
                  ) && activeTimelinePhase === phase;
                return (
                  <span
                    key={phase.name}
                    className={`waterfall-segment lane-${phase.lane
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                    data-active={active}
                    style={{
                      left: `${(phase.start / timelineMax) * 100}%`,
                      width: `${((phase.end - phase.start) / timelineMax) * 100}%`,
                    }}
                    title={`${phase.name}: ${phase.start}–${phase.end}ms · ${phase.lane}`}
                  >
                    {phase.name}
                  </span>
                );
              })}
            </div>
            <b>1,600ms</b>
          </div>
          <div className="waterfall-needle" aria-hidden="true">
            <span />
          </div>
        </div>

        <div className="waterfall-inspector" aria-live="polite">
          <span>Phase bottleneck</span>
          <strong>{activeTimelinePhase?.name ?? "Idle gap"}</strong>
          <p>{activeTimelinePhase?.note ?? "No critical work at this timestamp."}</p>
          <i>{activeTimelinePhase?.lane ?? "Between work"}</i>
        </div>
      </section>

      <div className="architecture-toggle">
        <div className="architecture-intro">
          <p>How the migration is divided</p>
          <span>Choose a layer to see exactly what it owns and where its boundary ends.</span>
        </div>
        <div className="architecture-tabs" role="tablist" aria-label="Yatra architecture flow">
          {architecture.map((node, index) => (
            <button
              key={node.id}
              id={`architecture-tab-${node.id}`}
              type="button"
              role="tab"
              aria-selected={activeNode === index}
              aria-controls="architecture-role"
              tabIndex={activeNode === index ? 0 : -1}
              onClick={() => setActiveNode(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {node.label}
              {index < architecture.length - 1 && (
                <ArrowRight className="flow-arrow" size={12} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>

        <div
          id="architecture-role"
          className="architecture-role"
          role="tabpanel"
          aria-labelledby={`architecture-tab-${active.id}`}
        >
          <div className="architecture-role-title">
            <span>Selected boundary</span>
            <strong>{active.role}</strong>
          </div>
          <p>{active.responsibility}</p>
          <small>{active.boundary}</small>
        </div>
      </div>
      <ArchitectureReceipt
        project="Yatra"
        receipt={{
          constraint:
            "A high-volume checkout could not stop shipping while AngularJS remained the revenue boundary.",
          decision:
            "A Next.js shell owns route composition; versioned microfrontends keep booking surfaces independently deployable.",
          tradeoff:
            "Runtime federation and contract governance add coordination cost in exchange for zero lockstep releases.",
          failure:
            "A failed remote is isolated behind its own loading and fallback boundary rather than collapsing checkout.",
        }}
      />
    </SpecularCard>
  );
}
