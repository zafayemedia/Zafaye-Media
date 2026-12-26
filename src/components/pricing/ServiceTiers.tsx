import Link from "next/link";
import ComplimentaryStart from "@/components/pricing/ComplimentaryStart";
import PdfButton from "@/components/pricing/PdfButton";
import { complimentarySlug, type Service } from "@/lib/services-data";

function amount(price: string) {
  return price.replace(/^PKR\s*/i, "pkr ");
}

// One service section on /pricing: intro, complimentary start, the three
// tiers, what every tier includes, notes and the tiers PDF.
export default function ServiceTiers({
  service,
  number,
  silver = false,
  children,
}: {
  service: Service;
  number: string;
  // light section, so neighboring services alternate
  silver?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={`zm-sec${silver ? " zm-silver" : ""}`} id={service.id}>
      <div className="zm-wrap">
        <div className="zm-sec-label">
          <span className="zm-mark-num">{number}</span>
          <h2>{service.name}</h2>
        </div>
        <div className="zm-svc-head">
          <p className="zm-body">{service.intro}</p>
          <Link href={`/services#${service.id}`} className="zm-link zm-svc-more">
            what this service includes <span>&#8594;</span>
          </Link>
        </div>

        <ComplimentaryStart
          options={service.complimentary}
          href={`/contact?package=${complimentarySlug(service)}`}
        />

        <div className="zm-panels zm-p3 zm-tiergrid">
          {service.tiers.map((tier, i) => (
            <div key={tier.slug} className={`zm-panel${tier.popular ? " zm-feature" : ""}`}>
              <div className="zm-tier-top">
                <span className="zm-n">{String(i + 1).padStart(2, "0")}</span>
                {tier.popular && <span className="zm-pop">most popular</span>}
                {tier.flag && <span className="zm-cap-flag">{tier.flag}</span>}
              </div>
              <div className="zm-name">{tier.name}</div>
              <p className="zm-note">{tier.tagline}</p>
              <div className="zm-amt">
                {amount(tier.price)}
                <small>
                  {tier.billing}
                  {tier.extra && service.id === "paid" && (
                    <>
                      <br />
                      {tier.extra}
                    </>
                  )}
                </small>
              </div>
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link href={`/contact?package=${tier.slug}`} className="zm-start">
                inquire about {tier.name}
                <span>&#8594;</span>
              </Link>
            </div>
          ))}
        </div>

        {service.included && (
          <div className="zm-incl">
            <h4>{service.included.heading}</h4>
            <div className="zm-items">
              {service.included.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        )}

        {children}

        <div className="zm-svc-foot">
          {service.notes && (
            <ul className="zm-svc-notes">
              {service.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
          <PdfButton pdf={service.pdf} label="download the tiers pdf" />
        </div>
      </div>
    </section>
  );
}
