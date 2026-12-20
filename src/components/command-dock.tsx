"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Braces,
  Command,
  ExternalLink,
  FileText,
  Layers3,
  Link,
  Mail,
  Package,
  Search,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useViewMode } from "@/components/mode-provider";

type CommandItem = {
  label: string;
  hint: string;
  shortcut?: string;
  icon: typeof Layers3;
  action: () => void;
};

export function CommandDock() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sound, setSound] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toggleMode } = useViewMode();

  const navigate = useCallback((hash: string) => {
    window.location.hash = hash;
  }, []);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        label: "View engineering impact",
        hint: "Impact / proof",
        icon: Layers3,
        action: () => navigate("#impact"),
      },
      {
        label: "Inspect system architecture",
        hint: "Yatra migration",
        icon: Braces,
        action: () => navigate("#systems"),
      },
      {
        label: "Explore open-source projects",
        hint: "Curly / npm",
        icon: Package,
        action: () => navigate("#open-source"),
      },
      {
        label: "Toggle X-ray architecture view",
        hint: "X",
        icon: Braces,
        action: toggleMode,
      },
      {
        label: "Download résumé",
        hint: "PDF",
        icon: FileText,
        action: () => window.open("/Abhinav_Dixit_Frontend_Resume.pdf", "_blank"),
      },
      {
        label: "Open LinkedIn",
        hint: "External",
        icon: Link,
        action: () => window.open("https://www.linkedin.com/in/highonranking/", "_blank"),
      },
      {
        label: "Open GitHub",
        hint: "External",
        icon: ExternalLink,
        action: () => window.open("https://github.com/highonranking", "_blank"),
      },
      {
        label: "Launch Terminal Portfolio",
        hint: "cmd.abhinavdixit.com",
        shortcut: "T",
        icon: Terminal,
        action: () =>
          window.open(
            "https://cmd.abhinavdixit.com",
            "_blank",
            "noopener,noreferrer",
          ),
      },
      {
        label: "Send an email",
        hint: "abhinavdixit2306@gmail.com",
        icon: Mail,
        action: () => (window.location.href = "mailto:abhinavdixit2306@gmail.com"),
      },
    ],
    [navigate, toggleMode],
  );

  const filteredItems = items.filter((item) =>
    `${item.label} ${item.hint}`.toLowerCase().includes(query.toLowerCase()),
  );

  const activate = (item: CommandItem) => {
    item.action();
    setOpen(false);
    setQuery("");
  };

  const playToggle = () => {
    const nextState = !sound;
    if (nextState) {
      const AudioContextClass =
        window.AudioContext ||
        (window as typeof window & { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audio = new AudioContextClass();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = 520;
      gain.gain.setValueAtTime(0.018, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.08);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.08);
    }
    setSound(nextState);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isCommand = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const isSlash =
        event.key === "/" &&
        !(event.target as HTMLElement | null)?.matches("input, textarea, [contenteditable='true']");
      if (isCommand || isSlash) {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleTerminalShortcut = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== "t" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        query
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (!target?.matches("input, textarea, [contenteditable='true']")) return;

      event.preventDefault();
      const terminal = items.find(
        (item) => item.label === "Launch Terminal Portfolio",
      );
      if (terminal) activate(terminal);
    };

    window.addEventListener("keydown", handleTerminalShortcut);
    return () => window.removeEventListener("keydown", handleTerminalShortcut);
  }, [items, open, query]);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  return (
    <>
      <nav
        className="command-dock"
        aria-label="Portfolio shortcuts"
        data-xray="Command dock"
      >
        <button
          type="button"
          className="dock-button signal"
          onClick={() => setOpen(true)}
          aria-label="Open command menu"
        >
          <Command size={14} />
          <span>Command</span>
        </button>
        <div className="dock-separator" />
        <a className="dock-button" href="/Abhinav_Dixit_Frontend_Resume.pdf" target="_blank">
          <FileText size={14} />
          <span>Résumé</span>
        </a>
        <a className="dock-button" href="mailto:abhinavdixit2306@gmail.com">
          <Mail size={14} />
          <span>Email</span>
        </a>
        <a
          className="dock-button dock-secondary"
          href="https://www.linkedin.com/in/highonranking/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Link size={14} />
          <span>LinkedIn</span>
        </a>
        <a
          className="dock-button dock-secondary"
          href="https://github.com/highonranking"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <ExternalLink size={14} />
          <span>GitHub</span>
        </a>
        <div className="dock-separator dock-secondary" />
        <a
          className="dock-button dock-secondary"
          href="https://cmd.abhinavdixit.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open interactive terminal portfolio"
        >
          <Terminal size={14} strokeWidth={1.5} />
        </a>
        <button
          type="button"
          className="dock-button dock-secondary"
          onClick={playToggle}
          aria-label={sound ? "Mute interface sounds" : "Enable interface sounds"}
        >
          {sound ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="command-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <motion.div
              className="command-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="command-input-wrap">
                <Search size={17} color="var(--signal)" />
                <input
                  ref={inputRef}
                  className="command-input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Where do you want to go?"
                  aria-label="Search commands"
                />
                <button className="dock-button" type="button" onClick={() => setOpen(false)}>
                  <X size={15} />
                </button>
              </div>
              <div className="command-list">
                {filteredItems.map((item) => (
                  <button
                    className="command-item"
                    key={item.label}
                    type="button"
                    onClick={() => activate(item)}
                  >
                    <span>
                      <item.icon size={15} strokeWidth={1.5} />
                      {item.label}
                    </span>
                    <kbd>
                      {item.hint}
                      {item.shortcut ? ` · ${item.shortcut}` : ""}
                    </kbd>
                  </button>
                ))}
                {filteredItems.length === 0 && (
                  <p style={{ padding: 16, color: "var(--muted)", fontSize: 13 }}>
                    No matching command.
                  </p>
                )}
              </div>
              <div className="command-footer">
                <span>Quick access surface / v1.0</span>
                <span>Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
