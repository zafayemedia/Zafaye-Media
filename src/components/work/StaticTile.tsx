import Image from "next/image";
import type { StaticCreative } from "@/lib/clients";

// Stands in for a creative whose file has not been supplied yet.
export function EmptyTile({
  label,
  creator,
  video,
}: {
  label: string;
  creator?: boolean;
  video?: boolean;
}) {
  return (
    <div className={`zm-tile zm-tile-empty${video ? " zm-tile-video" : ""}`}>
      <span className="zm-tile-label">{label}</span>
      <span className="zm-tile-note">file to come</span>
      {creator && <span className="zm-tile-credit">filmed by creator, ad by zafaye</span>}
    </div>
  );
}

export default function StaticTile({ item }: { item: StaticCreative }) {
  if (!item.src) return <EmptyTile label={item.label} />;
  return (
    <div className="zm-tile" style={item.ratio ? { aspectRatio: item.ratio, width: "auto" } : undefined}>
      <Image src={item.src} alt={item.alt ?? item.label} fill sizes="380px" />
    </div>
  );
}
