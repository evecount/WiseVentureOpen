
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CalendarLoading() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
        </CardHeader>
      </Card>
      <div className="space-y-6">
        {[...Array(2)].map((_, i) => (
            <Card key={i}>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    {[...Array(3)].map((_, j) => (
                        <div key={j} className="flex items-center justify-between p-3">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col items-center gap-1">
                                    <Skeleton className="h-5 w-16" />
                                    <Skeleton className="h-3 w-8" />
                                </div>
                                <Skeleton className="h-10 w-[2px]" />
                                <div>
                                    <Skeleton className="h-5 w-40 mb-2" />
                                    <Skeleton className="h-4 w-32" />
                                </div>
                            </div>
                            <Skeleton className="h-8 w-8 rounded-full" />
                        </div>
                    ))}
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
