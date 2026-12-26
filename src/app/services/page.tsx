import type { Metadata } from "next";
import Link from "next/link";
import Lines from "@/components/motion/Lines";
import ComplimentaryStart from "@/components/pricing/ComplimentaryStart";
import { SERVICE_DETAILS } from "@/lib/services-content";
import { SERVICES, complimentarySlug } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Services | Zafaye Media",
  description:
    "Meta paid advertising, social media management, LeadBridge lead handling, branding, Shopify store creation and websites. What each service delivers and who it is for.",
};

export default function ServicesPage() {
  return (
    <div className="zm-page">
      <section className="zm-phead">
        <div className="zm-glow--top" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-meta">
            <span>services</span>
            <span>what we deliver</span>
          </div>
          <Lines as="h1" className="zm-disp zm-h-xl" lines={["six disciplines,", "one team."]} />
          <p className="zm-body">
            We run paid campaigns, handle the leads they bring in, manage your social presence,
            and build the brand, store and website the campaigns point to. Take one service or
            run several together.
          </p>
          <div className="zm-phead-links">
            {SERVICES.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {SERVICES.map((service, i) => {
        const detail = SERVICE_DETAILS[service.id];
        return (
          <section key={service.id} className={`zm-sec${i % 2 === 0 ? " zm-silver" : ""}`} id={service.id}>
            <div className="zm-wrap">
              <div className="zm-sec-label">
                <span className="zm-mark-num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{service.name}</h2>
              </div>
              <div className="zm-two zm-svc-head">
                <Lines className="zm-disp zm-h-lg" lines={service.headline} />
                <div>
                  <p className="zm-body">{service.intro.replace(/ One-time project fee\./, "")}</p>
                  <p className="zm-body" style={{ marginTop: "16px" }}>
                    {detail.approachIntro}
                  </p>
                </div>
              </div>

              <div className="zm-svc-grid">
                <div>
                  <h3 className="zm-svc-h">{detail.approachHeading}</h3>
                  <ol className="zm-std zm-swipe">
                    {detail.approach.map((item, n) => (
                      <li key={item.title}>
                        <span className="zm-n">{String(n + 1).padStart(2, "0")}</span>
                        <div>
                          <h4>{item.title}</h4>
                          <p>{item.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  {detail.process && (
                    <>
                      <h3 className="zm-svc-h" style={{ marginTop: "44px" }}>
                        {detail.processHeading}
                      </h3>
                      <ol className="zm-process zm-swipe">
                        {detail.process.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </>
                  )}
                </div>

                <div>
                  <h3 className="zm-svc-h">who it is for</h3>
                  <ul className="zm-who-list zm-swipe">
                    {service.tiers.map((tier) => (
                      <li key={tier.slug}>
                        <b>{tier.name}</b>
                        <span>{tier.tagline}</span>
                      </li>
                    ))}
                  </ul>
                  {detail.choose && <p className="zm-choose">{detail.choose}</p>}
                  {service.id === "social" && (
                    <Link href="/clipping" className="zm-cap zm-svc-clip">
                      <span className="zm-n">&#43;</span>
                      <h3>clipping</h3>
                      <span className="zm-go">&#8594;</span>
                    </Link>
                  )}
                  <Link href={`/pricing#${service.id}`} className="zm-btn zm-btn-line zm-svc-price">
                    see {service.name} tiers and pricing <span>&#8594;</span>
                  </Link>
                </div>
              </div>

              <ComplimentaryStart
                options={service.complimentary}
                href={`/contact?package=${complimentarySlug(service)}`}
              />
            </div>
          </section>
        );
      })}

      {/* 07 creative standard */}
      <section className="zm-sec zm-silver" id="standard">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">07</span>
            <h2>creative standard</h2>
          </div>
          <p className="zm-body" style={{ maxWidth: "62ch" }}>
            Every account gets the same creative standard: modest, halal, consistent with Islamic
            principles. This is a positioning choice, not a footnote, and you can read the full
            policy in our{" "}
            <Link href="/terms" className="zm-link">
              terms
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="zm-cta">
        <div className="zm-glow--bottom" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">08</span>
            <h2>tiers and pricing</h2>
          </div>
          <Lines
            className="zm-disp zm-h-xl"
            style={{ fontSize: "clamp(2.4rem,7vw,5.4rem)" }}
            lines={["every tier,", "every price."]}
          />
          <p className="zm-body" style={{ maxWidth: "48ch", margin: "30px auto 0" }}>
            Every Zafaye Media service, its tiers, what each tier includes and what it costs.
          </p>
          <Link href="/pricing" className="zm-btn">
            see pricing <span>&#8594;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
