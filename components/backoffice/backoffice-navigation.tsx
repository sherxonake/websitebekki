"use client";

import {
  Boxes,
  ChartNoAxesCombined,
  ClipboardCheck,
  LayoutDashboard,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { BackofficeNavigationItem } from "@/lib/backoffice/types";

interface BackofficeNavigationProps {
  items: readonly BackofficeNavigationItem[];
  label: string;
  onNavigate?: () => void;
}

const iconByItemId: Readonly<Record<string, LucideIcon>> = {
  overview: LayoutDashboard,
  sales: ChartNoAxesCombined,
  warehouse: Boxes,
  procurement: ShoppingCart,
  "catalog-quality": ClipboardCheck,
};

const navigationStyle = {
  active: "border-orange bg-white/[0.07] text-white",
  inactive: "border-transparent text-cream/60 hover:border-white/15 hover:bg-white/[0.04] hover:text-white",
} as const;

export function BackofficeNavigation({
  items,
  label,
  onNavigate,
}: BackofficeNavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="grid gap-1" aria-label={label}>
      {items.map((item) => {
        const Icon = iconByItemId[item.id] ?? LayoutDashboard;
        const isActive = pathname === item.href;
        const stateStyle = navigationStyle[isActive ? "active" : "inactive"];

        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`group grid min-h-12 grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 border-l-2 px-3 py-2 transition-colors ${stateStyle}`}
          >
            <Icon size={18} strokeWidth={1.45} aria-hidden="true" />
            <span className="min-w-0 font-display text-[0.98rem] uppercase tracking-[0.015em]">
              {item.label}
            </span>
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-cream/55 group-hover:text-cream/70">
              {item.code}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
