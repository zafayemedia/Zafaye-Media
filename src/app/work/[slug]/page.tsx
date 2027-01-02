import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Marquee from "@/components/work/Marquee";
import StaticTile, { EmptyTile } from "@/components/work/StaticTile";
import VideoTile from "@/components/work/VideoTile";
import Lines from "@/components/motion/Lines";
import { CLIENTS, findCaseStudy, type CaseStudy } from "@/lib/clients";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLIENTS.flatMap((c) => (c.caseStudy ? [{ slug: c.caseStudy.slug }] : []));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const client = findCaseStudy((await params).slug);
  if (!client?.caseStudy) return {};
  return {
    title: `${client.name} Case Study | Zafaye Media`,
    description: client.caseStudy.intro,
  };
}

function Proof({ proof }: { proof: NonNullable<CaseStudy["proof"]> }) {
  return (
    <figure className="zm-cs-proof-fig">
      <div className="zm-cs-proof-scroll" role="region" aria-label="Ads Manager screenshot" tabIndex={0}>
        {/* unoptimized keeps the small text in the screenshot sharp */}
        <Image
          src={proof.src}
          width={proof.width}
          height={proof.height}
          alt={proof.alt}
          className="zm-cs-proof"
          unoptimized
        />
      </div>
      {proof.caption && <figcaption>{proof.caption}</figcaption>}
    </figure>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const client = findCaseStudy((await params).slug);
  if (!client?.caseStudy) notFound();
  const study = client.caseStudy;
  const hasResults = study.results.length > 0;
  // Otherwise proof shows under the results.
  const ownProof = Boolean(study.proof && study.quote && !study.social);

  const story = (
    <div className="zm-cs-story">
      {study.story.map((part) => (
        <div key={part.title}>
          <h3>{part.title}</h3>
          <p>{part.body}</p>
        </div>
      ))}
    </div>
  );
  const { social } = study;
  const videos = (social?.reels ?? study.videos).map((item) =>
    item.src ? (
      <VideoTile key={item.label} item={{ ...item, src: item.src }} />
    ) : (
      <EmptyTile key={item.label} label={item.label} creator={item.creator} video />
    ),
  );
  const statics = study.statics.map((item) => <StaticTile key={item.label} item={item} />);
  // Too few videos to fill a row of their own: they join the statics.
  const oneRow = videos.length < 3;
  // Social media and Meta ads take a section each, so later ones move up by one.
  const num = (n: number) => String(social ? n + 1 : n).padStart(2, "0");

  return (
    <div className="zm-page">
      <section className="zm-phead zm-cs-head">
        <div className="zm-glow--top" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-meta">
            <Link href="/work" className="zm-cs-back">
              <span aria-hidden="true">&#8592;</span> all work
            </Link>
            <span>case study</span>
          </div>
          {study.logo ? (
            <Image {...study.logo} alt={client.name} className="zm-cs-logo" loading="eager" />
          ) : (
            <p className="zm-cs-name">{client.name}</p>
          )}
          <Lines as="h1" className="zm-disp zm-h-xl zm-cs-title" lines={study.headline} />
          <p className="zm-body">{study.intro}</p>
          <dl className="zm-cs-facts">
            {study.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="zm-sec zm-silver">
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">01</span>
            <h2>{hasResults ? "results" : "the work"}</h2>
          </div>
          {hasResults ? (
            <dl className={`zm-cs-results${study.results.length === 6 ? " zm-cs-results-pairs" : ""}`}>
              {study.results.map((figure) => (
                <div key={figure.label}>
                  <dt>{figure.label}</dt>
                  <dd>{figure.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            story
          )}
          {study.resultsNote && <p className="zm-cs-note">{study.resultsNote}</p>}
          {study.proof && !ownProof && <Proof proof={study.proof} />}
        </div>
      </section>

      {social ? (
        <>
          <section className="zm-sec">
            <div className="zm-wrap">
              <div className="zm-sec-label">
                <span className="zm-mark-num">02</span>
                <h2>social media</h2>
              </div>
              <div className="zm-cs-social">
                <div className="zm-cs-social-text">
                  <h3>{social.title}</h3>
                  <p>{social.body}</p>
                  {social.profile && (
                    <a href={social.profile} target="_blank" rel="noreferrer" className="zm-btn zm-btn-line">
                      view on instagram <span>&#8594;</span>
                    </a>
                  )}
                </div>
                <div className="zm-cs-grids zm-swipe">
                  {social.grids.map(({ caption, ...grid }) => (
                    <figure key={grid.src}>
                      <Image {...grid} alt={grid.alt} sizes="(max-width: 1000px) 320px, 420px" />
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
            <Marquee seconds={110} copies={4} label="reels" className="zm-mq-reels">
              {videos}
            </Marquee>
          </section>

          <section className="zm-sec zm-silver">
            <div className="zm-wrap">
              <div className="zm-sec-label">
                <span className="zm-mark-num">03</span>
                <h2>meta ads</h2>
              </div>
            </div>
            <Marquee seconds={200} copies={2} reverse label="meta ads">
              {statics}
            </Marquee>
          </section>
        </>
      ) : (
        <section className="zm-sec">
          <div className="zm-wrap">
            <div className="zm-sec-label">
              <span className="zm-mark-num">02</span>
              <h2>creatives</h2>
            </div>
          </div>
          <Marquee
            seconds={110}
            copies={4}
            reverse
            label={oneRow ? "creatives" : "static creatives"}
            className={oneRow ? "zm-mq-mixed" : ""}
          >
            {oneRow && videos}
            {statics}
          </Marquee>
          {!oneRow && (
            <Marquee seconds={110} copies={videos.length < 6 ? 8 : 4} label="video creatives">
              {videos}
            </Marquee>
          )}
        </section>
      )}

      <section className={`zm-sec${social ? "" : " zm-silver"}`}>
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">{num(3)}</span>
            <h2>{hasResults ? "the work" : (study.stepsTitle ?? "how we worked")}</h2>
          </div>
          {hasResults && story}
          <ol className={`zm-cs-steps${hasResults ? "" : " zm-cs-steps-own zm-swipe"}`}>
            {study.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof and quote come as a pair, so black and silver keep alternating */}
      {study.quote && (
        <>
          {ownProof && study.proof && (
            <section className="zm-sec">
              <div className="zm-wrap">
                <div className="zm-sec-label">
                  <span className="zm-mark-num">{num(4)}</span>
                  <h2>proof</h2>
                </div>
                <Proof proof={study.proof} />
              </div>
            </section>
          )}

          <section className="zm-sec zm-silver">
            <div className="zm-wrap">
              <div className="zm-sec-label">
                <span className="zm-mark-num">{num(ownProof ? 5 : 4)}</span>
                <h2>client words</h2>
              </div>
              <figure className="zm-cs-quote">
                <blockquote>&ldquo;{study.quote.text}&rdquo;</blockquote>
                <figcaption>{study.quote.by}</figcaption>
              </figure>
            </div>
          </section>
        </>
      )}

      <section className="zm-cta">
        <div className="zm-glow--bottom" aria-hidden="true" />
        <div className="zm-wrap">
          <div className="zm-sec-label">
            <span className="zm-mark-num">{num(study.quote ? (ownProof ? 6 : 5) : 4)}</span>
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
