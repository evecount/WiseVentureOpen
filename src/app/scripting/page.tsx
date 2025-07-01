
'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Bot, User, LoaderCircle, TriangleAlert, Sparkles, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DialogueEntry } from '@/lib/types';
import { generateBotResponse, type Persona } from '@/ai/flows/generate-bot-response';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const TranscriptItem = ({
  speaker,
  text,
}: {
  speaker: 'bot' | 'user';
  text: string;
}) => (
  <div
    className={cn(
      'flex items-start gap-3 rounded-lg p-3',
      speaker === 'bot' ? 'bg-muted/50' : ''
    )}
  >
    <div
      className={cn(
        'p-2 rounded-full',
        speaker === 'bot'
          ? 'bg-primary/20 text-primary'
          : 'bg-accent/20 text-accent-foreground'
      )}
    >
      {speaker === 'bot' ? (
        <Bot className="h-5 w-5" />
      ) : (
        <User className="h-5 w-5" />
      )}
    </div>
    <div className="flex-1 pt-1">
      <p className="text-sm">{text}</p>
    </div>
  </div>
);

const initialMessages: Record<Persona, string> = {
  recruiter: "Hello! This is an AI from Referru.com. I'm calling about an opportunity for your business to earn commissions by referring your audience to valuable free services. Would you be open to hearing more?",
  scheduler: "Hello! Thanks for your interest in Referru.com. I'm here to help you schedule a brief 15-minute call with one of our partnership specialists. What day works best for you to connect this week?",
  demo_scheduler: "Hi there! I saw you were interested in Referru.com. I can set up a quick 30-minute live demo with one of our product experts to show you how it all works. Would you be available sometime this week?",
};

const personaDescriptions: Record<Persona, string> = {
    recruiter: 'Goal: Introduce Referru and drive traffic to the website.',
    scheduler: 'Goal: Schedule a 15-min intro call with an interested lead.',
    demo_scheduler: 'Goal: Schedule a 30-min product demo with a warm lead.'
}

export default function ScriptingPage() {
  const [persona, setPersona] = useState<Persona>('recruiter');
  const [dialogueLog, setDialogueLog] = useState<Omit<DialogueEntry, 'timestamp'>[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDialogueLog([{
        speaker: 'bot',
        text: initialMessages[persona],
    }]);
    setUserInput('');
    setError(null);
  }, [persona]);


  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.children[0] as HTMLDivElement;
        if (viewport) {
             viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [dialogueLog]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newUserEntry: Omit<DialogueEntry, 'timestamp'> = { speaker: 'user', text: userInput };
    const updatedLog = [...dialogueLog, newUserEntry];
    setDialogueLog(updatedLog);
    setUserInput('');
    setIsLoading(true);
    setError(null);

    try {
      const result = await generateBotResponse({ dialogueLog: updatedLog, persona });
      const newBotEntry: Omit<DialogueEntry, 'timestamp'> = { speaker: 'bot', text: result.response };
      setDialogueLog((prevLog) => [...prevLog, newBotEntry]);
    } catch (e: any) {
      console.error(e);
      setError(e.message || "An unknown error occurred while generating the bot's response.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <Card className="lg:col-span-2 flex flex-col h-[calc(100vh-5rem)]">
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5"/>
                Conversation Simulator
            </CardTitle>
            <CardDescription>
            Define your bot's personality and script by having a conversation with it.
            Select a persona and type what a user would say to see how the AI responds.
            </CardDescription>
            <div className="pt-4 space-y-2">
                <Label className="text-base font-semibold">Bot Persona</Label>
                <RadioGroup
                    value={persona}
                    onValueChange={(value) => setPersona(value as Persona)}
                    className="flex flex-wrap items-center gap-6 pt-1"
                >
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="recruiter" id="recruiter" />
                        <Label htmlFor="recruiter" className="font-normal cursor-pointer">Recruiter</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="scheduler" id="scheduler" />
                        <Label htmlFor="scheduler" className="font-normal cursor-pointer">Appointment Scheduler</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="demo_scheduler" id="demo_scheduler" />
                        <Label htmlFor="demo_scheduler" className="font-normal cursor-pointer">Demo Scheduler</Label>
                    </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground pt-1">
                    {personaDescriptions[persona]}
                </p>
            </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
            <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="space-y-4 pr-4">
                {dialogueLog.map((entry, index) => (
                <TranscriptItem key={index} speaker={entry.speaker} text={entry.text} />
                ))}
                {isLoading && (
                <div className="flex items-start gap-3 rounded-lg p-3 bg-muted/50">
                        <div className="p-2 rounded-full bg-primary/20 text-primary">
                            <Bot className="h-5 w-5" />
                        </div>
                        <div className="flex-1 pt-1 flex items-center gap-2">
                            <LoaderCircle className="h-5 w-5 animate-spin" />
                            <p className="text-sm text-muted-foreground">Generating response...</p>
                        </div>
                </div>
                )}
                {error && (
                    <Alert variant="destructive">
                        <TriangleAlert className="h-4 w-4" />
                        <AlertTitle>AI Response Error</AlertTitle>
                        <AlertDescription>
                            Could not generate response. Please ensure your GOOGLE_API_KEY is set correctly.
                            <p className="font-mono text-xs mt-2 p-2 bg-destructive/20 rounded-md break-all">
                            {error}
                            </p>
                        </AlertDescription>
                    </Alert>
                )}
            </div>
            </ScrollArea>
        </CardContent>
        <CardFooter className="border-t pt-6">
            <form onSubmit={handleSubmit} className="w-full flex items-start gap-2">
            <Textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type the user's response here..."
                className="resize-none"
                rows={2}
                disabled={isLoading}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                    }
                }}
            />
            <Button type="submit" disabled={isLoading || !userInput.trim()}>
                Send
            </Button>
            </form>
        </CardFooter>
        </Card>

        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5"/>
                    Custom Voice Configuration
                </CardTitle>
                <CardDescription>
                    These parameters would be fetched from your database to use a user's specific cloned voice model in production.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="user-id">User ID</Label>
                    <Input id="user-id" disabled defaultValue="user-Abc123" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="voice-model-id">Voice Model ID</Label>
                    <Input id="voice-model-id" disabled defaultValue="projects/your-gcp-project/locations/global/models/voice-model-for-user-Abc123" />
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
