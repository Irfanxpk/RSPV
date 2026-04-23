const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const dashboardService = {
  getOverview: async () => {
    await delay(800)
    return {
      totalGuests: 245,
      confirmed: 156,
      pending: 42,
      declined: 47,
      trendData: [
        { name: "Mon", rsvps: 10 },
        { name: "Tue", rsvps: 15 },
        { name: "Wed", rsvps: 8 },
        { name: "Thu", rsvps: 23 },
        { name: "Fri", rsvps: 40 },
        { name: "Sat", rsvps: 55 },
        { name: "Sun", rsvps: 12 },
      ],
      distributionData: [
        { name: "Confirmed", value: 156, fill: "hsl(var(--primary))" },
        { name: "Pending", value: 42, fill: "hsl(var(--muted-foreground))" },
        { name: "Declined", value: 47, fill: "hsl(var(--destructive))" },
      ],
      recentResponses: [
        { id: 1, name: "Alice Johnson", status: "Confirmed", time: "2 hours ago" },
        { id: 2, name: "Bob Smith", status: "Declined", time: "4 hours ago" },
        { id: 3, name: "Charlie Davis", status: "Confirmed", time: "5 hours ago" },
      ]
    }
  }
}
