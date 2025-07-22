'use client';

import type { Regulation } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ExternalLink, CheckSquare } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chatbot } from './chatbot';

interface RegulationDetailsProps {
  regulation: Regulation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function RegulationDetails({
  regulation,
  open,
  onOpenChange,
}: RegulationDetailsProps) {
  if (!regulation) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0 flex flex-col">
        <SheetHeader className="p-6 pb-0">
          <SheetTitle className="text-2xl font-headline text-primary">
            {regulation.title}
          </SheetTitle>
          <SheetDescription>
            {regulation.source} - {regulation.jurisdiction}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-grow min-h-0">
        <Tabs defaultValue="summary" className="h-full flex flex-col">
          <div className="px-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="takeaways">Takeaways</TabsTrigger>
              <TabsTrigger value="chatbot">Chatbot</TabsTrigger>
            </TabsList>
          </div>
          <ScrollArea className="flex-grow">
            <div className="px-6 py-4">
              <TabsContent value="summary">
                <h3 className="text-lg font-semibold mb-2">Summary</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{regulation.summary}</p>
                <h3 className="text-lg font-semibold mt-4 mb-2">Bank/FI Relevance</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{regulation.bankFIRelevance}</p>
              </TabsContent>
              <TabsContent value="takeaways">
                 <h3 className="text-lg font-semibold mb-2">Key Takeaways</h3>
                  <ul className="space-y-2">
                    {regulation.keyTakeaways.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckSquare className="h-5 w-5 text-accent mr-3 mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                 <h3 className="text-lg font-semibold mt-6 mb-2">Action Items</h3>
                 <ul className="space-y-2">
                    {regulation.actionItems.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckSquare className="h-5 w-5 text-accent mr-3 mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
              </TabsContent>
              <TabsContent value="chatbot" className="h-full">
                <Chatbot regulationSummary={regulation.summary} regulationTitle={regulation.title} />
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>
        </div>
        <SheetFooter className="p-6 border-t bg-background">
          <Button variant="outline" asChild>
            <a href={regulation.documentUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              View Original Document
            </a>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
