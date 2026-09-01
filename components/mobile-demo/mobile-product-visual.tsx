import {
  AirVent,
  CookingPot,
  Package,
  Refrigerator,
  RobotVacuum,
  SprayCan,
  Tv,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import type { MobileSafeProductDto } from "@/lib/mobile-demo/types";

interface MobileProductVisualProps {
  product: MobileSafeProductDto;
  compact?: boolean;
}

interface ProductVisualPreset {
  Icon: LucideIcon;
  tone: string;
}

const defaultVisual: ProductVisualPreset = {
  Icon: Package,
  tone: "from-[#e6dfd1] via-[#f8f5ed] to-[#d4c7b3]",
};

const productVisuals: Readonly<Record<string, ProductVisualPreset>> = {
  "cat-laundry": {
    Icon: WashingMachine,
    tone: "from-[#d7dbda] via-[#f7f5ef] to-[#bfc8c6]",
  },
  "cat-refrigeration": {
    Icon: Refrigerator,
    tone: "from-[#d6dde0] via-[#f8f8f4] to-[#bcc8ce]",
  },
  "cat-tv-video": {
    Icon: Tv,
    tone: "from-[#252d31] via-[#394449] to-[#171b1d] text-cream",
  },
  "cat-kitchen": {
    Icon: CookingPot,
    tone: "from-[#ded8cd] via-[#faf8f2] to-[#c7bba8]",
  },
  "cat-climate": {
    Icon: AirVent,
    tone: "from-[#d5e7e9] via-[#f8fbf8] to-[#bdd7da]",
  },
  "cat-air-treatment": {
    Icon: AirVent,
    tone: "from-[#d5e7e9] via-[#f8fbf8] to-[#bdd7da]",
  },
  "cat-home-vacuums": {
    Icon: RobotVacuum,
    tone: "from-[#e2d5c9] via-[#faf6ef] to-[#cdb8a5]",
  },
  "cat-professional-cleaning": {
    Icon: SprayCan,
    tone: "from-[#d6deda] via-[#f5f6f2] to-[#b5c1ba]",
  },
};

export function MobileProductVisual({
  product,
  compact = false,
}: MobileProductVisualProps) {
  const visual = productVisuals[product.categoryId] ?? defaultVisual;
  const heightClassName = compact ? "min-h-28" : "min-h-60";

  return (
    <div
      className={`relative isolate overflow-hidden bg-gradient-to-br ${visual.tone} ${heightClassName}`}
      role="img"
      aria-label={`${product.brand} ${product.model}, ${product.categoryName}`}
    >
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(30,35,38,.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,35,38,.09)_1px,transparent_1px)] [background-size:22px_22px]" />
      <span className="absolute -bottom-[0.15em] -left-[0.04em] font-display text-[5.8rem] font-semibold uppercase leading-none tracking-[-0.09em] opacity-[0.07]">
        {product.brand.slice(0, 3)}
      </span>
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid size-20 place-items-center rounded-full border border-current/20 bg-paper/65 shadow-[10px_12px_0_rgba(30,35,38,.09)] backdrop-blur-sm">
          <visual.Icon size={43} strokeWidth={1.2} aria-hidden="true" />
        </div>
      </div>
      <span className="absolute left-3 top-3 size-2 bg-orange" aria-hidden="true" />
      <span className="absolute bottom-2 right-3 max-w-[70%] break-words text-right font-mono text-[0.625rem] font-bold uppercase tracking-[0.08em] opacity-70 [overflow-wrap:anywhere]">
        {product.model}
      </span>
    </div>
  );
}
