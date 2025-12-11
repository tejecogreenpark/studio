import WeeklyReport from "@/components/weekly-report";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function ReportPage() {
    return (
        <div className="container mx-auto py-8 md:py-12 px-4">
            <Card className="max-w-4xl mx-auto shadow-lg">
                <CardHeader className="text-center md:text-left">
                     <div className="mx-auto md:mx-0 bg-primary/10 p-3 rounded-full mb-4 w-fit">
                        <BarChart3 className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-3xl font-headline">Laporan Mingguan Anda</CardTitle>
                    <CardDescription>Sebuah rangkuman suasana hati Anda dan rekomendasi untuk minggu depan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <WeeklyReport />
                </CardContent>
            </Card>
        </div>
    );
}
