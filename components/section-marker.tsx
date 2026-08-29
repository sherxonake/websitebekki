interface SectionMarkerProps {
  index: string;
  label: string;
  inverse?: boolean;
}

export function SectionMarker({ index, label, inverse = false }: SectionMarkerProps) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${
        inverse ? "text-cream/70" : "text-steel"
      }`}
    >
      <span className={inverse ? "text-orange-bright" : "text-orange"}>{index}</span>
      <span className={`h-px w-8 ${inverse ? "bg-cream/30" : "bg-line"}`} />
      <span>{label}</span>
    </div>
  );
}
