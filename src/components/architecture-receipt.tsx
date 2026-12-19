"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

type Receipt = {
  constraint: string;
  decision: string;
  tradeoff: string;
  failure: string;
};

export function ArchitectureReceipt({
  project,
  receipt,
}: {
  project: string;
  receipt: Receipt;
}) {
  const [open, setOpen] = useState(false);
  const receiptId = `receipt-${project.toLowerCase().replaceAll(/[^a-z0-9]/g, "-")}`;

  return (
    <div className="architecture-receipt">
      <button
        type="button"
        className="receipt-trigger"
        aria-expanded={open}
        aria-controls={receiptId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>Architecture receipt</span>
        <span className="receipt-trigger-state">
          {open ? "Close" : "Inspect"}
          <ChevronDown size={13} aria-hidden="true" />
        </span>
      </button>
      <div
        id={receiptId}
        className="receipt-drawer"
        data-open={open}
        aria-hidden={!open}
      >
        <dl>
          <div>
            <dt>Constraint</dt>
            <dd>{receipt.constraint}</dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>{receipt.decision}</dd>
          </div>
          <div>
            <dt>Trade-off</dt>
            <dd>{receipt.tradeoff}</dd>
          </div>
          <div>
            <dt>Failure mode</dt>
            <dd>{receipt.failure}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
