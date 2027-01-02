import Image from "next/image";
import type { ReactNode } from "react";
import { BRAND, GlyphTile } from "./PixelArt";
import type { TeamMember } from "./team";

function InstagramIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function MailIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

function PlatformLink({
  href,
  label,
  shortLabel,
  color,
  compact = false,
  external = true,
  children,
}: {
  href: string | null;
  label: string;
  shortLabel: string;
  color: string;
  compact?: boolean;
  external?: boolean;
  children: ReactNode;
}) {
  const sizeClass = compact ? "h-8 w-8" : "h-10 w-10";

  if (!href) {
    return (
      <span
        aria-label={`${label} link coming soon`}
        title={`${label} — coming soon`}
        className={`flex ${sizeClass} cursor-default items-center justify-center text-squid opacity-60`}
        style={{ backgroundColor: color }}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-label={`${label}${external ? " (opens in a new tab)" : ""}`}
      title={label}
      draggable={false}
      className={`group/icon relative flex ${sizeClass} items-center justify-center border border-transparent text-squid transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0578ff] focus-visible:ring-offset-2 focus-visible:ring-offset-paper`}
      style={{ backgroundColor: color }}
    >
      {children}
      <span className="pointer-events-none absolute -top-5 right-0 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted opacity-0 transition-opacity duration-150 group-hover/icon:opacity-100">
        {shortLabel}
      </span>
    </a>
  );
}

export default function TeamCard({
  member,
  compact = false,
}: {
  member: TeamMember;
  compact?: boolean;
}) {
  const iconClass = compact ? "h-4 w-4" : "h-[18px] w-[18px]";

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-ink hover:bg-surface-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-surface-2">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes={
              compact
                ? "(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            draggable={false}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-blueprint ${
              compact ? "gap-2" : "gap-3"
            }`}
          >
            <GlyphTile
              color={member.color}
              glyph={member.glyph}
              size={compact ? "md" : "lg"}
              className="transition-transform duration-200 group-hover:-rotate-3"
            />
            <span
              className={`font-mono font-semibold uppercase tracking-[0.16em] text-muted ${
                compact ? "text-[9px]" : "text-[10px]"
              }`}
            >
              Photo coming soon
            </span>
          </div>
        )}
        <span
          className={`label-tag absolute ${
            compact
              ? "left-2 top-2 px-2 py-0.5 text-[9px]"
              : "left-3 top-3"
          }`}
        >
          Core team
        </span>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "p-3" : "p-5"}`}>
        <p
          className={`font-mono font-semibold uppercase tracking-[0.14em] text-muted ${
            compact ? "text-[10px]" : "text-[11px]"
          }`}
        >
          {member.role}
        </p>
        <h3
          className={`mt-1.5 font-mono font-semibold leading-tight tracking-[-0.035em] ${
            compact ? "text-base" : "text-xl"
          }`}
        >
          {member.name}
        </h3>

        <div
          className={`mt-auto flex flex-wrap items-center gap-3 border-t border-line ${
            compact ? "justify-end pt-3" : "justify-between pt-4"
          }`}
        >
          {!compact && (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Connect
            </span>
          )}
          <div className={`flex items-center ${compact ? "gap-1" : "gap-2"}`}>
            <PlatformLink
              href={member.instagram}
              label="Instagram"
              shortLabel="IG"
              color={BRAND.pink}
              compact={compact}
            >
              <InstagramIcon className={iconClass} />
            </PlatformLink>
            <PlatformLink
              href={member.linkedin}
              label="LinkedIn"
              shortLabel="in"
              color={BRAND.blue}
              compact={compact}
            >
              <LinkedInIcon className={iconClass} />
            </PlatformLink>
            <PlatformLink
              href={member.github}
              label="GitHub"
              shortLabel="Git"
              color={BRAND.violet}
              compact={compact}
            >
              <GithubIcon className={iconClass} />
            </PlatformLink>
            <PlatformLink
              href={member.email ? `mailto:${member.email}` : null}
              label="Email"
              shortLabel="@"
              color={BRAND.orange}
              compact={compact}
              external={false}
            >
              <MailIcon className={iconClass} />
            </PlatformLink>
          </div>
        </div>
      </div>
    </article>
  );
}
