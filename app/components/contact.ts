import { BRAND, type GlyphName } from "./PixelArt";

// Contact details can be filled in here once available. Entries without a
// value show as "To be added" in the Contact Us section.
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
    value: null,
    color: BRAND.orange,
    glyph: "pen",
  },
  {
    label: "Instagram",
    description: "Event drops, recaps, and behind-the-scenes from the crew.",
    value: null,
    color: BRAND.pink,
    glyph: "spark",
  },
  {
    label: "LinkedIn",
    description: "Updates, partner shout-outs, and builder stories.",
    value: null,
    color: BRAND.blue,
    glyph: "frame",
  },
];
