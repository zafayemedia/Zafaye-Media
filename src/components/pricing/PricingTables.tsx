import Link from "next/link";
import { META, META_COMPARISON, SERVICES, THIRD_PARTY_NOTE } from "@/lib/services-data";

// Pricing at a glance: one row per service, entry, middle and top tier.
// On phones each row becomes a stacked block (see .zm-table in globals.css).
export function PricingGlance() {
  const heads = ["entry tier", "middle tier", "top tier"];
  return (
    <>
      <table className="zm-table zm-glance">
        <thead>
          <tr>
            <th scope="col">service</th>
            {heads.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SERVICES.map((service) => (
            <tr key={service.id}>
              <th scope="row">
                <Link href={`#${service.id}`}>{service.name}</Link>
                <small>{service.billingLabel}</small>
              </th>
              {service.tiers.map((tier, i) => (
                <td key={tier.slug} data-label={heads[i]}>
                  <span className="zm-t-name">
                    {tier.name}
                    {tier.popular && <em>most popular</em>}
                  </span>
                  <b>{tier.price}</b>
                  {service.glanceLimit && <small>{service.glanceLimit(tier)}</small>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="zm-table-note">
        The middle tier is the most popular in every service. {THIRD_PARTY_NOTE}
      </p>
    </>
  );
}

// Side-by-side comparison of the three Meta tiers.
export function MetaComparison() {
  const names = META.tiers.map((t) => t.name);
  return (
    <div className="zm-compare">
      <h4>compare the meta tiers</h4>
      <table className="zm-table zm-metatable">
        <thead>
          <tr>
            <th scope="col">
              <span className="zm-sr">feature</span>
            </th>
            {names.map((n, i) => (
              <th key={n} scope="col">
                {n}
                {META.tiers[i].popular && <em>most popular</em>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {META_COMPARISON.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, i) => (
                <td key={names[i]} data-label={names[i]}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
