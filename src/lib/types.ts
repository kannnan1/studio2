import type { LucideIcon } from 'lucide-react';

export type Regulation = {
  id: string;
  title: string;
  source: string;
  jurisdiction: string;
  industry: string;
  documentUrl: string;
  summary: string;
  keyTakeaways: string[];
  actionItems: string[];
  bankFIRelevance: string;
  icon: LucideIcon;
  fullText: string;
};

export type FilterOption = {
  value: string;
  label: string;
};
