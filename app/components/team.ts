import { BRAND, type GlyphName } from "./PixelArt";

// Add each member's photo path (e.g. "/team/shreekant-bharti.jpg"),
// Instagram URL, LinkedIn URL, GitHub URL, and email address here when ready.
// A null value shows a clear placeholder in the Team cards.
export type TeamMember = {
  name: string;
  role: string;
  photo: string | null;
  instagram: string | null;
  linkedin: string | null;
  github: string | null;
  email: string | null;
  color: string;
  glyph: GlyphName;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Shreekant Bharti",
    role: "Team Leader",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.sun,
    glyph: "target",
  },
  {
    name: "Ashish Kumar",
    role: "Events Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.orange,
    glyph: "check",
  },
  {
    name: "Vaibhav Gupta",
    role: "Technical Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    name: "Bhaskar Kumar",
    role: "Outreach Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.lime,
    glyph: "arrow",
  },
  {
    name: "Sheela",
    role: "Program Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.violet,
    glyph: "frame",
  },
  {
    name: "Ritu",
    role: "Marketing Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.pink,
    glyph: "spark",
  },
  {
    name: "Nikhil",
    role: "Content Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.sun,
    glyph: "pen",
  },
  {
    name: "Shresth Kumar",
    role: "Graphic Design Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.aqua,
    glyph: "bars",
  },
  {
    name: "Shivam",
    role: "Video & Creative Lead",
    photo: null,
    instagram: null,
    linkedin: null,
    github: null,
    email: null,
    color: BRAND.coral,
    glyph: "play",
  },
];
