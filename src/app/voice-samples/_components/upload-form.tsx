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
import { UploadCloud } from "lucide-react";
import { useState } from "react";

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
    console.log(values);
    setTimeout(() => {
        setIsUploading(false);
        form.reset();
        // Here you would typically re-fetch the list of samples.
        // For now, we can just log a success message.
        console.log("Upload successful!");
        // In a real app, you would use a toast notification here.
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
            {isUploading ? "Uploading..." : "Upload Sample"}
            {!isUploading && <UploadCloud className="ml-2 h-4 w-4" />}
        </Button>
      </form>
    </Form>
  );
}
