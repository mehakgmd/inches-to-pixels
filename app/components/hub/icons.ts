import {
  AppWindow,
  House,
  Mail,
  Printer,
  Ruler,
  ScrollText,
  ShieldCheck,
  Table as TableIcon,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { InfoKey, PageKey } from "../../lib/hubs";

/** One icon per page. Kept apart from parts.tsx so browser code can use it without loading page text. */
export const PAGE_ICONS: Record<PageKey, LucideIcon> = {
  home: House,
  software: AppWindow,
  print: Printer,
  sizes: Ruler,
  chart: TableIcon,
};

/** Icons for the information pages in the "More" menu and footer. */
export const INFO_ICONS: Record<InfoKey, LucideIcon> = {
  // Not the "Info" icon: its class name (lucide-info) is hidden by some ad blockers.
  about: UsersRound,
  contact: Mail,
  privacy: ShieldCheck,
  terms: ScrollText,
};
