import { BRAND, type GlyphName } from "./PixelArt";

// Entries without a value show a "Details coming soon" placeholder in the
// Contact Us section. Add a value + href to make a card clickable.
export type ContactChannel = {
  label: string;
  description: string;
  value: string | null;
  href?: string;
  color: string;
  glyph: GlyphName;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "Email",
    description: "For collaborations, speaker invites, and general queries.",
    value: "awsbitsindri@gmail.com",
    href: "mailto:awsbitsindri@gmail.com",
    color: BRAND.orange,
    glyph: "pen",
  },
  {
    label: "Instagram",
    description: "Event drops, recaps, and behind-the-scenes from the crew.",
    value: "@awsbits",
    href: "https://www.instagram.com/awsbits/",
    color: BRAND.pink,
    glyph: "spark",
  },
  {
    label: "LinkedIn",
    description: "Updates, partner shout-outs, and builder stories.",
    value: "AWS SBG at BIT Sindri",
    href: "https://www.linkedin.com/company/aws-student-builder-group-at-bit-sindri/",
    color: BRAND.blue,
    glyph: "frame",
  },
  {
    label: "GitHub",
    description: "Open-source projects, workshop repos, and community code.",
    value: "github.com/awsbitsindri",
    href: "https://github.com/awsbitsindri",
    color: BRAND.lime,
    glyph: "bolt",
  },
];
