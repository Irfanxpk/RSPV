"use client"

import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "@/services/dashboardService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CheckCircle, Clock } from "lucide-react"
import { DashboardCharts } from "@/modules/dashboard/components/DashboardCharts"

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: dashboardService.getOverview,
  })

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-muted rounded w-48 h-10"></h1>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="h-32 bg-muted rounded-lg" />
          <div className="h-32 bg-muted rounded-lg" />
          <div className="h-32 bg-muted rounded-lg" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="h-80 bg-muted rounded-lg" />
          <div className="h-80 bg-muted rounded-lg" />
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Overview</h1>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Guests</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalGuests}</div>
            <p className="text-xs text-muted-foreground">invited to all events</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <CheckCircle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.confirmed}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((data.confirmed / data.totalGuests) * 100)}% conversion rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.pending}</div>
            <p className="text-xs text-muted-foreground">awaiting response</p>
          </CardContent>
        </Card>
      </div>

      <DashboardCharts trendData={data.trendData} distributionData={data.distributionData} />

      {/* Recent Responses */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Responses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
             {data.recentResponses.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium leading-none">{item.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.time}</p>
                  </div>
                  <div className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${item.status === 'Confirmed' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'}`}>
                    {item.status}
                  </div>
                </div>
             ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
