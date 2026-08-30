interface ProductStageProps {
  brand: string;
  model: string;
  categoryId: string;
  categoryName: string;
  compact?: boolean;
}

const stageFamily = {
  LAUNDRY: "laundry",
  REFRIGERATION: "refrigeration",
  SCREEN: "screen",
  KITCHEN: "kitchen",
  CLIMATE: "climate",
  VACUUM: "vacuum",
  FLOOR: "floor",
  PRESSURE: "pressure",
  ACCESSORY: "accessory",
} as const;

type StageFamily = (typeof stageFamily)[keyof typeof stageFamily];

const familyByCategory: Record<string, StageFamily> = {
  "cat-laundry": stageFamily.LAUNDRY,
  "cat-refrigeration": stageFamily.REFRIGERATION,
  "cat-tv-video": stageFamily.SCREEN,
  "cat-kitchen": stageFamily.KITCHEN,
  "cat-climate": stageFamily.CLIMATE,
  "cat-air-treatment": stageFamily.CLIMATE,
  "cat-home-vacuums": stageFamily.VACUUM,
  "cat-professional-cleaning": stageFamily.FLOOR,
  "cat-floor-care": stageFamily.FLOOR,
  "cat-pressure-washers": stageFamily.PRESSURE,
  "cat-cleaning-accessories": stageFamily.ACCESSORY,
  "cat-cleaning-chemicals": stageFamily.ACCESSORY,
};

const stageTone: Record<StageFamily, string> = {
  [stageFamily.LAUNDRY]: "from-[#ebe7dd] via-[#f9f7f1] to-[#d7d3ca]",
  [stageFamily.REFRIGERATION]: "from-[#d9dde0] via-[#f7f8f5] to-[#c7ced1]",
  [stageFamily.SCREEN]: "from-[#171b1e] via-[#283034] to-[#0f1214] text-cream",
  [stageFamily.KITCHEN]: "from-[#e2ded4] via-[#fbfaf6] to-[#cbc5b9]",
  [stageFamily.CLIMATE]: "from-[#e2eef0] via-[#f8fbfa] to-[#c8dfe2]",
  [stageFamily.VACUUM]: "from-[#eadfd6] via-[#fbf7f0] to-[#d9c4b5]",
  [stageFamily.FLOOR]: "from-[#d9dfdc] via-[#f4f5f1] to-[#bbc4bf]",
  [stageFamily.PRESSURE]: "from-[#e4e0ce] via-[#faf8ec] to-[#cac3a2]",
  [stageFamily.ACCESSORY]: "from-[#eee5d8] via-[#fbf8f0] to-[#d6c5ad]",
};

export function ProductStage({
  brand,
  model,
  categoryId,
  categoryName,
  compact = false,
}: ProductStageProps) {
  const family = familyByCategory[categoryId] ?? stageFamily.ACCESSORY;
  const heightClassName = compact ? "min-h-[240px]" : "min-h-[420px] sm:min-h-[560px]";

  return (
    <div
      className={`relative isolate overflow-hidden bg-gradient-to-br ${stageTone[family]} ${heightClassName}`}
      role="img"
      aria-label={`${brand} ${model}, ${categoryName}`}
    >
      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,rgba(30,35,38,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,35,38,.08)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute left-4 top-4 z-20 flex items-center gap-2 font-mono text-[0.58rem] font-bold uppercase tracking-[0.14em] sm:left-6 sm:top-6">
        <span className="size-2 bg-orange" aria-hidden="true" />
        ZETA / DISPLAY SYSTEM
      </div>
      <span className="absolute -bottom-[0.12em] -left-[0.04em] z-0 font-display text-[clamp(6rem,22vw,17rem)] font-semibold uppercase leading-none tracking-[-0.08em] opacity-[0.055]">
        {brand.slice(0, 4)}
      </span>
      <div className="absolute inset-x-4 bottom-4 top-14 z-10 grid place-items-center sm:inset-x-8 sm:bottom-8 sm:top-20">
        {renderSilhouette(family)}
      </div>
      <div className="absolute bottom-4 right-4 z-20 max-w-[65%] text-right sm:bottom-6 sm:right-6">
        <span className="block font-mono text-[0.55rem] font-bold uppercase tracking-[0.14em] opacity-60">
          {brand}
        </span>
        <strong className="mt-1 block break-all font-display text-xl font-semibold uppercase leading-none sm:text-3xl">
          {model}
        </strong>
      </div>
      <span className="absolute right-0 top-0 h-8 w-8 border-b border-l border-current opacity-30" aria-hidden="true" />
      <span className="absolute bottom-0 left-0 h-8 w-8 border-r border-t border-current opacity-30" aria-hidden="true" />
    </div>
  );
}

function renderSilhouette(family: StageFamily) {
  if (family === stageFamily.LAUNDRY) {
    return (
      <div className="relative h-[68%] max-h-80 w-[56%] max-w-64 rounded-[0.35rem] border-[3px] border-ink bg-[#d5d7d4] shadow-[22px_28px_0_rgba(30,35,38,.10)]">
        <div className="h-[18%] border-b-2 border-ink bg-[#eff0ec] p-2"><span className="block h-2 w-8 bg-ink/70" /></div>
        <div className="absolute left-1/2 top-[56%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-ink bg-[#273137] shadow-[inset_0_0_0_12px_#9ba4a7]" />
      </div>
    );
  }

  if (family === stageFamily.REFRIGERATION) {
    return (
      <div className="relative h-[82%] max-h-[390px] w-[42%] max-w-52 border-[3px] border-ink bg-[#d8dcdd] shadow-[24px_26px_0_rgba(30,35,38,.11)]">
        <div className="absolute inset-y-0 left-1/2 w-[2px] bg-ink" />
        <span className="absolute right-[8%] top-[22%] h-[28%] w-1.5 bg-ink/80" />
        <span className="absolute left-[8%] top-[22%] h-[28%] w-1.5 bg-ink/80" />
      </div>
    );
  }

  if (family === stageFamily.SCREEN) {
    return (
      <div className="relative aspect-video w-[82%] max-w-[520px] border-[5px] border-[#07090a] bg-[radial-gradient(circle_at_65%_25%,#c53a08_0,transparent_23%),linear-gradient(135deg,#2f3e42,#0d1113)] shadow-[22px_28px_0_rgba(255,255,255,.08)]">
        <div className="absolute left-1/2 top-full h-6 w-1 -translate-x-1/2 bg-[#07090a]" />
        <div className="absolute left-1/2 top-[calc(100%+1.5rem)] h-1.5 w-24 -translate-x-1/2 bg-[#07090a]" />
      </div>
    );
  }

  if (family === stageFamily.KITCHEN) {
    return (
      <div className="relative h-[68%] max-h-80 w-[55%] max-w-64 border-[3px] border-ink bg-[#d4d0c8] shadow-[22px_26px_0_rgba(30,35,38,.10)]">
        <div className="flex h-[18%] items-center justify-end gap-2 border-b-2 border-ink bg-[#efede7] px-3">
          <span className="size-2 rounded-full bg-ink" /><span className="size-2 rounded-full bg-ink" /><span className="size-2 rounded-full bg-orange" />
        </div>
        <div className="absolute inset-x-[12%] bottom-[12%] top-[30%] border-[3px] border-ink bg-[#263035] shadow-[inset_0_0_0_8px_#7f8584]" />
        <span className="absolute bottom-[5%] left-1/2 h-1 w-[30%] -translate-x-1/2 bg-ink" />
      </div>
    );
  }

  if (family === stageFamily.CLIMATE) {
    return (
      <div className="relative h-[30%] min-h-24 w-[84%] max-w-[520px] rounded-[0.25rem_0.25rem_1.5rem_1.5rem] border-[3px] border-ink bg-[#f5f7f5] shadow-[18px_24px_0_rgba(30,35,38,.10)]">
        <span className="absolute bottom-[20%] left-[8%] right-[8%] h-2 bg-ink/80" />
        <span className="absolute right-[8%] top-[18%] size-2 rounded-full bg-orange" />
      </div>
    );
  }

  if (family === stageFamily.VACUUM) {
    return (
      <div className="relative h-[58%] max-h-72 w-[62%] max-w-72">
        <div className="absolute bottom-0 left-[20%] h-[65%] w-[58%] rounded-[42%_42%_18%_18%] border-[3px] border-ink bg-[#c9c4bb] shadow-[20px_24px_0_rgba(30,35,38,.10)]" />
        <div className="absolute bottom-[58%] left-[46%] h-[40%] w-[42%] rounded-r-full border-r-[4px] border-t-[4px] border-ink" />
        <span className="absolute bottom-[-5px] left-[23%] size-7 rounded-full border-[3px] border-ink bg-paper" />
        <span className="absolute bottom-[-5px] right-[19%] size-7 rounded-full border-[3px] border-ink bg-paper" />
      </div>
    );
  }

  if (family === stageFamily.FLOOR || family === stageFamily.PRESSURE) {
    return (
      <div className="relative h-[72%] max-h-[340px] w-[54%] max-w-64">
        <div className="absolute bottom-0 left-[12%] h-[44%] w-[76%] rounded-t-[1.5rem] border-[3px] border-ink bg-[#bec4bf] shadow-[20px_24px_0_rgba(30,35,38,.11)]" />
        <div className="absolute bottom-[38%] left-[47%] h-[50%] w-[5px] -rotate-12 bg-ink" />
        <div className="absolute bottom-[82%] left-[39%] h-3 w-[34%] -rotate-12 border-[3px] border-ink" />
        <span className="absolute bottom-[-6px] left-[14%] size-8 rounded-full border-[3px] border-ink bg-paper" />
        <span className="absolute bottom-[-6px] right-[12%] size-8 rounded-full border-[3px] border-ink bg-paper" />
      </div>
    );
  }

  return (
    <div className="relative h-[58%] max-h-72 w-[62%] max-w-72 border-[3px] border-ink bg-[#d7d0c4] shadow-[20px_24px_0_rgba(30,35,38,.11)]">
      <div className="absolute inset-x-[14%] top-[16%] h-[12%] border-2 border-ink" />
      <div className="absolute bottom-[14%] left-[14%] right-[14%] grid grid-cols-2 gap-2">
        <span className="h-12 border-2 border-ink/60" /><span className="h-12 border-2 border-ink/60" />
      </div>
    </div>
  );
}
