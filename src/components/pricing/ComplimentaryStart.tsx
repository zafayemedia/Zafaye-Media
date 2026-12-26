import Link from "next/link";
import type { Complimentary } from "@/lib/services-data";

// The highlighted first step shown above the tiers of every service.
export default function ComplimentaryStart({
  options,
  href,
}: {
  options: Complimentary[];
  href: string;
}) {
  return (
    <div className="zm-comp">
      <div className="zm-comp-glow" aria-hidden="true" />
      <div className="zm-comp-head">
        <span className="zm-comp-pill">complimentary</span>
        <p>Every service begins with a complimentary first step. No fee and no commitment.</p>
      </div>
      <div className={`zm-comp-grid${options.length === 1 ? " zm-comp-one" : " zm-swipe"}`}>
        {options.map((option) => (
          <div key={option.title} className="zm-comp-opt">
            <h3>{option.title}</h3>
            {option.audience && <span className="zm-comp-aud">{option.audience}</span>}
            <p>{option.body}</p>
          </div>
        ))}
      </div>
      <Link href={href} className="zm-btn">
        start with the complimentary step <span>&#8594;</span>
      </Link>
    </div>
  );
}
