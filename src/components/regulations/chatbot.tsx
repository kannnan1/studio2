'use client';

import { useState, useRef, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, User, Bot, Loader2, X } from 'lucide-react';
import { askQuestion } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface ChatbotProps {
  regulationText: string;
  regulationTitle: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function Chatbot({ regulationText, regulationTitle }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        role: 'assistant',
        content: `Hello! I'm ready to answer your questions about "${regulationTitle}". Ask me anything about the document.`,
      },
    ]);
  }, [regulationTitle]);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div');
        if (viewport) {
             viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const result = await askQuestion(input, regulationText);

        if (result.error) {
          toast({
            variant: 'destructive',
            title: 'Error',
            description: result.error,
          });
          // Remove the user's message if the API call failed
          setMessages((prev) => prev.slice(0, -1));
        } else if (result.answer) {
          const assistantMessage: Message = { role: 'assistant', content: result.answer };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
            // Handle cases where there is no error but also no answer
             toast({
                variant: 'destructive',
                title: 'Error',
                description: 'The AI did not provide a valid response. Please try again.',
            });
             setMessages((prev) => prev.slice(0, -1));
        }
    } catch (error) {
        console.error("Error in chat submission: ", error);
         toast({
            variant: 'destructive',
            title: 'Error',
            description: 'An unexpected error occurred. Please check the console for details.',
        });
        setMessages((prev) => prev.slice(0, -1));
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[65vh] md:h-[70vh]">
      <ScrollArea className="flex-grow p-4 pr-6 -ml-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot/></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-sm rounded-lg p-3',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
              {message.role === 'user' && (
                 <Avatar className="h-8 w-8">
                  <AvatarFallback><User/></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-3 justify-start">
               <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot/></AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg p-3 flex items-center space-x-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-sm">Thinking...</span>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="mt-auto p-1 pt-4">
        <form onSubmit={handleSubmit} className="flex items-start gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about this regulation..."
            className="flex-grow resize-none"
            rows={2}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
