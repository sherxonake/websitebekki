import type { BackofficeStatusCopy } from "@/lib/backoffice/types";
import {
  BACKOFFICE_STATUS,
  type BackofficeStatus,
} from "@/lib/backoffice/types";

interface BackofficeStatusProps {
  copy: BackofficeStatusCopy;
  status: BackofficeStatus;
  inverse?: boolean;
}

const statusStyle = {
  [BACKOFFICE_STATUS.NOT_CONNECTED]: "border-orange/45 bg-orange/10 text-orange-dark",
  [BACKOFFICE_STATUS.AWAITING_VERIFICATION]: "border-[#b49b62]/50 bg-[#b49b62]/10 text-[#765818]",
  [BACKOFFICE_STATUS.DEMO_ONLY]: "border-line/50 bg-white/5 text-steel",
} as const satisfies Record<BackofficeStatus, string>;

const inverseStatusStyle = {
  [BACKOFFICE_STATUS.NOT_CONNECTED]: "border-orange-bright/55 bg-orange-bright/10 text-orange-bright",
  [BACKOFFICE_STATUS.AWAITING_VERIFICATION]: "border-[#e5c36f]/45 bg-[#e5c36f]/10 text-[#f0cf7f]",
  [BACKOFFICE_STATUS.DEMO_ONLY]: "border-white/20 bg-white/5 text-cream/65",
} as const satisfies Record<BackofficeStatus, string>;

export function BackofficeStatus({
  copy,
  status,
  inverse = false,
}: BackofficeStatusProps) {
  const styleMap = inverse ? inverseStatusStyle : statusStyle;

  return (
    <span
      className={`inline-flex min-h-7 items-center gap-2 border px-2.5 font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] ${styleMap[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {getStatusLabel(copy, status)}
    </span>
  );
}

export function getStatusLabel(
  copy: BackofficeStatusCopy,
  status: BackofficeStatus,
): string {
  const label = {
    [BACKOFFICE_STATUS.NOT_CONNECTED]: copy.notConnected,
    [BACKOFFICE_STATUS.AWAITING_VERIFICATION]: copy.awaitingVerification,
    [BACKOFFICE_STATUS.DEMO_ONLY]: copy.demoOnly,
  } as const satisfies Record<BackofficeStatus, string>;

  return label[status];
}
