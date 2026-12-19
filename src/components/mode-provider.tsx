"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type ViewMode = "editorial" | "xray";

type ModeContextValue = {
  mode: ViewMode;
  isXray: boolean;
  toggleMode: () => void;
};

const ModeContext = createContext<ModeContextValue | null>(null);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>("editorial");

  const toggleMode = useCallback(() => {
    setMode((current) => (current === "editorial" ? "xray" : "editorial"));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, [contenteditable='true']")) return;
      if (event.key.toLowerCase() === "x" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        toggleMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleMode]);

  return (
    <ModeContext.Provider
      value={{ mode, isXray: mode === "xray", toggleMode }}
    >
      <div data-mode={mode} className="mode-root">
        {children}
      </div>
    </ModeContext.Provider>
  );
}

export function useViewMode() {
  const context = useContext(ModeContext);
  if (!context) throw new Error("useViewMode must be used within ModeProvider");
  return context;
}
