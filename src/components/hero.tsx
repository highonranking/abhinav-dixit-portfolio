"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="hero"
      data-component="hero / client"
      data-xray="Hero"
    >
      <div className="hero-grid">
        <div>
          <motion.p
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="eyebrow"
          >
            <span className="status-dot" />
            Senior Frontend Engineer · Based in Gurugram, India
          </motion.p>
          <motion.h1
            custom={0.12}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="hero-title"
            data-kinetic
          >
            <span>Engineering</span>
            <span className="accent-line">velocity.</span>
            <span className="title-meta">
              Designing impact
              <small>Performance / systems / interfaces</small>
            </span>
          </motion.h1>
        </div>

        <motion.aside
          custom={0.28}
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="hero-aside"
          data-component="hero-aside / static"
          data-xray="Hero aside"
        >
          <p className="hero-manifesto">
            I turn complex product systems into{" "}
            <strong>fast, resilient interfaces</strong> people actually want to use.
            Currently building the next generation of travel at Yatra.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#impact">
              Inspect the work
              <ArrowDown size={15} strokeWidth={1.5} />
            </a>
            <a
              className="text-action"
              href="/Abhinav_Dixit_Frontend_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Résumé <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>
        </motion.aside>
      </div>

      <div className="telemetry-rail" aria-label="Selected engineering metrics">
        <span>
          Lighthouse <b>44 → 92</b>
        </span>
        <span>
          LCP <b>1.6s</b>
        </span>
        <span>
          SEO / A11Y <b>100</b>
        </span>
        <span className="signal-line" />
        <span>
          Scroll to explore <ArrowDown size={11} />
        </span>
      </div>
    </section>
  );
}
