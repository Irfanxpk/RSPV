"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Users, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts"

const mockData = {
  attendanceData: [
    { name: "Attending", value: 120, fill: "hsl(var(--primary))" },
    { name: "Declined", value: 15, fill: "hsl(var(--destructive))" },
    { name: "Pending", value: 35, fill: "hsl(var(--muted-foreground))" }
  ],
  mealData: [
    { name: "Chicken", value: 65, fill: "#8b5cf6" },
    { name: "Beef", value: 40, fill: "#ef4444" },
    { name: "Vegetarian", value: 10, fill: "#10b981" },
    { name: "Vegan", value: 5, fill: "#f59e0b" },
  ],
  responses: [
    { id: 1, name: "Alice Johnson", attending: "Yes", guests: 1, meal: "Chicken", submitted: "2 hrs ago" },
    { id: 2, name: "Bob Smith", attending: "No", guests: 0, meal: "-", submitted: "4 hrs ago" },
    { id: 3, name: "Charlie Davis", attending: "Yes", guests: 2, meal: "Beef", submitted: "1 day ago" },
    { id: 4, name: "Diana Prince", attending: "Yes", guests: 0, meal: "Vegetarian", submitted: "2 days ago" },
  ]
}

export default function AnalyticsPage({ params }: { params: { eventId: string } }) {
  const handleExportCsv = () => {
    alert("CSV Export functionality would trigger here.")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/events`}><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics & Responses</h1>
            <p className="text-muted-foreground">Track engagement and manage guest details.</p>
          </div>
        </div>
        <Button variant="outline" onClick={handleExportCsv}>
          <Download className="mr-2 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Expected Guests</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120</div>
            <p className="text-xs text-muted-foreground">+32 additional plus ones</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">of invited responded "Yes"</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Declined</CardTitle>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">guests cannot make it</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
         <Card>
           <CardHeader>
             <CardTitle>Attendance Status</CardTitle>
           </CardHeader>
           <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockData.attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {mockData.attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
           </CardContent>
         </Card>

         <Card>
           <CardHeader>
             <CardTitle>Meal Preferences</CardTitle>
           </CardHeader>
           <CardContent className="h-[300px] flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={mockData.mealData}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {mockData.mealData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.fill} />
                   ))}
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
           </CardContent>
         </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Responses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-auto">
             <table className="w-full text-sm text-left">
               <thead className="text-xs uppercase bg-muted/50 rounded-t-md">
                 <tr>
                   <th className="px-6 py-3 font-medium">Guest Name</th>
                   <th className="px-6 py-3 font-medium">Attending</th>
                   <th className="px-6 py-3 font-medium">+ Guests</th>
                   <th className="px-6 py-3 font-medium">Meal</th>
                   <th className="px-6 py-3 font-medium">Submitted</th>
                 </tr>
               </thead>
               <tbody>
                 {mockData.responses.map(row => (
                   <tr key={row.id} className="border-b last:border-0 hover:bg-muted/30">
                     <td className="px-6 py-4 font-medium">{row.name}</td>
                     <td className="px-6 py-4">
                       <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.attending === "Yes" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
                         {row.attending}
                       </span>
                     </td>
                     <td className="px-6 py-4 text-muted-foreground">{row.guests}</td>
                     <td className="px-6 py-4 text-muted-foreground">{row.meal}</td>
                     <td className="px-6 py-4 text-muted-foreground">{row.submitted}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
