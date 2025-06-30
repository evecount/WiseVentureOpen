import { getLeads } from "@/lib/data";
import { columns } from "./columns";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function LeadsPage() {
  const data = await getLeads();

  return (
     <Card>
        <CardHeader>
            <CardTitle>Partner Leads</CardTitle>
            <CardDescription>A list of all potential partners generated from bot outreach.</CardDescription>
        </CardHeader>
        <CardContent>
            <DataTable columns={columns} data={data} filterColumn="phoneNumber" />
        </CardContent>
    </Card>
  );
}
