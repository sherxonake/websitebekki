import Link from "next/link";
import { defaultLocale, localePath, type Locale } from "@/i18n/config";

interface BrandMarkProps {
  inverse?: boolean;
  locale?: Locale;
  homeLabel?: string;
}

const brandColorClassName = {
  inverse: "text-cream",
  default: "text-ink",
} as const;

export function BrandMark({
  inverse = false,
  locale = defaultLocale,
  homeLabel = "ZETA.UZ — на главную",
}: BrandMarkProps) {
  const colorClassName = brandColorClassName[inverse ? "inverse" : "default"];

  return (
    <Link
      href={localePath(locale, "/")}
      className={`group inline-flex items-center gap-2.5 font-display text-[1.65rem] font-bold leading-none tracking-[-0.045em] ${colorClassName}`}
      aria-label={homeLabel}
    >
      <span className="relative grid size-7 place-items-center overflow-hidden border border-current">
        <span className="absolute h-px w-10 rotate-[-42deg] bg-current transition-transform duration-300 group-hover:rotate-[-48deg]" />
        <span className="font-body text-[8px] font-extrabold tracking-normal">Z</span>
      </span>
      <span>ZETA.UZ</span>
    </Link>
  );
}
