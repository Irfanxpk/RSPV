"use client"

import { useBuilderStore } from "../store/builderStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Palette, Layout, Settings2, GripVertical, Eye, EyeOff } from "lucide-react"

export function BuilderSidebar() {
  const { config, updateSection, activeSectionId, setActiveSection } = useBuilderStore()

  return (
    <div className="w-80 border-r bg-card flex flex-col h-full overflow-hidden">
      <div className="flex border-b">
         <button className="flex-1 py-3 text-sm font-medium border-b-2 border-primary text-primary">
            Sections
         </button>
         <button className="flex-1 py-3 text-sm font-medium border-b-2 border-transparent text-muted-foreground hover:text-foreground">
            Theme
         </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {config.sections.map((section) => (
          <div key={section.id} className="border rounded-md bg-background overflow-hidden">
            <div 
              className={`p-3 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors ${activeSectionId === section.id ? 'bg-muted/50' : ''}`}
            >
               <div 
                 className="flex items-center flex-1"
                 onClick={() => setActiveSection(activeSectionId === section.id ? null : section.id)}
               >
                 <GripVertical className="h-4 w-4 text-muted-foreground mr-2 cursor-move" />
                 <span className="text-sm font-medium">{section.title}</span>
               </div>
               <button 
                 onClick={() => updateSection(section.id, { isVisible: !section.isVisible })}
                 className="text-muted-foreground hover:text-foreground p-1"
               >
                 {section.isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
               </button>
            </div>
            
            {activeSectionId === section.id && (
              <div className="p-3 border-t bg-muted/20 space-y-3">
                {section.type === 'hero' && (
                  <>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Title</Label>
                      <Input 
                        value={section.content.title} 
                        onChange={(e) => updateSection(section.id, { content: { ...section.content, title: e.target.value } })}
                        className="h-8 text-xs" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Subtitle</Label>
                      <Input 
                        value={section.content.subtitle} 
                        onChange={(e) => updateSection(section.id, { content: { ...section.content, subtitle: e.target.value } })}
                        className="h-8 text-xs" 
                      />
                    </div>
                  </>
                )}
                {section.type === 'story' && (
                  <div className="space-y-1.5">
                    <Label className="text-xs">Story Text</Label>
                    <textarea 
                      value={section.content.text} 
                      onChange={(e) => updateSection(section.id, { content: { ...section.content, text: e.target.value } })}
                      className="w-full h-24 rounded-md border border-input bg-transparent px-3 py-2 text-xs" 
                    />
                  </div>
                )}
                {section.type === 'venue' && (
                  <>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Venue Name</Label>
                      <Input 
                        value={section.content.name} 
                        onChange={(e) => updateSection(section.id, { content: { ...section.content, name: e.target.value } })}
                        className="h-8 text-xs" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Address</Label>
                      <Input 
                        value={section.content.address} 
                        onChange={(e) => updateSection(section.id, { content: { ...section.content, address: e.target.value } })}
                        className="h-8 text-xs" 
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}

        <Button variant="outline" className="w-full mt-4" size="sm">
           <Layout className="mr-2 h-4 w-4" /> Add Section
        </Button>
      </div>
    </div>
  )
}
