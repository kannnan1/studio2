'use client';

import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import type { FilterOption } from '@/lib/types';

interface RegulationFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sourceFilter: string;
  setSourceFilter: (source: string) => void;
  jurisdictionFilter: string;
  setJurisdictionFilter: (jurisdiction: string) => void;
  industryFilter: string;
  setIndustryFilter: (industry: string) => void;
  sources: FilterOption[];
  jurisdictions: FilterOption[];
  industries: FilterOption[];
}

export default function RegulationFilters({
  searchQuery,
  setSearchQuery,
  sourceFilter,
  setSourceFilter,
  jurisdictionFilter,
  setJurisdictionFilter,
  industryFilter,
  setIndustryFilter,
  sources,
  jurisdictions,
  industries,
}: RegulationFiltersProps) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by title or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>
      <Select value={sourceFilter} onValueChange={setSourceFilter}>
        <SelectTrigger>
          <SelectValue placeholder="Filter by source" />
        </SelectTrigger>
        <SelectContent>
          {sources.map((source) => (
            <SelectItem key={source.value} value={source.value}>
              {source.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
       <Select value={jurisdictionFilter} onValueChange={setJurisdictionFilter}>
        <SelectTrigger>
          <SelectValue placeholder="Filter by jurisdiction" />
        </SelectTrigger>
        <SelectContent>
          {jurisdictions.map((jurisdiction) => (
            <SelectItem key={jurisdiction.value} value={jurisdiction.value}>
              {jurisdiction.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
       <Select value={industryFilter} onValueChange={setIndustryFilter}>
        <SelectTrigger>
          <SelectValue placeholder="Filter by industry" />
        </SelectTrigger>
        <SelectContent>
          {industries.map((industry) => (
            <SelectItem key={industry.value} value={industry.value}>
              {industry.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
