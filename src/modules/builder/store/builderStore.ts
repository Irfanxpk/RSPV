import { create } from "zustand"

export interface EventSection {
  id: string
  type: "hero" | "story" | "gallery" | "schedule" | "venue"
  title: string
  isVisible: boolean
  content: any
}

export interface SiteConfig {
  theme: "light" | "dark" | "floral"
  primaryColor: string
  sections: EventSection[]
}

interface BuilderState {
  eventId: string | null
  config: SiteConfig
  activeSectionId: string | null
  setConfig: (config: SiteConfig) => void
  updateSection: (id: string, updates: Partial<EventSection>) => void
  setActiveSection: (id: string | null) => void
}

const defaultConfig: SiteConfig = {
  theme: "light",
  primaryColor: "#4f46e5",
  sections: [
    {
      id: "s1",
      type: "hero",
      title: "Hero Section",
      isVisible: true,
      content: {
        title: "John & Jane's Wedding",
        subtitle: "We are getting married!",
        date: "2024-08-15",
        imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200"
      }
    },
    {
      id: "s2",
      type: "story",
      title: "Our Story",
      isVisible: true,
      content: {
        text: "We met 5 years ago at a coffee shop and the rest is history..."
      }
    },
    {
      id: "s3",
      type: "venue",
      title: "Venue",
      isVisible: true,
      content: {
        name: "Central Park Grand Hotel",
        address: "123 Park Ave, New York, NY",
        mapUrl: ""
      }
    }
  ]
}

export const useBuilderStore = create<BuilderState>((set) => ({
  eventId: null,
  config: defaultConfig,
  activeSectionId: null,
  setConfig: (config) => set({ config }),
  updateSection: (id, updates) => set((state) => ({
     config: {
       ...state.config,
       sections: state.config.sections.map(s => s.id === id ? { ...s, ...updates } : s)
     }
  })),
  setActiveSection: (id) => set({ activeSectionId: id })
}))
