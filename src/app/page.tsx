import { AmbientField } from "@/components/ambient-field";
import { CommandDock } from "@/components/command-dock";
import { Hero } from "@/components/hero";
import { SpatialShell } from "@/components/spatial-shell";
import { WorkChapters } from "@/components/work-chapters";
import { ModeProvider } from "@/components/mode-provider";
import { XrayOverlay } from "@/components/xray-overlay";

export default function Home() {
  return (
    <ModeProvider>
      <AmbientField />
      <SpatialShell>
        <Hero />
        <WorkChapters />
      </SpatialShell>
      <CommandDock />
      <XrayOverlay />
    </ModeProvider>
  );
}
