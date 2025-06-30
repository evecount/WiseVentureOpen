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
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["text/csv"];

const formSchema = z.object({
  leadsFile: z
    .any()
    .refine((files) => files?.length == 1, "A CSV file is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
      "Only .csv files are accepted."
    ),
});

export function UploadLeadsForm() {
    const [isUploading, setIsUploading] = useState(false);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          leadsFile: undefined,
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        // This is where you would handle the file upload and parsing.
        // For this prototype, we'll just simulate it.
        setIsUploading(true);
        console.log("Uploading leads file:", values.leadsFile[0]);

        setTimeout(() => {
            setIsUploading(false);
            form.reset();
            toast({
                title: "Upload Successful",
                description: "Your leads have been queued for processing.",
            });
            // In a real app, you would re-fetch the list of leads here.
            // For now, we can just log a success message.
            console.log("Leads upload successful!");
        }, 2000);
    }

    return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="leadsFile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Leads CSV File</FormLabel>
                  <FormControl>
                    <Input 
                        type="file" 
                        accept={ACCEPTED_FILE_TYPES.join(",")}
                        onChange={(e) => field.onChange(e.target.files)}
                        disabled={isUploading}
                    />
                  </FormControl>
                  <FormDescription>
                    Upload a CSV file with a 'phoneNumber' column.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isUploading}>
                {isUploading ? "Uploading..." : "Upload Leads"}
                {!isUploading && <UploadCloud className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        </Form>
    );
}
