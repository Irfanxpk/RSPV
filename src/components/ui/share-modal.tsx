"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Copy, X, QrCode } from "lucide-react"

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  url: string
}

export function ShareModal({ isOpen, onClose, url }: ShareModalProps) {
  if (!isOpen) return null

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url)
    // Could dispatch toast here
    alert("Link copied to clipboard!")
  }

  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`You are invited to our event! RSVP here: ${url}`)}`, '_blank')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-card rounded-xl shadow-lg border animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-4 border-b">
           <h3 className="text-lg font-semibold">Share Event</h3>
           <button onClick={onClose} className="rounded-full p-1 hover:bg-muted text-muted-foreground transition-colors">
              <X className="h-5 w-5" />
           </button>
        </div>
        <div className="p-6 space-y-6">
           <div className="space-y-2">
             <label className="text-sm font-medium">Public Event Link</label>
             <div className="flex space-x-2">
                <Input value={url} readOnly className="font-mono text-sm" />
                <Button variant="outline" onClick={copyToClipboard} size="icon" className="shrink-0">
                  <Copy className="h-4 w-4" />
                </Button>
             </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
             <Button variant="outline" onClick={shareWhatsApp} className="h-auto flex-col py-4 gap-2 border-green-500/20 hover:bg-green-500/10 hover:text-green-600">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-green-500"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
               WhatsApp
             </Button>
             <Button variant="outline" className="h-auto flex-col py-4 gap-2 hover:bg-primary/10 hover:text-primary hover:border-primary/20">
               <QrCode className="h-6 w-6" />
               QR Code
             </Button>
           </div>
        </div>
      </div>
    </div>
  )
}
