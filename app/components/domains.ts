import { BRAND, type GlyphName } from "./PixelArt";

export type Domain = {
  number: string;
  role: string;
  tag: string;
  color: string;
  glyph: GlyphName;
  glyphColor?: string;
  featured?: boolean;
  description: string;
};

export const DOMAINS: Domain[] = [
  {
    number: "01",
    role: "Team Leader",
    tag: "Vision & Direction",
    color: BRAND.sun,
    glyph: "target",
    featured: true,
    description:
      "Sets the direction for AWSSBG BITS, keeps all nine domains moving together, and makes sure every builder has room to lead.",
  },
  {
    number: "02",
    role: "Events Lead",
    tag: "Community & Experiences",
    color: BRAND.orange,
    glyph: "check",
    description:
      "Plans workshops, build weekends, and demo days from the first idea to the final check-in.",
  },
  {
    number: "03",
    role: "Technical Lead",
    tag: "Cloud & AI",
    color: BRAND.blue,
    glyph: "bolt",
    description:
      "Designs hands-on labs, reviews project architecture, and keeps our builder stack practical and current.",
  },
  {
    number: "04",
    role: "Outreach Lead",
    tag: "Partnerships",
    color: BRAND.lime,
    glyph: "arrow",
    description:
      "Connects the community with AWS, alumni, mentors, and campus clubs for collaborations and opportunities.",
  },
  {
    number: "05",
    role: "Program Lead",
    tag: "Learning Tracks",
    color: BRAND.violet,
    glyph: "frame",
    description:
      "Shapes learning tracks and cohorts so beginners can start confidently and experienced builders can go deeper.",
  },
  {
    number: "06",
    role: "Marketing Lead",
    tag: "Growth & Story",
    color: BRAND.pink,
    glyph: "spark",
    description:
      "Grows our reach across campus and online, runs campaigns, and gets the right builders into the room.",
  },
  {
    number: "07",
    role: "Content Lead",
    tag: "Editorial",
    color: BRAND.sun,
    glyph: "pen",
    description:
      "Turns what we learn and build into playbooks, recaps, and resources the whole community can reuse.",
  },
  {
    number: "08",
    role: "Graphic Design Lead",
    tag: "Visual Identity",
    color: BRAND.aqua,
    glyph: "bars",
    description:
      "Builds the visual language for every event, post, and asset — from pixel tiles to full campaign kits.",
  },
  {
    number: "09",
    role: "Video & Creative Lead",
    tag: "Motion & Story",
    color: BRAND.coral,
    glyph: "play",
    description:
      "Directs reels, aftermovies, and motion experiments that make the community feel alive.",
  },
];
