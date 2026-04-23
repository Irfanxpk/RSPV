"use client"

import { useQuery } from "@tanstack/react-query"
import { eventsService } from "@/services/eventsService"
import { Button } from "@/components/ui/button"
import { Plus, MoreHorizontal, Globe, Calendar as CalendarIcon, Users } from "lucide-react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

export default function EventsPage() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: eventsService.getEvents,
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Events</h1>
        <Button asChild>
          <Link href="/events/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-40 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : events?.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] text-center border rounded-xl border-dashed bg-card/50">
          <CalendarIcon className="h-10 w-10 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium">No events found</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-4">You haven't created any events yet.</p>
          <Button asChild>
            <Link href="/events/create">Create your first event</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events?.map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-32 bg-primary/10 relative">
                 <div className="absolute top-4 right-4 bg-background/80 backdrop-blur text-xs font-medium px-2 py-1 rounded-md">
                    {event.status}
                 </div>
              </div>
              <CardContent className="p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg line-clamp-1">{event.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{event.type} • {event.date}</p>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="mr-1.5 h-4 w-4" />
                    {event.guestsCount} Guests
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" asChild>
                       <Link href={`/builder/${event.id}`}>Edit</Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                       <Link href={`/event/${event.slug}`} target="_blank">
                          <Globe className="h-4 w-4" />
                       </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
