import Image from "next/image";
import Link from "next/link";
import { caseStudyHref, type Client } from "@/lib/clients";

// One card for both the sliding rows and the grid. Only a client with a
// published case study gets a result, a logo (if there is one) and a link.
export default function ClientCard({ client, className = "" }: { client: Client; className?: string }) {
  const href = caseStudyHref(client);
  const logo = client.caseStudy?.logo;
  const inner = (
    <>
      {client.card && (
        <span className="zm-pc-res">
          {client.card.value && <b>{client.card.value}</b>}
          <span>{client.card.label}</span>
        </span>
      )}
      {client.logo && !client.caseStudy && (
        <Image {...client.logo} alt="" className="zm-pc-tile" loading="eager" />
      )}
      <span className="zm-pc-foot">
        {!href && client.logo && <span className="zm-pc-soon">trusted by</span>}
        {logo ? (
          <Image {...logo} alt={client.name} className={`zm-pc-logo${logo.height >= logo.width ? " zm-pc-logo-badge" : ""}`} loading="eager" />
        ) : (
          <span className="zm-pc-who">{client.name}</span>
        )}
        {href ? (
          <span className="zm-pc-go" aria-hidden="true">
            &#8594;
          </span>
        ) : (
          !client.logo && <span className="zm-pc-soon">case study coming soon</span>
        )}
      </span>
    </>
  );

  return href ? (
    <Link href={href} className={`zm-pc zm-pc-live ${className}`}>
      {inner}
    </Link>
  ) : (
    <div className={`zm-pc ${className}`}>{inner}</div>
  );
}
