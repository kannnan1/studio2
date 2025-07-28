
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
import { ExternalLink, CheckSquare, FileText, MessageSquare, UploadCloud, Loader2, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chatbot } from './chatbot';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { checkPolicyAlignment, type CheckPolicyAlignmentOutput } from '@/ai/flows/check-policy-alignment';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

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
    const [policyText, setPolicyText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<CheckPolicyAlignmentOutput | null>(null);
    const [fileName, setFileName] = useState('');
    const { toast } = useToast();


  if (!regulation) {
    return null;
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPolicyText(e.target?.result as string);
          setFileName(file.name);
          setAnalysisResult(null);
        };
        reader.readAsText(file);
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a plain text (.txt) file.',
        });
      }
    }
  };

  const handleSubmit = async () => {
    if (!policyText || !regulation) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please upload a policy document.',
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await checkPolicyAlignment({
        policyText,
        regulationText: regulation.fullText,
      });
      setAnalysisResult(result);
    } catch (error) {
      console.error('Error checking policy alignment:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'An unexpected error occurred during the analysis.',
      });
    } finally {
      setIsLoading(false);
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
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="takeaways">Takeaways</TabsTrigger>
              <TabsTrigger value="chat">Chat with Regulation</TabsTrigger>
              <TabsTrigger value="compliance">Compliance Check</TabsTrigger>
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
            <TabsContent value="chat" className="h-full p-0">
               <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                  <div className="flex flex-col h-full border-r">
                    <div className="p-6 pb-2 flex-shrink-0">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Regulation Text
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">Scroll to read the full document.</p>
                    </div>
                    <ScrollArea className="flex-grow p-6 pt-0 pr-4">
                       <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                          {regulation.fullText}
                       </div>
                    </ScrollArea>
                  </div>
                  <div className="h-full p-6 flex flex-col">
                      <div className="flex-shrink-0">
                         <h3 className="text-lg font-semibold flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" />
                            Chat
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">Ask questions about the regulation text.</p>
                      </div>
                     <Chatbot regulationText={regulation.fullText} regulationTitle={regulation.title} />
                  </div>
               </div>
              </TabsContent>
              <TabsContent value="compliance" className="px-6 py-4 h-full">
                <ScrollArea className="h-full pr-6 -mr-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className='space-y-4'>
                         <div>
                            <Label htmlFor="policy-upload" className='text-lg font-semibold'>1. Upload Your Policy</Label>
                            <CardDescription>Select a plain text (.txt) file of your policy or procedure.</CardDescription>
                         </div>
                        <div className="relative">
                            <Input
                            id="policy-upload"
                            type="file"
                            accept=".txt"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            disabled={isLoading}
                            />
                            <div className="flex items-center justify-center w-full h-32 border-2 border-dashed rounded-md">
                                <div className="text-center">
                                    <UploadCloud className="mx-auto h-10 w-10 text-muted-foreground" />
                                    <p className="mt-2 text-sm text-muted-foreground">
                                    Click to upload or drag and drop
                                    </p>
                                    <p className="text-xs text-muted-foreground">Plain text (.txt) only</p>
                                </div>
                            </div>
                        </div>
                        {fileName && (
                            <div className="flex items-center justify-between p-2 mt-2 border rounded-md bg-muted">
                                <div className="flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-muted-foreground" />
                                    <span className="text-sm font-medium">{fileName}</span>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => { setPolicyText(''); setFileName(''); setAnalysisResult(null);}} disabled={isLoading}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                        <Button
                            onClick={handleSubmit}
                            disabled={isLoading || !policyText}
                            className="w-full"
                            size="lg"
                            >
                            {isLoading ? (
                                <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Analyzing...
                                </>
                            ) : (
                                '2. Analyze Alignment'
                            )}
                        </Button>
                    </div>
                     <div className="space-y-2">
                        <Label className='text-lg font-semibold'>Policy Text (Preview)</Label>
                        <Textarea
                            value={policyText}
                            readOnly
                            placeholder="Upload a file to see a preview of its content here."
                            className="h-96 resize-none bg-muted"
                        />
                    </div>
                </div>

                 {analysisResult && (
                    <Card className="mt-8">
                    <CardHeader>
                        <CardTitle className="text-xl font-headline">Analysis Results for {fileName}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                        <h3 className="text-lg font-semibold mb-2">Overall Summary</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{analysisResult.summary}</p>
                        </div>
                        <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            Areas of Alignment
                        </h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{analysisResult.alignment}</p>
                        </div>
                        <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Potential Gaps
                        </h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{analysisResult.gaps}</p>
                        </div>
                    </CardContent>
                    </Card>
                )}
                </ScrollArea>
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
