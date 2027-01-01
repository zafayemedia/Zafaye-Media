import Image from "next/image";
import Link from "next/link";
import { caseStudyHref, type Client } from "@/lib/clients";

// One card for both the sliding rows and the grid. Every client has the same
// format: an orange line, a label and the logo. With a published case study the
// orange line is its result and the card links. Without one it says "trusted by".
export default function ClientCard({ client, className = "" }: { client: Client; className?: string }) {
  const href = caseStudyHref(client);
  const logo = client.caseStudy?.logo ?? client.logo;
  const value = href ? client.card?.value : "trusted by";
  const label = href ? client.card?.label : logo && client.name;
  const inner = (
    <>
      <span className="zm-pc-res">
        {value && <b>{value}</b>}
        {label && <span className={href ? undefined : "zm-pc-name"}>{label}</span>}
      </span>
      <span className="zm-pc-foot">
        {logo ? (
          <Image
            {...logo}
            alt={href ? client.name : ""}
            className={`zm-pc-logo${logo.height >= logo.width ? " zm-pc-logo-badge" : ""}`}
            loading="eager"
          />
        ) : (
          <span className="zm-pc-who">{client.name}</span>
        )}
        {href && (
          <span className="zm-pc-go" aria-hidden="true">
            &#8594;
          </span>
        )}
      </span>
    </>
  );

  return href ? (
    <Link href={href} className={`zm-pc ${className}`}>
      {inner}
    </Link>
  ) : (
    <div className={`zm-pc ${className}`}>{inner}</div>
  );
}
