"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UploadCloud, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_AUDIO_TYPES = ["audio/mpeg", "audio/wav", "audio/mp3", "audio/x-wav"];

const formSchema = z.object({
  audioFile: z
    .any()
    .refine((files) => files?.length == 1, "Audio file is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_AUDIO_TYPES.includes(files?.[0]?.type),
      ".mp3 and .wav files are accepted."
    ),
});

export function UploadVoiceSampleForm() {
    const [isUploading, setIsUploading] = useState(false);
    const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      audioFile: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // This is where you would handle the file upload to a server.
    // For this prototype, we'll just simulate it.
    setIsUploading(true);
    console.log("Uploading voice sample:", values.audioFile[0]);
    setTimeout(() => {
        setIsUploading(false);
        form.reset();
        // By calling form.reset(), we also clear the file input, which is good practice.
        // We need to manually clear the file input value in the DOM for some browsers.
        const fileInput = document.querySelector('input[name="audioFile"]') as HTMLInputElement;
        if (fileInput) fileInput.value = "";
        
        toast({
            title: "Upload Successful (Prototype)",
            description: "Your voice sample has been submitted for processing.",
        });
        // In a real app, you would re-fetch the list of samples here.
        console.log("Upload successful!");
    }, 2000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="audioFile"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Voice Sample File</FormLabel>
              <FormControl>
                <Input 
                    type="file" 
                    accept={ACCEPTED_AUDIO_TYPES.join(",")}
                    onChange={(e) => field.onChange(e.target.files)}
                    disabled={isUploading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isUploading}>
            {isUploading ? (
              <>
                <LoaderCircle className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <UploadCloud />
                Upload Sample
              </>
            )}
        </Button>
      </form>
    </Form>
  );
}
