import Image from "next/image";
import type { Client } from "@/lib/clients";

// A client in the sliding "trusted by" rows: the logo in a small square, if
// there is one, then the name.
export default function ClientMark({ client }: { client: Client }) {
  const own = client.caseStudy?.logo;
  const logo = client.logo ?? own;
  return (
    <span className="zm-mark">
      {logo && (
        <span className={`zm-mark-tile${own ? " zm-mark-dark" : ""}`}>
          <Image {...logo} alt="" loading="eager" />
        </span>
      )}
      {client.name}
    </span>
  );
}
