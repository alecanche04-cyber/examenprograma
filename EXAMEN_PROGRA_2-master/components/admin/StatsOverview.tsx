import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, CheckCircle2, MoreHorizontal } from "lucide-react";

export default function StatsOverview() {
  const stats = [
    {
      title: "Total Listings",
      value: "24",
      icon: <Building2 className="h-6 w-6 text-[#006655]" />,
      iconBg: "bg-[#EEF6F6]",
    },
    {
      title: "Active Properties",
      value: "18",
      icon: <CheckCircle2 className="h-6 w-6 text-white" />,
      iconBg: "bg-[#006655]",
    },
    {
      title: "Pending Sale",
      value: "4",
      icon: <MoreHorizontal className="h-6 w-6 text-white" />,
      iconBg: "bg-[#F37335]", // Orange for pending as seen in screenshot
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-8">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-[#5C706D]">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-full ${stat.iconBg}`}>
              {stat.icon}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#19322F]">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
