"use client";

import { useEffect } from "react";

export function KineticType() {
  useEffect(() => {
    const headlines = Array.from(
      document.querySelectorAll<HTMLElement>("[data-kinetic]"),
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const update = () => {
      frame = 0;
      if (reducedMotion.matches) return;

      for (const headline of headlines) {
        const rect = headline.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + Math.min(rect.height / 2, 120);
        const horizontal = Math.max(
          -1,
          Math.min(1, (pointerX - centerX) / (window.innerWidth * 0.42)),
        );
        const vertical = Math.max(
          -1,
          Math.min(1, (pointerY - centerY) / 420),
        );
        const proximity =
          Math.abs(pointerY - centerY) < Math.max(180, rect.height)
            ? 1
            : 0.32;

        headline.style.setProperty(
          "--kinetic-track",
          `${horizontal * proximity * 0.006}em`,
        );
        headline.style.setProperty(
          "--kinetic-rotate",
          `${vertical * proximity * -0.32}deg`,
        );
        headline.style.setProperty(
          "--kinetic-shift",
          `${horizontal * proximity * 1.8}px`,
        );
      }
    };

    const queueUpdate = () => {
      if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(update);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      queueUpdate();
    };

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      for (const headline of headlines) {
        headline.style.setProperty("--kinetic-track", "0em");
        headline.style.setProperty("--kinetic-rotate", "0deg");
        headline.style.setProperty("--kinetic-shift", "0px");
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", queueUpdate, { passive: true });
    reducedMotion.addEventListener("change", reset);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", queueUpdate);
      reducedMotion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return null;
}
