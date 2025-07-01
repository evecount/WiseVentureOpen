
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
                <CardDescription>To enable custom voice cloning, your project would require approval from Google Cloud. The form below demonstrates the first step in that process: uploading high-quality voice samples and providing user consent. This feature is a prototype and is not connected to a live training pipeline.</CardDescription>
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
