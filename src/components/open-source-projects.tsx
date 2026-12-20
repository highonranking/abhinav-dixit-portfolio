import {
  ArrowUpRight,
  Check,
  GitFork,
  Globe2,
  Package,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { SpecularCard } from "@/components/specular-card";

const projects = [
  {
    name: "Curly",
    version: "v0.1.0",
    role: "Creator and maintainer",
    type: "Open-source developer tool / deterministic CLI",
    description:
      "Turns real API traffic into typed, testable frontend contracts—without letting mocks silently drift from production.",
    links: [
      {
        label: "Live Website",
        href: "https://curly.abhinavdixit.com/",
        icon: Globe2,
      },
      {
        label: "npm Package",
        href: "https://www.npmjs.com/package/curly-api-scenarios",
        icon: Package,
      },
      {
        label: "GitHub",
        href: "https://github.com/highonranking/curly",
        icon: GitFork,
      },
    ],
    metrics: [
      ["v0.1.0", "Release"],
      ["3", "CLI commands"],
      ["23", "Core tests"],
      ["5", "Frontend tests"],
      ["0", "LLM calls"],
      ["MIT", "License"],
    ],
    highlights: [
      "TypeScript, Node.js, MSW, and JSON Schema",
      "Match query, header, and body variants",
      "Loading, error, offline, timeout, and retry scenarios",
      "Credential redaction before artifact output",
      "Deterministic generation and CI drift checks",
    ],
    problem:
      "A successful curl request represents one state. Production interfaces must handle missing fields, changing payloads, failures, and retries while handcrafted mocks age in a separate reality.",
    approach:
      "Curly parses curl, JSON fixtures, and redacted HAR captures into strict types, JSON Schema, MSW handlers, scenarios, agent context, and coverage artifacts using local deterministic processing.",
    outcome:
      "Frontend teams get portable contract fixtures they can test, version, and verify in CI. Core commands make zero LLM calls, require no API key, and have no network dependency.",
    commands: [
      "npx --package=curly-api-scenarios curly generate request.curl",
      "npx --package=curly-api-scenarios curly import network.har",
      "npx --package=curly-api-scenarios curly verify scenarios.json response.json",
    ],
  },
];

function CurlyPreview() {
  return (
    <div
      className="curly-preview"
      role="img"
      aria-label="Curly product preview showing API traffic becoming TypeScript contracts, scenarios, and a deterministic verification result"
    >
      <div className="curly-preview-chrome" aria-hidden="true">
        <span className="preview-window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>curly.abhinavdixit.com</span>
        <ShieldCheck size={13} />
      </div>
      <div className="curly-preview-stage" aria-hidden="true">
        <div className="curly-preview-nav">
          <strong>CURLY</strong>
          <span>0 LLM · DETERMINISTIC · MIT</span>
        </div>
        <div className="curly-preview-hero">
          <div>
            <p className="preview-eyebrow">Observed traffic → portable contracts</p>
            <h3>
              Stop guessing
              <br />
              <em>mock shapes.</em>
            </h3>
            <p>
              Typed scenarios, MSW handlers, and CI checks generated from the API
              behavior your application already sees.
            </p>
            <div className="preview-command">
              <span>$</span>
              <code>npx --package=curly-api-scenarios curly</code>
            </div>
          </div>
          <div className="curly-contract-stack">
            <div className="preview-contract-header">
              <span>Input / request.curl</span>
              <span className="preview-status">
                <i />
                redacted
              </span>
            </div>
            <div className="preview-file">
              <span>01</span>
              <code>types.ts</code>
              <Check size={12} />
            </div>
            <div className="preview-file">
              <span>02</span>
              <code>handlers.ts</code>
              <Check size={12} />
            </div>
            <div className="preview-file">
              <span>03</span>
              <code>scenarios.json</code>
              <Check size={12} />
            </div>
            <div className="preview-result">
              <span>verify / CI</span>
              <strong>Contract stable</strong>
              <small>clean · exit 0</small>
            </div>
          </div>
        </div>
        <div className="curly-preview-rail">
          <span>generate</span>
          <span>import</span>
          <span>verify</span>
          <i />
          <span>local by design</span>
        </div>
      </div>
    </div>
  );
}

export function OpenSourceProjects() {
  return (
    <section
      id="open-source"
      className="open-source-section"
      data-component="open-source-section / server"
      data-xray="Open source"
    >
      <p className="section-kicker">03 / Open source</p>
      <div className="open-source-heading">
        <h2 className="section-title" data-kinetic>
          Built for other
          <br />
          <em>builders.</em>
        </h2>
        <p>
          Developer tools designed from recurring product problems, with
          working software, public source, and a deliberately small surface.
        </p>
      </div>

      <div className="open-source-grid">
        {projects.map((project, index) => (
          <SpecularCard
            className={`project-card${index === 0 ? " project-featured" : ""}`}
            key={project.name}
            data-xray={`${project.name} project`}
          >
            <header className="project-header">
              <div>
                <p className="project-kicker">
                  {project.role} <span>·</span> {project.type}
                </p>
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <span>{project.version}</span>
                </div>
                <p className="project-description">{project.description}</p>
              </div>
              <div className="project-actions">
                {project.links.map((link) => (
                  <a
                    className={link.label === "Live Website" ? "primary-action" : "project-action"}
                    href={link.href}
                    key={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <link.icon size={14} />
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </header>

            <CurlyPreview />

            <div className="project-metrics" aria-label={`${project.name} project metrics`}>
              {project.metrics.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="project-story-grid">
              <div className="project-story">
                <div>
                  <span>Problem</span>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <span>Approach</span>
                  <p>{project.approach}</p>
                </div>
                <div>
                  <span>Outcome</span>
                  <p>{project.outcome}</p>
                </div>
              </div>

              <aside className="project-technical">
                <p>Technical receipt</p>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Check size={12} />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="privacy-note">
                  <ShieldCheck size={16} />
                  <span>
                    Deterministic and privacy-safe by design. Fixtures are redacted
                    before output.
                  </span>
                </div>
              </aside>
            </div>

            <div className="project-cli">
              <div className="project-cli-heading">
                <Terminal size={15} />
                <span>Core workflow</span>
                <small>Runs locally · no API keys</small>
              </div>
              <div className="project-cli-grid">
                {project.commands.map((command, commandIndex) => (
                  <div key={command}>
                    <span>{`0${commandIndex + 1}`}</span>
                    <code>{command}</code>
                  </div>
                ))}
              </div>
            </div>
          </SpecularCard>
        ))}
      </div>
    </section>
  );
}
