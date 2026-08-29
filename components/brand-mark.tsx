import Link from "next/link";

interface BrandMarkProps {
  inverse?: boolean;
}

export function BrandMark({ inverse = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 font-display text-[1.65rem] font-bold leading-none tracking-[-0.045em] ${
        inverse ? "text-cream" : "text-ink"
      }`}
      aria-label="ZETA.UZ — на главную"
    >
      <span className="relative grid size-7 place-items-center overflow-hidden border border-current">
        <span className="absolute h-px w-10 rotate-[-42deg] bg-current transition-transform duration-300 group-hover:rotate-[-48deg]" />
        <span className="font-body text-[8px] font-extrabold tracking-normal">Z</span>
      </span>
      <span>ZETA.UZ</span>
    </Link>
  );
}
