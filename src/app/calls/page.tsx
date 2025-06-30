import { getCalls } from "@/lib/data";
import { columns } from "./columns";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CallsPage() {
  const data = await getCalls();

  return (
    <Card>
        <CardHeader>
            <CardTitle>All Calls</CardTitle>
            <CardDescription>A complete log of all outbound calls made by the voicebot.</CardDescription>
        </CardHeader>
        <CardContent>
            <DataTable columns={columns} data={data} filterColumn="phoneNumber" />
        </CardContent>
    </Card>
  );
}
