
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
import { Bot, User, LoaderCircle, TriangleAlert, Sparkles, Settings, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DialogueEntry, BotPersona, UserProfile } from '@/lib/types';
import { generateBotResponse } from '@/ai/flows/generate-bot-response';
import { generateSpeech } from '@/ai/flows/text-to-speech';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { getBotPersonas, getCurrentUser } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

type SimulatorDialogueEntry = Omit<DialogueEntry, 'timestamp'> & {
    audioSrc?: string;
    isGeneratingAudio?: boolean;
};

const TranscriptItem = ({
  speaker,
  text,
  audioSrc,
  isGeneratingAudio,
}: {
  speaker: 'bot' | 'user';
  text: string;
  audioSrc?: string;
  isGeneratingAudio?: boolean;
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
      {isGeneratingAudio && (
          <div className="flex items-center gap-2 mt-2 text-muted-foreground">
              <Volume2 className="h-4 w-4 animate-pulse" />
              <span className="text-xs">Generating audio...</span>
          </div>
      )}
      {audioSrc && (
          <div className="pt-2">
            <audio src={audioSrc} controls autoPlay className="w-full h-8" />
          </div>
      )}
    </div>
  </div>
);

export default function ScriptingPage() {
  const [personas, setPersonas] = useState<BotPersona[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('');
  
  const [dialogueLog, setDialogueLog] = useState<SimulatorDialogueEntry[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchData() {
        const [fetchedPersonas, fetchedUser] = await Promise.all([
            getBotPersonas(),
            getCurrentUser()
        ]);
        setPersonas(fetchedPersonas);
        setCurrentUser(fetchedUser);
        setSelectedPersonaId(fetchedUser.selectedPersonaId || fetchedPersonas[0]?.id);
    }
    fetchData();
  }, []);

  const selectedPersona = personas.find(p => p.id === selectedPersonaId);

  useEffect(() => {
    if (selectedPersona && currentUser) {
        const openingEntry: SimulatorDialogueEntry = {
            speaker: 'bot',
            text: selectedPersona.defaultOpeningScript,
            isGeneratingAudio: true
        };
        setDialogueLog([openingEntry]);
        setUserInput('');
        setError(null);

        generateSpeech({ text: selectedPersona.defaultOpeningScript, voice: currentUser.preferredVoiceAccent })
            .then(speechResult => {
                setDialogueLog([{ ...openingEntry, isGeneratingAudio: false, audioSrc: speechResult.audioDataUri }]);
            })
            .catch(e => {
                console.error("Failed to generate initial audio:", e);
                setDialogueLog([{ ...openingEntry, isGeneratingAudio: false }]);
                setError("Could not generate the initial audio for the bot's opening line.");
            });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPersona, currentUser]);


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
    if (!userInput.trim() || isLoading || !selectedPersona || !currentUser) return;

    const newUserEntry: SimulatorDialogueEntry = { speaker: 'user', text: userInput };
    const updatedLog = [...dialogueLog, newUserEntry];
    setDialogueLog(updatedLog);
    setUserInput('');
    setIsLoading(true);
    setError(null);

    try {
      const botTextResult = await generateBotResponse({ 
          dialogueLog: updatedLog, 
          personaConfig: selectedPersona.llmPromptConfig 
      });
      
      const botText = botTextResult.response;

      const botTextEntry: SimulatorDialogueEntry = { speaker: 'bot', text: botText, isGeneratingAudio: true };
      setDialogueLog(prevLog => [...prevLog, botTextEntry]);

      const speechResult = await generateSpeech({ 
          text: botText, 
          voice: currentUser.preferredVoiceAccent 
      });

      setDialogueLog(prevLog => {
        const newLog = [...prevLog];
        const targetIndex = newLog.findLastIndex(entry => entry.speaker === 'bot' && entry.isGeneratingAudio);
        if (targetIndex !== -1) {
            newLog[targetIndex] = { ...newLog[targetIndex], isGeneratingAudio: false, audioSrc: speechResult.audioDataUri };
        }
        return newLog;
      });

    } catch (e: any) {
      console.error(e);
      setError(e.message || "An unknown error occurred while generating the bot's response.");
       setDialogueLog(prevLog => prevLog.filter(entry => entry.speaker !== 'bot' || !entry.isGeneratingAudio));
    } finally {
      setIsLoading(false);
    }
  };
  
  const voiceCloningStatusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    TRAINED: "default",
    TRAINING_FAILED: "destructive",
    NOT_STARTED: "secondary",
    RECORDING_IN_PROGRESS: "secondary",
    UPLOAD_PENDING: "secondary",
    TRAINING_IN_PROGRESS: "secondary",
  };

  if (!currentUser || personas.length === 0 || !selectedPersona) {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-24 w-full" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                     <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        </div>
      )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <Card className="lg:col-span-2 flex flex-col h-[calc(100vh-5rem)]">
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5"/>
                Conversation Simulator
            </CardTitle>
            <CardDescription>
            Select a persona and type what a user would say to see how the AI responds and sounds.
            </CardDescription>
            <div className="pt-4 space-y-2">
                <Label className="text-base font-semibold">Bot Persona</Label>
                <RadioGroup
                    value={selectedPersonaId}
                    onValueChange={setSelectedPersonaId}
                    className="flex flex-wrap items-center gap-6 pt-1"
                >
                    {personas.map(p => (
                         <div className="flex items-center space-x-2" key={p.id}>
                            <RadioGroupItem value={p.id} id={p.id} />
                            <Label htmlFor={p.id} className="font-normal cursor-pointer">{p.name}</Label>
                        </div>
                    ))}
                </RadioGroup>
                <p className="text-sm text-muted-foreground pt-1">
                    {selectedPersona.description}
                </p>
            </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
            <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="space-y-4 pr-4">
                {dialogueLog.map((entry, index) => (
                    <TranscriptItem 
                        key={index} 
                        speaker={entry.speaker} 
                        text={entry.text} 
                        audioSrc={entry.audioSrc}
                        isGeneratingAudio={entry.isGeneratingAudio}
                    />
                ))}
                {isLoading && dialogueLog.slice(-1)[0]?.speaker === 'user' && (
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
                {isLoading ? <LoaderCircle className="animate-spin" /> : 'Send'}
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
                    These fields show how user-specific voice data would be managed. While custom voice cloning is a future goal (pending platform approval), the simulator currently uses the high-quality, pre-built accent selected in your profile.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="user-id">User ID</Label>
                    <Input id="user-id" disabled value={currentUser.uid} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="voice-model-id">Voice Model ID (Production)</Label>
                    <Input id="voice-model-id" disabled value={currentUser.clonedVoiceModelId || 'Not yet trained'} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="voice-accent">Preferred Pre-built Accent (Prototype)</Label>
                    <Input id="voice-accent" disabled value={currentUser.preferredVoiceAccent} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="voice-status">Cloning Status</Label>
                     <Badge variant={voiceCloningStatusVariantMap[currentUser.voiceCloningStatus] || "secondary"} className="capitalize">
                        {currentUser.voiceCloningStatus.replace(/_/g, " ")}
                    </Badge>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
