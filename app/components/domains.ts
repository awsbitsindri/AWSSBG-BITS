import { BRAND, type GlyphName } from "./PixelArt";

export type Domain = {
  number: string;
  role: string;
  tag: string;
  color: string;
  glyph: GlyphName;
  glyphColor?: string;
  featured?: boolean;
};

export const DOMAINS: Domain[] = [
  {
    number: "01",
    role: "Team Leader",
    tag: "Vision & Direction",
    color: BRAND.sun,
    glyph: "target",
    featured: true,
  },
  {
    number: "02",
    role: "Events Lead",
    tag: "Community & Experiences",
    color: BRAND.orange,
    glyph: "check",
  },
  {
    number: "03",
    role: "Technical Lead",
    tag: "Cloud & AI",
    color: BRAND.blue,
    glyph: "bolt",
  },
  {
    number: "04",
    role: "Outreach Lead",
    tag: "Partnerships",
    color: BRAND.lime,
    glyph: "arrow",
  },
  {
    number: "05",
    role: "Program Lead",
    tag: "Learning Tracks",
    color: BRAND.violet,
    glyph: "frame",
  },
  {
    number: "06",
    role: "Marketing Lead",
    tag: "Growth & Story",
    color: BRAND.pink,
    glyph: "spark",
  },
  {
    number: "07",
    role: "Content Lead",
    tag: "Editorial",
    color: BRAND.sun,
    glyph: "pen",
  },
  {
    number: "08",
    role: "Graphic Design Lead",
    tag: "Visual Identity",
    color: BRAND.aqua,
    glyph: "bars",
  },
  {
    number: "09",
    role: "Video & Creative Lead",
    tag: "Motion & Story",
    color: BRAND.coral,
    glyph: "play",
  },
];
