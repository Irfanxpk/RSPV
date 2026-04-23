"use client"

import { useQuery } from "@tanstack/react-query"
import { publicService } from "@/services/publicService"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PublicEventPage({ params }: { params: { slug: string } }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["publicEvent", params.slug],
    queryFn: () => publicService.getEventBySlug(params.slug)
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center">
           <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mb-4" />
           <p className="text-muted-foreground font-medium">Loading event details...</p>
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Event Not Found</h1>
        <p className="text-muted-foreground mb-8">The event you are looking for does not exist or has been removed.</p>
      </div>
    )
  }

  const { config } = data

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans" style={{ '--theme-primary': config.primaryColor } as React.CSSProperties}>
      <main className="flex-1">
        {config.sections.filter(s => s.isVisible).map(section => (
          <div key={section.id} className="relative">
            {section.type === 'hero' && (
              <div 
                className="relative min-h-[70vh] flex flex-col items-center justify-center text-center p-6 text-white"
                style={{ backgroundImage: `url(${section.content.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
                  <h1 className="text-5xl md:text-7xl font-serif text-white">{section.content.title}</h1>
                  <p className="text-xl md:text-2xl opacity-90">{section.content.subtitle}</p>
                  <div className="px-6 py-3 border border-white/50 rounded-full text-lg inline-block backdrop-blur-md font-medium mt-4">
                     {section.content.date}
                  </div>
                </div>
              </div>
            )}
            {section.type === 'story' && (
              <div className="py-20 px-6 max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-serif mb-8 text-foreground">Our Story</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">{section.content.text}</p>
              </div>
            )}
            {section.type === 'venue' && (
              <div className="py-20 px-6 text-center bg-muted/30">
                <div className="max-w-3xl mx-auto flex flex-col items-center">
                  <h2 className="text-3xl md:text-4xl font-serif mb-8 text-foreground">When & Where</h2>
                  <div className="bg-card p-8 rounded-xl shadow-sm border max-w-md w-full">
                    <h3 className="text-2xl font-medium mb-2">{section.content.name}</h3>
                    <p className="text-muted-foreground text-lg">{section.content.address}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur border-t z-50 shadow-up flex justify-center">
        <Button size="lg" className="w-full max-w-md rounded-full shadow-lg" asChild>
          <Link href={`/event/${params.slug}/rsvp`}>RSVP Now</Link>
        </Button>
      </div>
      
      {/* Spacer for fixed bottom button */}
      <div className="h-24" />
    </div>
  )
}
