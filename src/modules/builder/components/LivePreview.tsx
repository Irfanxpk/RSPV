"use client"

import { useBuilderStore } from "../store/builderStore"

export function LivePreview() {
  const { config } = useBuilderStore()
  
  return (
    <div className="flex-1 bg-muted/30 p-8 flex justify-center overflow-y-auto">
      <div 
        className="w-full max-w-[375px] bg-background shadow-2xl rounded-[2rem] border-8 border-card overflow-hidden h-[800px] flex flex-col transition-all duration-300"
        style={{ '--theme-primary': config.primaryColor } as React.CSSProperties}
      >
         <div className="h-6 bg-card flex justify-center items-center">
            <div className="w-16 h-1 rounded-full bg-muted-foreground/30"></div>
         </div>
         <div className="flex-1 overflow-y-auto bg-background">
           {config.sections.filter(s => s.isVisible).map(section => (
             <div key={section.id} className="relative">
               {section.type === 'hero' && (
                 <div className="relative h-[400px] flex flex-col items-center justify-center text-center p-6 text-white"
                      style={{ backgroundImage: `url(${section.content.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                   <div className="absolute inset-0 bg-black/40"></div>
                   <div className="relative z-10 space-y-4">
                     <h1 className="text-4xl font-serif">{section.content.title}</h1>
                     <p className="text-lg opacity-90">{section.content.subtitle}</p>
                     <div className="px-4 py-2 border border-white/50 rounded-full text-sm inline-block backdrop-blur-md">
                        {section.content.date}
                     </div>
                   </div>
                 </div>
               )}
               {section.type === 'story' && (
                 <div className="py-12 px-6 text-center">
                   <h2 className="text-2xl font-serif mb-6 text-foreground">Our Story</h2>
                   <p className="text-muted-foreground text-sm leading-relaxed">{section.content.text}</p>
                 </div>
               )}
               {section.type === 'venue' && (
                 <div className="py-12 px-6 text-center bg-muted/30 w-full flex flex-col items-center">
                   <h2 className="text-2xl font-serif mb-6 text-foreground">Venue</h2>
                   <h3 className="font-medium">{section.content.name}</h3>
                   <p className="text-sm text-muted-foreground mt-2">{section.content.address}</p>
                   <div className="w-full h-32 bg-card border mt-6 rounded-md flex items-center justify-center text-xs text-muted-foreground">
                      Map Preview
                   </div>
                 </div>
               )}
             </div>
           ))}
         </div>
      </div>
    </div>
  )
}
