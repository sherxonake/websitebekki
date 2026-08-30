"use client";

import { useSyncExternalStore } from "react";
import {
  getDemoLeadsServerSnapshot,
  getDemoLeadsSnapshot,
  subscribeDemoLeads,
} from "./client-store";
import type { DemoLead } from "./types";

export function useDemoLeads(): readonly DemoLead[] {
  return useSyncExternalStore(
    subscribeDemoLeads,
    getDemoLeadsSnapshot,
    getDemoLeadsServerSnapshot,
  );
}
