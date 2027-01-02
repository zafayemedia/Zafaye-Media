import data from "./clients.json";

// Everything on /work and /work/[slug] comes from clients.json. To add a
// client's results, fill in "tags", "card" and "caseStudy" for their entry.
// Every client with a case study is also featured on the homepage.
// A case study with no figures to show has an empty "results": its page then
// goes from the work to the creatives to the steps.
// A client without a case study shows as "trusted by", with its logo if there is
// one, and no link.

type Figure = { value: string; label: string };
type Block = { title: string; body: string };
type Picture = { src: string; width: number; height: number };

// A creative without a "src" shows as a labelled placeholder tile.
// A ratio, such as "1080 / 1233", keeps a creative whole when it is not the
// shape of the tile.
export type StaticCreative = { label: string; src?: string; alt?: string; ratio?: string };
export type VideoCreative = {
  label: string;
  src?: string;
  poster?: string;
  // true adds the line "filmed by creator, ad by zafaye"
  creator?: boolean;
};

export type CaseStudy = {
  slug: string;
  logo?: Picture;
  headline: string[];
  intro: string;
  facts: { label: string; value: string }[];
  // Empty leaves the results section out.
  results: Figure[];
  // Says what the results cover, shown under them.
  resultsNote?: string;
  statics: StaticCreative[];
  videos: VideoCreative[];
  // Organic posts we made, kept apart from the ads: the page then has a "social
  // media" and a "meta ads" section in place of "creatives", with "statics" as the
  // ads. It needs results and a quote, so black and silver keep alternating.
  social?: {
    title: string;
    body: string;
    // The client's Instagram profile, linked beside the text.
    profile?: string;
    reels: VideoCreative[];
    // Newest month first.
    grids: (Picture & { alt: string; caption: string })[];
  };
  story: Block[];
  steps: Block[];
  // Heading over the steps, when they have their own section.
  stepsTitle?: string;
  // null leaves proof out. Without a quote it shows under the results.
  proof: (Picture & { alt: string; caption?: string }) | null;
  // Only with the client's permission. null leaves the section out.
  quote: { text: string; by: string } | null;
};

export type Client = {
  name: string;
  // Filter tabs on /work are built from these.
  tags?: string[];
  // The summary is the text on the homepage card. Without a value, the cards
  // show words only.
  card?: { value?: string; label: string; summary: string };
  // A square logo on its own ground, for clients without a case study.
  logo?: Picture;
  caseStudy?: CaseStudy;
};

export const WORK: {
  heading: string[];
  intro: string;
  year: string;
  stats: Figure[];
  clients: Client[];
} = data;

export const CLIENTS = WORK.clients;

export const caseStudyHref = (client: Client) =>
  client.caseStudy ? `/work/${client.caseStudy.slug}` : undefined;

export const findCaseStudy = (slug: string) =>
  CLIENTS.find((client) => client.caseStudy?.slug === slug);
