import { getVoiceSamples } from "@/lib/data";
import { columns } from "./columns";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadVoiceSampleForm } from "./_components/upload-form";
import { TtsGenerator } from "./_components/tts-generator";

export default async function VoiceSamplesPage() {
  const data = await getVoiceSamples();

  return (
    <div className="flex flex-col gap-6">
        <TtsGenerator />
        <Card>
            <CardHeader>
                <CardTitle>Upload Custom Voice Sample</CardTitle>
                <CardDescription>Upload an audio file to train a custom voice clone for the bot. (This feature is a prototype and not connected to a live service).</CardDescription>
            </CardHeader>
            <CardContent>
                <UploadVoiceSampleForm />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Uploaded Voice Samples</CardTitle>
                <CardDescription>A list of all uploaded voice samples.</CardDescription>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={data} filterColumn="fileName" />
            </CardContent>
        </Card>
    </div>
  );
}
