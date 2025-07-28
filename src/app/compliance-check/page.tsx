'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { REGULATIONS_DATA } from '@/lib/data';
import type { Regulation } from '@/lib/types';
import { Loader2, UploadCloud, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import { checkPolicyAlignment, type CheckPolicyAlignmentOutput } from '@/ai/flows/check-policy-alignment';


export default function ComplianceCheckPage() {
  const [policyText, setPolicyText] = useState('');
  const [selectedRegulationId, setSelectedRegulationId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CheckPolicyAlignmentOutput | null>(null);
  const [fileName, setFileName] = useState('');
  const { toast } = useToast();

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

  const selectedRegulation = REGULATIONS_DATA.find(reg => reg.id === selectedRegulationId);

  const handleSubmit = async () => {
    if (!policyText || !selectedRegulation) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please upload a policy document and select a regulation.',
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await checkPolicyAlignment({
        policyText,
        regulationText: selectedRegulation.fullText,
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
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">
          Compliance Alignment Check
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Upload your internal policies to see how they align with key regulations.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>1. Upload Your Policy</CardTitle>
            <CardDescription>
              Select a plain text (.txt) file of your policy or procedure.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="policy-upload">Policy Document</Label>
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
            </div>
            <div className="space-y-2">
              <Label>Policy Text (Preview)</Label>
              <Textarea
                value={policyText}
                readOnly
                placeholder="Upload a file to see a preview of its content here."
                className="h-48 resize-none bg-muted"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Select Regulation</CardTitle>
            <CardDescription>
              Choose the regulation you want to compare your policy against.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="regulation-select">Regulation</Label>
              <Select
                value={selectedRegulationId}
                onValueChange={setSelectedRegulationId}
                disabled={isLoading}
              >
                <SelectTrigger id="regulation-select">
                  <SelectValue placeholder="Select a regulation..." />
                </SelectTrigger>
                <SelectContent>
                  {REGULATIONS_DATA.map((reg) => (
                    <SelectItem key={reg.id} value={reg.id}>
                      {reg.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleSubmit}
              disabled={isLoading || !policyText || !selectedRegulationId}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Alignment'
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

       {analysisResult && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Analysis Results</CardTitle>
            <CardDescription>
              Alignment summary for {fileName} against {selectedRegulation?.title}.
            </CardDescription>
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
    </div>
  );
}
