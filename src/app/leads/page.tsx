import { getLeads } from "@/lib/data";
import { columns } from "./columns";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadLeadsForm } from "./_components/upload-form";

export default async function LeadsPage() {
  const data = await getLeads();

  return (
    <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Upload New Leads</CardTitle>
                <CardDescription>Upload a CSV file of potential partners to begin the outreach process.</CardDescription>
            </CardHeader>
            <CardContent>
                <UploadLeadsForm />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Partner Leads</CardTitle>
                <CardDescription>A list of all potential partners generated from bot outreach.</CardDescription>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={data} filterColumn="phoneNumber" />
            </CardContent>
        </Card>
    </div>
  );
}
