import LogoMark from "./LogoMark";

export default function BrandLockup({
  className = "",
  logoClassName = "",
  slashColor = "#ff9900",
}: {
  className?: string;
  logoClassName?: string;
  slashColor?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`h-9 w-9 shrink-0 ${logoClassName}`} />
      <span className="font-mono text-[1.45rem] font-bold tracking-[-0.05em] text-ink sm:text-[1.635rem]">
        AWSSBG
        <span
          data-brand-slash
          className="transition-colors duration-700 ease-out"
          style={{ color: slashColor }}
        >
          /
        </span>
        BITS
      </span>
    </span>
  );
}
