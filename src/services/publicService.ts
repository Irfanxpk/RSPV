import { SiteConfig, EventSection } from "@/modules/builder/store/builderStore"

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Mock fixed data for a public event
const mockPublicConfig: SiteConfig = {
  theme: "light",
  primaryColor: "#4f46e5",
  sections: [
    {
      id: "s1",
      type: "hero",
      title: "Hero",
      isVisible: true,
      content: {
        title: "John & Jane's Wedding",
        subtitle: "We're tying the knot, and we want you there!",
        date: "2024-08-15",
        imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1600"
      }
    },
    {
      id: "s2",
      type: "story",
      title: "Story",
      isVisible: true,
      content: {
        text: "It all started 5 years ago when we crossed paths at a small coffee shop in downtown. What started as a simple \"hello\" turned into hours of conversation, endless laughs, and a love we never saw coming. From spontaneous road trips to navigating life's ups and downs together, every moment has led us to this beautiful next chapter. We cannot wait to celebrate our love story with the people who mean the most to us."
      }
    },
    {
      id: "s3",
      type: "venue",
      title: "Venue",
      isVisible: true,
      content: {
        name: "Grand Horizon Estate",
        address: "742 Evergreen Terrace, Springfield",
      }
    }
  ]
}

export const publicService = {
  getEventBySlug: async (slug: string) => {
    await delay(1000)
    // Pretend we found it
    return {
      id: "e123",
      slug,
      config: mockPublicConfig
    }
  },
  submitRsvp: async (eventId: string, data: any) => {
    await delay(1500)
    return { success: true }
  }
}
