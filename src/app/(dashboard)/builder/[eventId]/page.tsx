"use client"

import { BuilderSidebar } from "@/modules/builder/components/BuilderSidebar"
import { LivePreview } from "@/modules/builder/components/LivePreview"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Save, Monitor, Smartphone, Settings } from "lucide-react"
import Link from "next/link"

export default function BuilderPage({ params }: { params: { eventId: string } }) {
  // In a real app, we would fetch the event config based on params.eventId
  // using useQuery and hydrate the builder store

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] -m-6">
      {/* Top action bar */}
      <div className="h-14 border-b bg-card flex items-center justify-between px-4 sticky top-0 z-10 shrink-0">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/events"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <div>
            <h2 className="font-semibold text-sm">Editing Microsite</h2>
            <p className="text-xs text-muted-foreground text-opacity-80">All changes saved automatically</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
           <div className="hidden md:flex border rounded-md mr-4 overflow-hidden">
             <button className="px-3 py-1.5 bg-muted/50 hover:bg-muted text-muted-foreground">
               <Smartphone className="h-4 w-4" />
             </button>
             <button className="px-3 py-1.5 hover:bg-muted text-muted-foreground">
               <Monitor className="h-4 w-4" />
             </button>
           </div>
           <Button variant="outline" size="sm" asChild>
             <Link href={`/events/${params.eventId}/rsvp-config`}>
               <Settings className="mr-2 h-4 w-4" /> RSVP Form Config
             </Link>
           </Button>
           <Button size="sm">
             <Save className="mr-2 h-4 w-4" /> Publish
           </Button>
        </div>
      </div>

      {/* Main Builder Area */}
      <div className="flex flex-1 overflow-hidden">
        <BuilderSidebar />
        <LivePreview />
      </div>
    </div>
  )
}
