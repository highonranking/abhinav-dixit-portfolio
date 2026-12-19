"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { useViewMode } from "@/components/mode-provider";
import { KineticType } from "@/components/kinetic-type";

export function SpatialShell({ children }: { children: ReactNode }) {
  const { mode, toggleMode } = useViewMode();

  return (
    <main className="spatial-shell">
      <KineticType />
      <div className="site-frame" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <span key={index} className="site-corner" />
        ))}
      </div>

      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Abhinav Dixit, home">
          <span className="wordmark-mark">AD</span>
          <span>Abhinav Dixit / Frontend Systems</span>
        </a>
        <div className="mode-control">
          <span>{mode === "xray" ? "Architecture" : "Editorial"}</span>
          <button
            type="button"
            onClick={toggleMode}
            role="switch"
            aria-checked={mode === "xray"}
            aria-label="Toggle architecture X-ray view"
          >
            <motion.span
              className="mode-thumb"
              animate={{ scale: mode === "xray" ? 0.88 : 1 }}
            />
          </button>
          <span className="keycap">X</span>
        </div>
      </header>

      {children}
    </main>
  );
}
