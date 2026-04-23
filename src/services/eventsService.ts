const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export interface EventType {
  id: string
  name: string
  slug: string
  date: string
  type: string
  status: "Draft" | "Published"
  guestsCount: number
}

// Mock Data
let mockEvents: EventType[] = [
  { id: "e1", name: "John & Jane Wedding", slug: "john-jane-2024", date: "2024-08-15", type: "Wedding", status: "Published", guestsCount: 150 },
  { id: "e2", name: "Tech Meetup", slug: "tech-meet-sf", date: "2024-09-02", type: "Meetup", status: "Draft", guestsCount: 0 },
]

export const eventsService = {
  getEvents: async () => {
    await delay(600)
    return [...mockEvents]
  },
  createEvent: async (data: Omit<EventType, "id" | "status" | "guestsCount">) => {
    await delay(800)
    const newEvent: EventType = {
      ...data,
      id: `e${Math.floor(Math.random() * 10000)}`,
      status: "Draft",
      guestsCount: 0
    }
    mockEvents.push(newEvent)
    return newEvent
  },
  deleteEvent: async (id: string) => {
    await delay(500)
    mockEvents = mockEvents.filter(e => e.id !== id)
    return true
  }
}
