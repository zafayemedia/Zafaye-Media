import data from "./clients.json";

// Everything on /work and /work/[slug] comes from clients.json. To add a
// client's results, fill in "tags", "card" and "caseStudy" for their entry.
// Every client with a case study is also featured on the homepage.
// A client with only a name shows as "case study coming soon", with no link.

type Figure = { value: string; label: string };
type Block = { title: string; body: string };
type Picture = { src: string; width: number; height: number };

// A creative without a "src" shows as a labelled placeholder tile.
export type StaticCreative = { label: string; src?: string; alt?: string };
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
  results: Figure[];
  // Says what the results cover, shown under them.
  resultsNote?: string;
  statics: StaticCreative[];
  videos: VideoCreative[];
  story: Block[];
  steps: Block[];
  // null leaves proof out. Without a quote it shows under the results.
  proof: (Picture & { alt: string; caption?: string }) | null;
  // Only with the client's permission. null leaves the section out.
  quote: { text: string; by: string } | null;
};

export type Client = {
  name: string;
  // Filter tabs on /work are built from these.
  tags?: string[];
  // The summary is the text on the homepage card.
  card?: Figure & { summary: string };
  // Replaces the name in the "trusted by" row.
  wallLogo?: Picture;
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
