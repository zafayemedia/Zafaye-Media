"use client";

import { useState } from "react";
import ClientCard from "@/components/work/ClientCard";
import { CLIENTS } from "@/lib/clients";

// Tabs come from the data: one per service tag in use, so a new tab appears
// on its own once a client with that tag is filled in.
const ALL = "all";
const TRUSTED = "trusted by";
const SOON = "coming soon";
const TABS = [ALL, ...new Set(CLIENTS.flatMap((c) => c.tags ?? [])), TRUSTED, SOON];

export default function WorkGrid() {
  const [tab, setTab] = useState(ALL);
  const shown = CLIENTS.filter(
    (c) =>
      tab === ALL ||
      (tab === TRUSTED
        ? !c.caseStudy && c.logo
        : tab === SOON
          ? !c.caseStudy && !c.logo
          : c.tags?.includes(tab)),
  );

  return (
    <>
      <div className="zm-filters zm-pg-filters" role="group" aria-label="filter work">
        {TABS.map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="zm-pg-count" aria-live="polite">
        showing {shown.length} of {CLIENTS.length}
      </p>
      <div className="zm-pg" key={tab}>
        {shown.map((client) => (
          <ClientCard key={client.name} client={client} />
        ))}
      </div>
    </>
  );
}
