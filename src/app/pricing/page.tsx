import type { Metadata } from "next";
import Link from "next/link";
import Lines from "@/components/motion/Lines";
import PdfButton from "@/components/pricing/PdfButton";
import { MetaComparison, PricingGlance } from "@/components/pricing/PricingTables";
import ServiceTiers from "@/components/pricing/ServiceTiers";
import {
  CUSTOM,
  KEY_TERMS,
  MASTER_PDF,
  PRICING_EFFECTIVE,
  SERVICES,
} from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Pricing | Zafaye Media",
  description:
    "Tiers and prices in PKR for Meta paid advertising, social media management, LeadBridge, branding, Shopify store creation and websites. Every service begins with a complimentary first step.",
};

export default function PricingPage() {
  return (
    <div className="zm-page">
      <section className="zm-phead">
        <div className="zm-glow--top" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-meta">
            <span>pricing</span>
            <span>all figures in pkr, effective {PRICING_EFFECTIVE.toLowerCase()}</span>
          </div>
          <Lines as="h1" className="zm-disp zm-h-xl" lines={["tiers and", "pricing."]} />
          <p className="zm-body">
            Every Zafaye Media service, its tiers, what each tier includes and what it costs.
            Every service begins with a complimentary first step.
          </p>
          <div className="zm-phead-actions">
            <PdfButton pdf={MASTER_PDF} label="download the full services and pricing guide" />
          </div>
        </div>
      </section>

      {/* 01 pricing at a glance */}
      <section className="zm-sec zm-silver" id="glance">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">01</span>
            <h2>pricing at a glance</h2>
          </div>
          <PricingGlance />
          <div className="zm-svc-foot">
            <span />
            <PdfButton pdf={MASTER_PDF} label="download the full services and pricing guide" />
          </div>
        </div>
      </section>

      {SERVICES.map((service, i) => (
        <ServiceTiers
          key={service.id}
          service={service}
          number={String(i + 2).padStart(2, "0")}
          silver={i % 2 === 1}
        >
          {service.id === "paid" && <MetaComparison />}
        </ServiceTiers>
      ))}

      {/* 08 custom */}
      <section className="zm-sec" id="custom">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">08</span>
            <h2>custom</h2>
          </div>
          <div className="zm-panels zm-p2 zm-custom">
            <div className="zm-panel zm-feature">
              <div className="zm-name">{CUSTOM.name}</div>
              <p className="zm-note">{CUSTOM.body}</p>
            </div>
            <div className="zm-panel">
              <div className="zm-amt">
                priced to your requirements
                <small>no fixed price</small>
              </div>
              <Link href={`/contact?package=${CUSTOM.slug}`} className="zm-start">
                talk to the team<span>&#8594;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 09 key terms */}
      <section className="zm-sec zm-silver" id="terms">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">09</span>
            <h2>key terms</h2>
          </div>
          <ul className="zm-terms-list">
            {KEY_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
          <p className="zm-table-note">
            By continuing with Zafaye Media, you agree to our Terms and Conditions, available at{" "}
            <Link href="/terms" className="zm-link">
              zafayemedia.com/terms
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="zm-cta">
        <div className="zm-glow--bottom" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">10</span>
            <h2>not sure which tier</h2>
          </div>
          <Lines
            className="zm-disp zm-h-xl"
            style={{ fontSize: "clamp(2.4rem,7vw,5.4rem)" }}
            lines={["we will tell you", "which one you need."]}
          />
          <p className="zm-body" style={{ maxWidth: "48ch", margin: "30px auto 0" }}>
            Start with the complimentary first step of your service, then confirm your tier with
            the team.
          </p>
          <Link href="/contact" className="zm-btn">
            get in touch <span>&#8594;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
