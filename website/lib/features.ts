import { Search, Radio, FolderTree, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    icon: Radio,
    title: "Live Tailing",
    description: "Watch new log lines appear in real time as they're written, no manual refresh needed.",
  },
  {
    icon: Search,
    title: "Instant Search",
    description: "Find exactly what you're looking for across massive log files without any lag.",
  },
  {
    icon: FolderTree,
    title: "Folder Browsing",
    description: "Navigate your log directories directly, lazy-loaded so even huge trees stay snappy.",
  },
  {
    icon: Zap,
    title: "Built for Scale",
    description: "Virtualized rendering means opening a 500,000-line file feels the same as a tiny one.",
  },
];