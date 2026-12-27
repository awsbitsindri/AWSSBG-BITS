import { BRAND, type GlyphName } from "./PixelArt";

export type TeamMember = {
  name: string;
  role: string;
  responsibility: string;
  color: string;
  glyph: GlyphName;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Shreekant Bharti",
    role: "Team Leader",
    responsibility: "Overall coordination, decisions and task allocation.",
    color: BRAND.sun,
    glyph: "target",
  },
  {
    name: "Ashish Kumar",
    role: "Events Lead",
    responsibility: "Event planning, logistics, budget and execution.",
    color: BRAND.orange,
    glyph: "check",
  },
  {
    name: "Vaibhav Gupta",
    role: "Technical Lead",
    responsibility: "AWS sessions, workshops and technical demos.",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    name: "Bhaskar Kumar",
    role: "Outreach Lead",
    responsibility:
      "Connects with companies and communities, builds partnerships, and manages branch promotions, CR coordination, and registrations.",
    color: BRAND.lime,
    glyph: "arrow",
  },
  {
    name: "Sheela",
    role: "Program Lead",
    responsibility: "Event calendar, meeting notes and task tracking.",
    color: BRAND.violet,
    glyph: "frame",
  },
  {
    name: "Ritu",
    role: "Marketing Lead",
    responsibility:
      "Event promotion, social media campaigns and marketing strategy.",
    color: BRAND.pink,
    glyph: "spark",
  },
  {
    name: "Nikhil",
    role: "Content Lead",
    responsibility:
      "AWS Monday posts, technical blogs, captions and educational content.",
    color: BRAND.sun,
    glyph: "pen",
  },
  {
    name: "Shresth Kumar",
    role: "Graphic Design Lead",
    responsibility:
      "Posters, certificates, T-shirts, ID cards and other graphics.",
    color: BRAND.aqua,
    glyph: "bars",
  },
  {
    name: "Shivam",
    role: "Video & Creative Lead",
    responsibility: "Promotional reels, video editing and event highlights.",
    color: BRAND.coral,
    glyph: "play",
  },
];
