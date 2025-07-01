
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { generateSpeech } from "@/ai/flows/text-to-speech";
import { Volume2, LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TriangleAlert } from "lucide-react";

const voices = [
    { value: "Algenib", label: "Studio - Algenib (Female, US English)" },
    { value: "Achernar", label: "Studio - Achernar (Male, US English)" },
    { value: "en-GB-Neural2-A", label: "Neural - Female (UK English)" },
    { value: "en-GB-Neural2-B", label: "Neural - Male (UK English)" },
    { value: "es-US-Neural2-A", label: "Neural - Female (US Spanish)" },
    { value: "fr-FR-Neural2-A", label: "Neural - Female (French)" },
    { value: "de-DE-Neural2-F", label: "Neural - Female (German)" },
    { value: "ja-JP-Neural2-B", label: "Neural - Female (Japanese)" },
];

const formSchema = z.object({
  text: z.string().min(10, {
    message: "Please enter at least 10 characters.",
  }).max(500, {
      message: "Text cannot be longer than 500 characters."
  }),
  voice: z.string({
    required_error: "Please select a voice.",
  }),
});

export function TtsGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "Hello! This is an AI-generated voice from Referru. I can be used to create natural-sounding outreach calls for a global audience.",
      voice: "Algenib",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    setAudioSrc(null);
    setError(null);

    try {
      const result = await generateSpeech(values);
      setAudioSrc(result.audioDataUri);
      toast({
          title: "Speech Generated!",
          description: "Your audio is ready to play.",
      })
    } catch (e: any) {
      console.error(e);
      setError(e.message || "An unknown error occurred.");
      toast({
          variant: "destructive",
          title: "Error Generating Speech",
          description: "Please check your API key and try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>AI Voice Generator</CardTitle>
            <CardDescription>
                Use AI to generate speech from text. Select a standard, high-quality voice and type your script to create an audio sample.
            </CardDescription>
        </CardHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="space-y-4">
                    <FormField
                        control={form.control}
                        name="text"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Script</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Enter the text you want to convert to speech..."
                                        className="resize-none"
                                        rows={4}
                                        {...field}
                                    />
                                 </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="voice"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Voice</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a voice model" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {voices.map((voice) => (
                                            <SelectItem key={voice.value} value={voice.value}>
                                                {voice.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     {audioSrc && (
                        <div className="pt-4">
                            <audio controls src={audioSrc} className="w-full">
                                Your browser does not support the audio element.
                            </audio>
                        </div>
                    )}
                    {error && (
                        <Alert variant="destructive">
                            <TriangleAlert className="h-4 w-4" />
                            <AlertTitle>Generation Failed</AlertTitle>
                            <AlertDescription>
                                <p className="font-mono text-xs break-all">{error}</p>
                            </AlertDescription>
                        </Alert>
                    )}
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={isGenerating}>
                        {isGenerating ? (
                            <>
                                <LoaderCircle className="animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Volume2 />
                                Generate Speech
                            </>
                        )}
                    </Button>
                </CardFooter>
            </form>
        </Form>
    </Card>
  );
}
