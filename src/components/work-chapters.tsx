import { ArrowUpRight } from "lucide-react";
import { SpecularCard } from "@/components/specular-card";
import { YatraProofArtifact } from "@/components/yatra-proof-artifact";
import { ArchitectureReceipt } from "@/components/architecture-receipt";
import { OpenSourceProjects } from "@/components/open-source-projects";
import { SystemsLab } from "@/components/systems-lab";

const proof = [
  {
    index: "02",
    company: "StampMyVisa",
    value: "8×",
    label: "Returning-user sessions through a responsive React B2B dashboard.",
    footer: "+30% mobile retention",
    receipt: {
      constraint:
        "A B2B visa workflow had dense, branching state while users increasingly completed it on mobile.",
      decision:
        "A responsive React dashboard made progress, documents, and next actions explicit within one operational surface.",
      tradeoff:
        "The richer client model improved continuity but required disciplined state normalization and testing.",
      failure:
        "Stale workflow state could hide a required document; server reconciliation remained the corrective boundary.",
    },
  },
  {
    index: "03",
    company: "CRED",
    value: "45%",
    label: "Merchant adoption lifted with a cross-functional onboarding platform.",
    footer: "200+ merchants / month",
    receipt: {
      constraint:
        "Merchant onboarding crossed React Native, Spring Boot, object storage, and legal operations.",
      decision:
        "Automated the workflow behind explicit API and document states rather than duplicating rules in each surface.",
      tradeoff:
        "Centralizing state reduced ambiguity but made observability and migration idempotency mandatory.",
      failure:
        "A supplier or upload failure returns a resumable state instead of forcing the merchant to restart.",
    },
  },
];

export function WorkChapters() {
  return (
    <div className="chapters">
      <section id="impact" className="chapter-index">
        <div data-component="impact-section / server" data-xray="Impact section">
          <p className="section-kicker">02 / Selected impact</p>
          <h2 className="section-title" data-kinetic>
            Not decoration.
            <br />
            <em>Measured outcomes.</em>
          </h2>
          <div className="proof-grid">
            <YatraProofArtifact />
            {proof.map((item) => (
              <SpecularCard
                className="proof-card dossier-card"
                key={item.company}
                data-xray={`${item.company} dossier`}
              >
                <div className="proof-id">
                  <span>{item.index}</span>
                  <span>{item.company}</span>
                </div>
                <p className="proof-value">{item.value}</p>
                <p className="proof-label">{item.label}</p>
                <div className="proof-story">
                  <span>{item.footer}</span>
                </div>
                <ArchitectureReceipt project={item.company} receipt={item.receipt} />
              </SpecularCard>
            ))}
          </div>
        </div>

        <OpenSourceProjects />

        <div
          id="systems"
          data-component="systems-section / architecture"
          data-xray="Systems"
        >
          <p className="section-kicker">04 / Architecture</p>
          <h2 className="section-title" data-kinetic>
            Built to survive
            <br />
            <em>real traffic.</em>
          </h2>
          <div className="systems-layout">
            <div className="system-map" aria-label="Yatra migration architecture diagram">
              <div className="map-node">
                <div className="node-box">
                  AngularJS legacy
                  <small>Legacy Monolith</small>
                </div>
                <div className="node-connector" aria-hidden="true">
                  <span className="node-signal" />
                </div>
                <div className="node-box featured">
                  Next.js shell
                  <small>Module Federation</small>
                </div>
                <div className="node-connector" aria-hidden="true">
                  <span className="node-signal" />
                </div>
                <div className="node-box">
                  Supplier systems
                  <small>LCC · GDS · Amadeus</small>
                </div>
              </div>
            </div>
            <div className="systems-copy">
              <p>
                A zero-downtime migration of Yatra&apos;s high-volume B2C flights
                checkout, decomposed into independently deployable surfaces while
                preserving supplier integrations across LCC, GDS, and Amadeus.
              </p>
              <dl className="system-list">
                <div>
                  <dt>Problem</dt>
                  <dd>Legacy bottlenecks, fragile delivery, weak Core Web Vitals.</dd>
                </div>
                <div>
                  <dt>System</dt>
                  <dd>Next.js, Module Federation, Tailwind, shared caching strategy.</dd>
                </div>
                <div>
                  <dt>Impact</dt>
                  <dd>1.6s LCP, CLS below 0.08, 100 SEO and accessibility.</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <SystemsLab />

        <section
          id="contact"
          className="contact-block"
          data-xray="Contact"
        >
          <p className="section-kicker" style={{ justifyContent: "center" }}>
            06 / Open channel
          </p>
          <h2>
            Let&apos;s make the web
            <br />
            feel less ordinary.
          </h2>
          <a className="primary-action" href="mailto:abhinavdixit2306@gmail.com">
            Start a conversation
            <ArrowUpRight size={15} />
          </a>
        </section>
      </section>
    </div>
  );
}
