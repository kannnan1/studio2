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
import { ExternalLink, CheckSquare, FileText } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chatbot } from './chatbot';
import { useState } from 'react';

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
  const [selectedText, setSelectedText] = useState('');

  if (!regulation) {
    return null;
  }

  const handleHighlight = () => {
    const text = window.getSelection()?.toString() || '';
    if (text) {
      // In a real app, you might do something more sophisticated here,
      // like storing multiple highlights. For now, we'll just show the latest.
      setSelectedText(text);
      // You could also, for example, send this to the chatbot.
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-5xl p-0 flex flex-col">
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
              <TabsTrigger value="document">Original Document</TabsTrigger>
            </TabsList>
          </div>
          <div className="flex-grow min-h-0 overflow-hidden">
            <TabsContent value="summary" className="px-6 py-4 h-full">
               <ScrollArea className="h-full pr-6 -mr-6">
                  <h3 className="text-lg font-semibold mb-2">Summary</h3>
                  <p className="text-muted-foreground whitespace-pre-wrap">{regulation.summary}</p>
                  <h3 className="text-lg font-semibold mt-4 mb-2">Bank/FI Relevance</h3>
                  <p className="text-muted-foreground whitespace-pre-wrap">{regulation.bankFIRelevance}</p>
              </ScrollArea>
            </TabsContent>
            <TabsContent value="takeaways" className="px-6 py-4 h-full">
              <ScrollArea className="h-full pr-6 -mr-6">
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
              </ScrollArea>
            </TabsContent>
            <TabsContent value="document" className="h-full p-0">
               <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                  <div className="flex flex-col h-full">
                    <div className="p-6 pb-2 flex-shrink-0">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Regulation Text
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">Select text to highlight key sections.</p>
                    </div>
                    <ScrollArea className="flex-grow p-6 pt-0" onMouseUp={handleHighlight}>
                       <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                          {regulation.fullText}
                       </div>
                    </ScrollArea>
                  </div>
                  <div className="border-l h-full p-6">
                     <Chatbot regulationText={regulation.fullText} regulationTitle={regulation.title} />
                  </div>
               </div>
              </TabsContent>
          </div>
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
