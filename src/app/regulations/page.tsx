'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  REGULATIONS_DATA,
  SOURCES,
  JURISDICTIONS,
  INDUSTRIES,
} from '@/lib/data';
import type { Regulation } from '@/lib/types';
import RegulationFilters from '@/components/regulations/regulation-filters';
import RegulationList from '@/components/regulations/regulation-list';
import RegulationDetails from '@/components/regulations/regulation-details';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function RegulationsPage() {
  const [regulations] = useState<Regulation[]>(REGULATIONS_DATA);
  const [filteredRegulations, setFilteredRegulations] =
    useState<Regulation[]>(regulations);
  const [selectedRegulation, setSelectedRegulation] = useState<Regulation | null>(
    null
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [jurisdictionFilter, setJurisdictionFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');

  useEffect(() => {
    let result = regulations;

    if (searchQuery) {
      result = result.filter((reg) =>
        reg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.summary.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sourceFilter !== 'all') {
      result = result.filter((reg) => reg.source === sourceFilter);
    }

    if (jurisdictionFilter !== 'all') {
      result = result.filter((reg) => reg.jurisdiction === jurisdictionFilter);
    }

    if (industryFilter !== 'all') {
      result = result.filter((reg) => reg.industry === industryFilter);
    }

    setFilteredRegulations(result);
  }, [searchQuery, sourceFilter, jurisdictionFilter, industryFilter, regulations]);

  const handleSelectRegulation = (regulation: Regulation) => {
    setSelectedRegulation(regulation);
  };

  const handleCloseDetails = () => {
    setSelectedRegulation(null);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <div className="flex items-center justify-between">
            <div>
                 <h1 className="text-4xl font-bold font-headline text-primary">
                    Regulations Repository
                </h1>
                <p className="text-muted-foreground mt-2 text-lg">
                    Search, filter, and explore financial regulations from around the world.
                </p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Regulation
            </Button>
        </div>
      </header>

      <RegulationFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sourceFilter={sourceFilter}
        setSourceFilter={setSourceFilter}
        jurisdictionFilter={jurisdictionFilter}
        setJurisdictionFilter={setJurisdictionFilter}
        industryFilter={industryFilter}
        setIndustryFilter={setIndustryFilter}
        sources={SOURCES}
        jurisdictions={JURISDICTIONS}
        industries={INDUSTRIES}
      />

      <RegulationList
        regulations={filteredRegulations}
        onSelectRegulation={handleSelectRegulation}
      />
      
      <RegulationDetails
        regulation={selectedRegulation}
        open={!!selectedRegulation}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            handleCloseDetails();
          }
        }}
      />
    </div>
  );
}
