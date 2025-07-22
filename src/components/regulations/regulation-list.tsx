'use client';

import type { Regulation } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface RegulationListProps {
  regulations: Regulation[];
  onSelectRegulation: (regulation: Regulation) => void;
}

export default function RegulationList({
  regulations,
  onSelectRegulation,
}: RegulationListProps) {
  if (regulations.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold">No Regulations Found</h2>
        <p className="text-muted-foreground mt-2">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {regulations.map((regulation) => (
        <Card
          key={regulation.id}
          className="flex flex-col hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onSelectRegulation(regulation)}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg font-headline pr-4">
                {regulation.title}
              </CardTitle>
              <div className="p-2 bg-primary/10 rounded-md text-primary">
                <regulation.icon className="h-6 w-6" />
              </div>
            </div>
            <CardDescription>{regulation.source}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground line-clamp-3">
              {regulation.summary}
            </p>
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <Badge variant="secondary">{regulation.jurisdiction}</Badge>
            <Badge variant="secondary">{regulation.industry}</Badge>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
