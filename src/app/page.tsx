import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FeaturedReviews from "@/components/FeaturedReviews";
import Lines from "@/components/motion/Lines";
import ClientMark from "@/components/work/ClientMark";
import Marquee from "@/components/work/Marquee";
import { CLIENTS, caseStudyHref } from "@/lib/clients";
import { SITE } from "@/lib/constants";
import { SERVICES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: `${SITE.name} | Digital Marketing Agency, Pakistan & US`,
  description: `${SITE.tagline}. Meta paid advertising, social media management, clipping, LeadBridge lead handling, branding, Shopify stores and websites for businesses in Pakistan and the US.`,
};

// Without this, Next.js prerenders the homepage once at build time and the
// client-voices section never picks up newly approved reviews.
export const revalidate = 30;

const SERVICE_WORDS = [
  "meta paid advertising",
  "social media management",
  "clipping",
  "leadbridge",
  "branding",
  "shopify stores",
  "websites",
];

const CAPABILITIES = [
  {
    n: "01",
    name: "meta paid advertising",
    tags: ["campaign structure", "creative testing", "retargeting"],
    href: "/services#paid",
  },
  {
    n: "02",
    name: "social media management",
    tags: ["grid strategy", "short form", "community", "growth"],
    href: "/services#social",
  },
  {
    n: "03",
    name: "clipping",
    tags: ["short form at volume", "page network", "paid on views delivered"],
    href: "/clipping",
  },
  {
    n: "04",
    name: "websites & shopify",
    tags: ["store builds", "landing pages", "tracking", "checkout fixes"],
    href: "/services#shopify",
  },
  {
    n: "05",
    name: "branding",
    tags: ["identity", "type systems", "color", "guidelines"],
    href: "/services#brand",
  },
  {
    n: "06",
    name: "leadbridge",
    tags: ["lead handling", "follow up", "appointment setting"],
    href: "/services#leadbridge",
  },
];

// Every client with an approved case study is featured here.
const FEATURED = CLIENTS.filter((client) => client.caseStudy);

// Phones only: real ads, one from each case study in turn, so the section is not all text.
const FEATURED_ADS = [1, 2, 3, 4, 5, 6]
  .flatMap((i) => FEATURED.map((client) => client.caseStudy?.statics[i]))
  .filter((ad) => ad !== undefined)
  .slice(0, Math.max(8, FEATURED.length));

const PROCESS_STEPS = [
  {
    n: "01",
    title: "research & discover",
    body: "Your brand, your buyer and your competitors. We audit whatever is already running before touching a single setting.",
  },
  {
    n: "02",
    title: "build the strategy",
    body: "Structure, offer and creative direction written down and agreed with you, not decided quietly on our side.",
  },
  {
    n: "03",
    title: "start, test & scale",
    body: "Launch, measure weekly, cut what fails and put budget behind what is already working.",
  },
];

export default function Home() {
  const monthly = SERVICES.filter((s) => s.billing === "monthly");
  const oneTime = SERVICES.filter((s) => s.billing === "one-time");
  const from = (list: typeof SERVICES) =>
    Math.min(...list.map((s) => Number(s.tiers[0].price.replace(/\D/g, "")))).toLocaleString("en-US");

  return (
    <div className="zm-page">
      {/* Hero, with the services strip directly under it */}
      <div className="zm-opening">
        <section className="zm-hero">
          <div className="zm-glow--top" aria-hidden="true" />
          <div className="zm-wrap">
            <div className="zm-hero-meta">
              <span>digital marketing agency</span>
              <span>pakistan &middot; new york</span>
            </div>
            <Lines
              as="h1"
              className="zm-disp zm-h-xl"
              lines={[
                <span key="paid">
                  paid, organic <em>&amp;</em>
                </span>,
                "everything between",
              ]}
            />
            <div className="zm-hero-foot">
              <p className="zm-body">
                We run the ads, the content, the clipping, the store and the brand behind them. One
                team, one account you own, reported in plain language every week.
              </p>
              <span className="zm-scroll-hint">scroll</span>
            </div>
          </div>
        </section>
        <div className="zm-seam" aria-hidden="true">
          <div className="zm-glow--echo" />
        </div>
        <div className="zm-strip" aria-hidden="true">
          <div className="zm-strip-track">
            {[...SERVICE_WORDS, ...SERVICE_WORDS].map((word, i) => (
              <span key={`${word}-${i}`}>
                {word}
                <i />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 01 the agency */}
      <section className="zm-sec">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">01</span>
            <h2>the agency</h2>
          </div>
          <div className="zm-intro-grid">
            <div>
              <Lines
                className="zm-disp zm-h-lg"
                lines={["most agencies go quiet", "when something breaks."]}
                as="p"
              />
              <p className="zm-body" style={{ marginTop: "34px" }}>
                Zafaye Media is a digital marketing agency working with brands in Pakistan and the
                US. We compete on the one thing that cannot be faked: you can check our work
                yourself, any day, inside your own accounts.
              </p>
            </div>
            <div className="zm-intro-cols zm-swipe">
              <div>
                <h3>ownership</h3>
                <p>
                  Every ad account, page and store stays in your name. If we stop working
                  together, nothing leaves with us.
                </p>
              </div>
              <div>
                <h3>reporting</h3>
                <p>
                  Spend, result and what changed, weekly, in language you can forward to your
                  accountant without translating it.
                </p>
              </div>
              <div>
                <h3>range</h3>
                <p>
                  Meta paid advertising, social media management, clipping, lead handling, branding,
                  stores and websites handled by the same team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 what we do */}
      <section className="zm-sec zm-silver">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">02</span>
            <h2>what we do</h2>
          </div>
          <div className="zm-cap-head">
            <Lines className="zm-disp zm-h-lg" lines={["six disciplines,", "one team."]} />
            <div className="zm-side">
              not six agencies
              <br />
              invoicing you separately
            </div>
          </div>

          <div className="zm-caps">
            {CAPABILITIES.map((cap) => (
              <Link key={cap.n} href={cap.href} className="zm-cap">
                <span className="zm-n">{cap.n}</span>
                <h3>{cap.name}</h3>
                <div className="zm-tags">
                  {cap.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="zm-go">&#8594;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 selected work */}
      <section className="zm-sec">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">03</span>
            <h2>selected work</h2>
          </div>
          <Lines
            className="zm-disp zm-h-lg"
            lines={["the numbers,", "not the adjectives."]}
            as="p"
          />
          <div className="zm-gap" />

          <div className="zm-ads zm-swipe">
            {FEATURED_ADS.map(
              (ad) =>
                ad.src && (
                  <div key={ad.src}>
                    <Image src={ad.src} alt={ad.alt ?? ad.label} width={800} height={1000} sizes="200px" />
                  </div>
                ),
            )}
          </div>

          <div className={`zm-work${FEATURED.length > 1 ? " zm-swipe" : ""}`}>
            {FEATURED.map((client) => (
              <Link href={caseStudyHref(client) ?? "/work"} className="zm-w-item" key={client.name}>
                <div className="zm-w-top">
                  <span className="zm-who">{client.name}</span>
                  <span className="zm-cat">{client.tags?.join(", ")}</span>
                </div>
                <p>{client.card?.summary}</p>
                {client.card?.value && (
                  <div className="zm-w-res">
                    <b>{client.card.value}</b>
                    <span>{client.card.label}</span>
                  </div>
                )}
              </Link>
            ))}
          </div>

          <Link href="/work" className="zm-more">
            <span className="zm-mark-num">&#43;</span>
            <h3>all case studies</h3>
            <span className="zm-go">&#8594;</span>
          </Link>
        </div>
      </section>

      {/* 04 ways to start */}
      <section className="zm-sec zm-silver">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">04</span>
            <h2>ways to start</h2>
          </div>
          <Lines
            className="zm-disp zm-h-lg"
            lines={["every service begins", "with a complimentary first step."]}
            as="p"
          />
          <div className="zm-gap" />

          <div className="zm-tiers zm-swipe">
            <div className="zm-tier zm-feature">
              <span className="zm-n">01</span>
              <div className="zm-name">complimentary start</div>
              <div className="zm-amt">
                no fee
                <small>no commitment</small>
              </div>
              <p className="zm-note">
                Which one applies depends on where your brand is today.
              </p>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}>{s.complimentary.map((c) => c.title).join(" or ")}</li>
                ))}
              </ul>
              <Link href="/contact" className="zm-start">
                start here<span>&#8594;</span>
              </Link>
            </div>

            <div className="zm-tier">
              <span className="zm-n">02</span>
              <div className="zm-name">monthly</div>
              <div className="zm-amt">
                from pkr {from(monthly)}
                <small>per month</small>
              </div>
              <p className="zm-note">Billed monthly in advance. Ad spend is paid by you directly to Meta.</p>
              <ul>
                {monthly.map((s) => (
                  <li key={s.id}>
                    {s.name} from {s.tiers[0].price.replace("PKR ", "")}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="zm-start">
                compare tiers<span>&#8594;</span>
              </Link>
            </div>

            <div className="zm-tier">
              <span className="zm-n">03</span>
              <div className="zm-name">one-time</div>
              <div className="zm-amt">
                from pkr {from(oneTime)}
                <small>one-time project</small>
              </div>
              <p className="zm-note">Paid 50 percent to begin and 50 percent on delivery.</p>
              <ul>
                {oneTime.map((s) => (
                  <li key={s.id}>
                    {s.name} from {s.tiers[0].price.replace("PKR ", "")}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="zm-start">
                compare tiers<span>&#8594;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 05 client voices */}
      <section className="zm-sec">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">05</span>
            <h2>client voices</h2>
          </div>

          <FeaturedReviews />
          <Link href="/reviews" className="zm-more zm-phone-only">
            <span className="zm-mark-num">&#43;</span>
            <h3>read full reviews</h3>
            <span className="zm-go">&#8594;</span>
          </Link>

          <p className="zm-trust-lbl">trusted by</p>
        </div>
        {/* the same list as /work, from clients.json */}
        <div className="zm-mq-band">
          <Marquee seconds={90} reverse label="trusted by">
            {CLIENTS.map((client) => (
              <span className="zm-mq-word" key={client.name}>
                <ClientMark client={client} />
                <i />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* 06 how it runs */}
      <section className="zm-sec zm-silver">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">06</span>
            <h2>how it runs</h2>
          </div>
          <Lines className="zm-disp zm-h-lg" lines={["we do not blindfire."]} as="p" />
          <div className="zm-gap" />
          <div className="zm-steps zm-swipe">
            {PROCESS_STEPS.map((step) => (
              <div key={step.n} className="zm-step">
                <span className="zm-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 say hello */}
      <section className="zm-cta">
        <div className="zm-glow--bottom" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">07</span>
            <h2>say hello</h2>
          </div>
          <a href="mailto:zazufmedia@gmail.com" className="zm-mail">
            zazufmedia@gmail.com
          </a>
          <Lines
            className="zm-disp zm-h-xl"
            style={{ fontSize: "clamp(2.4rem,7vw,5.4rem)" }}
            lines={["got a brief?", "let's talk."]}
            as="p"
          />
          <p className="zm-body" style={{ maxWidth: "48ch", margin: "30px auto 0" }}>
            Send your website and what you are spending now. You get a written plan back, whether
            or not you end up working with us.
          </p>
          <Link href="/contact" className="zm-btn">
            request a free proposal <span>&#8594;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
