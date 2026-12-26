import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ClientCard from "@/components/work/ClientCard";
import Marquee from "@/components/work/Marquee";
import WorkGrid from "@/components/work/WorkGrid";
import Lines from "@/components/motion/Lines";
import { CLIENTS, WORK } from "@/lib/clients";
import { SERVICES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Work | Zafaye Media",
  description: WORK.intro,
};

const TICKER = [...SERVICES.map((s) => s.name), "clipping"];

const HALF = Math.ceil(CLIENTS.length / 2);
const ROWS = [CLIENTS.slice(0, HALF), CLIENTS.slice(HALF)];

export default function WorkPage() {
  return (
    <div className="zm-page">
      <div className="zm-opening">
        <section className="zm-phead">
          <div className="zm-glow--top" aria-hidden="true" />
          <div className="zm-wrap">
            <div className="zm-meta">
              <span>selected work</span>
              <span>{WORK.year}</span>
            </div>
            <Lines as="h1" className="zm-disp zm-h-xl" lines={WORK.heading} />
            <p className="zm-body">{WORK.intro}</p>
            <dl className="zm-figs">
              {WORK.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="zm-seam" aria-hidden="true">
          <div className="zm-glow--echo" />
        </div>
        <div className="zm-mq-band">
          <Marquee seconds={90} copies={4} label="services" className="zm-mq-words">
            {TICKER.map((word) => (
              <span className="zm-mq-word" key={word}>
                {word}
                <i />
              </span>
            ))}
          </Marquee>
        </div>
      </div>

      <section className="zm-sec zm-silver">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">01</span>
            <h2>featured work</h2>
          </div>
        </div>
        <Marquee seconds={ROWS[0].length * 8} copies={4} label="featured work, first row">
          {ROWS[0].map((client) => (
            <ClientCard key={client.name} client={client} className="zm-pc-slide" />
          ))}
        </Marquee>
        <Marquee seconds={ROWS[1].length * 9} copies={4} reverse label="featured work, second row">
          {ROWS[1].map((client) => (
            <ClientCard key={client.name} client={client} className="zm-pc-slide" />
          ))}
        </Marquee>
      </section>

      <section className="zm-sec">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">02</span>
            <h2>all work</h2>
          </div>
          <WorkGrid />
        </div>
      </section>

      <section className="zm-sec zm-silver">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">03</span>
            <h2>trusted by</h2>
          </div>
        </div>
        <Marquee seconds={110} reverse label="trusted by" className="zm-mq-names">
          {CLIENTS.map((client) => (
            <span className="zm-mq-word" key={client.name}>
              {client.wallLogo ? <Image {...client.wallLogo} alt={client.name} /> : client.name}
              <i />
            </span>
          ))}
        </Marquee>
      </section>

      <section className="zm-cta">
        <div className="zm-glow--bottom" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">04</span>
            <h2>your turn</h2>
          </div>
          <Lines
            className="zm-disp zm-h-xl"
            style={{ fontSize: "clamp(2rem,7vw,5.4rem)" }}
            lines={["see what we would do", "with your account."]}
          />
          <p className="zm-body" style={{ maxWidth: "48ch", margin: "30px auto 0" }}>
            Send your website and what you are spending now. You get a written plan back, whether
            or not you work with us.
          </p>
          <Link href="/contact" className="zm-btn">
            request a free proposal <span>&#8594;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
