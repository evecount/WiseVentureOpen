import { getVoiceSamples } from "@/lib/data";
import { columns } from "./columns";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadVoiceSampleForm } from "./_components/upload-form";

export default async function VoiceSamplesPage() {
  const data = await getVoiceSamples();

  return (
    <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Upload New Voice Sample</CardTitle>
                <CardDescription>Upload an audio file to be used as a voice sample for the bot.</CardDescription>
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
