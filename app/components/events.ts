import { BRAND, type GlyphName } from "./PixelArt";

export const MEETUP_URL =
  "https://www.meetup.com/aws-sbg-at-birsa-institute-of-technology-sindri/";

export type CommunityEvent = {
  title: string;
  date: string;
  dateTime: string;
  time: string;
  mode: string;
  location: string;
  attendees: number;
  tag: string;
  href: string;
  image?: string;
  color: string;
  glyph: GlyphName;
  featured?: boolean;
  description?: string;
};

export const EVENTS: CommunityEvent[] = [
  {
    title: "AWS Student Community Day",
    date: "Coming Soon",
    dateTime: "",
    time: "Date to be announced",
    mode: "In person",
    location: "BIT Sindri, Dhanbad",
    attendees: 0,
    tag: "Flagship Event",
    href: "/about",
    color: BRAND.sun,
    glyph: "spark",
    featured: true,
    description:
      "The flagship event of AWSSBG BITS — a full day of AWS sessions, games, quizes and so much fun.",
  },
  {
    title: "AWS Treasure Trail",
    date: "Mon, Dec 21, 2026",
    dateTime: "2026-12-21T16:00:00+05:30",
    time: "4:00 PM IST",
    mode: "In person",
    location: "Admin Block, BIT Sindri",
    attendees: 53,
    tag: "Campus Challenge",
    href: `${MEETUP_URL}events/317763326/`,
    image: "/events/treasure-trail.webp",
    color: BRAND.orange,
    glyph: "target",
  },
  {
    title: "AWS Builders' Quiz",
    date: "Thu, Nov 12, 2026",
    dateTime: "2026-11-12T19:00:00+05:30",
    time: "7:00 PM IST",
    mode: "Online",
    location: "Online",
    attendees: 93,
    tag: "Quiz",
    href: `${MEETUP_URL}events/317369166/`,
    image: "/events/builders-quiz.webp",
    color: BRAND.blue,
    glyph: "spark",
  },
  {
    title: "Introduction to AWS",
    date: "Thu, Oct 29, 2026",
    dateTime: "2026-10-29T19:00:00+05:30",
    time: "7:00 PM IST",
    mode: "In person",
    location: "BIT Sindri, Dhanbad",
    attendees: 26,
    tag: "Workshop",
    href: `${MEETUP_URL}events/317172726/`,
    image: "/events/introduction-to-aws.webp",
    color: BRAND.violet,
    glyph: "frame",
  },
  {
    title: "AWS Introductory Session",
    date: "Sun, Aug 16, 2026",
    dateTime: "2026-08-16T14:00:00+05:30",
    time: "2:00 PM IST",
    mode: "In person",
    location: "BIT Sindri, Dhanbad",
    attendees: 25,
    tag: "Launch Session",
    href: `${MEETUP_URL}events/316089026/`,
    image: "/events/introductory-session.webp",
    color: BRAND.lime,
    glyph: "play",
  },
];

export const TOTAL_ATTENDEES = EVENTS.reduce(
  (total, event) => total + event.attendees,
  0,
);
