"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowLeft, Plus, GripVertical, Trash2, Save } from "lucide-react"
import Link from "next/link"

interface Question {
  id: string
  type: "text" | "number" | "choice"
  label: string
  required: boolean
  options?: string[]
}

export default function RsvpConfigPage({ params }: { params: { eventId: string } }) {
  const [questions, setQuestions] = useState<Question[]>([
    { id: "q1", type: "choice", label: "Meal Preference", required: true, options: ["Chicken", "Beef", "Vegetarian", "Vegan"] },
    { id: "q2", type: "text", label: "Dietary Restrictions", required: false }
  ])

  const addQuestion = (type: "text" | "number" | "choice") => {
    setQuestions([
      ...questions, 
      { 
        id: `q${Date.now()}`, 
        type, 
        label: "New Question", 
        required: false,
        ...(type === "choice" ? { options: ["Option 1"] } : {})
      }
    ])
  }

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, ...updates } : q))
  }

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id))
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
         <div className="flex items-center space-x-4">
           <Button variant="ghost" size="icon" asChild>
             <Link href={`/builder/${params.eventId}`}><ArrowLeft className="h-5 w-5" /></Link>
           </Button>
           <div>
             <h1 className="text-3xl font-bold tracking-tight">RSVP Form Setup</h1>
             <p className="text-muted-foreground">Configure the questions guests will answer when they RSVP.</p>
           </div>
         </div>
         <Button>
           <Save className="mr-2 h-4 w-4" /> Save Changes
         </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
         <div className="md:col-span-2 space-y-4">
           {questions.map((q, index) => (
             <Card key={q.id}>
               <CardContent className="p-4 flex items-start space-x-4">
                 <div className="pt-2 cursor-move text-muted-foreground">
                   <GripVertical className="h-5 w-5" />
                 </div>
                 <div className="flex-1 space-y-4">
                   <div className="flex items-start justify-between">
                     <div className="space-y-1.5 flex-1 mr-4">
                       <Label>Question Label</Label>
                       <Input 
                         value={q.label} 
                         onChange={(e) => updateQuestion(q.id, { label: e.target.value })} 
                       />
                     </div>
                     <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => removeQuestion(q.id)}>
                        <Trash2 className="h-4 w-4" />
                     </Button>
                   </div>
                   
                   <div className="flex items-center space-x-2 text-sm">
                      <input 
                        type="checkbox" 
                        id={`req-${q.id}`} 
                        checked={q.required} 
                        onChange={(e) => updateQuestion(q.id, { required: e.target.checked })}
                        className="rounded border-input text-primary focus:ring-primary h-4 w-4"
                      />
                      <label htmlFor={`req-${q.id}`} className="font-medium cursor-pointer">Required field</label>
                   </div>

                   {q.type === "choice" && (
                     <div className="p-3 bg-muted/30 rounded-md space-y-2 mt-2">
                        <Label className="text-xs">Options</Label>
                        {q.options?.map((opt, optIdx) => (
                          <div key={optIdx} className="flex items-center space-x-2">
                             <Input 
                               value={opt} 
                               className="h-8 text-sm"
                               onChange={(e) => {
                                 const newOpts = [...(q.options || [])]
                                 newOpts[optIdx] = e.target.value
                                 updateQuestion(q.id, { options: newOpts })
                               }} 
                             />
                             <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => {
                               const newOpts = q.options?.filter((_, i) => i !== optIdx)
                               updateQuestion(q.id, { options: newOpts })
                             }}>
                               &times;
                             </Button>
                          </div>
                        ))}
                        <Button variant="outline" size="sm" className="mt-2 text-xs h-8" onClick={() => {
                            updateQuestion(q.id, { options: [...(q.options || []), `Option ${(q.options?.length || 0) + 1}`] })
                        }}>
                          <Plus className="mr-1 h-3 w-3" /> Add Option
                        </Button>
                     </div>
                   )}
                 </div>
               </CardContent>
             </Card>
           ))}
           {questions.length === 0 && (
             <div className="text-center p-8 border border-dashed rounded-lg text-muted-foreground">
                No custom questions added yet.
             </div>
           )}
         </div>

         <div>
           <Card className="sticky top-20">
             <CardHeader>
               <CardTitle className="text-lg">Add Question</CardTitle>
               <CardDescription>Drag or click to add a new question type</CardDescription>
             </CardHeader>
             <CardContent className="space-y-2">
               <Button variant="outline" className="w-full justify-start" onClick={() => addQuestion("text")}>
                 <span className="bg-primary/10 text-primary w-6 h-6 rounded flex items-center justify-center mr-2 text-xs font-bold">T</span>
                 Short Text
               </Button>
               <Button variant="outline" className="w-full justify-start" onClick={() => addQuestion("number")}>
                 <span className="bg-primary/10 text-primary w-6 h-6 rounded flex items-center justify-center mr-2 text-xs font-bold">#</span>
                 Number
               </Button>
               <Button variant="outline" className="w-full justify-start" onClick={() => addQuestion("choice")}>
                 <span className="bg-primary/10 text-primary w-6 h-6 rounded flex items-center justify-center mr-2 text-xs font-bold">≡</span>
                 Multiple Choice
               </Button>
             </CardContent>
           </Card>
         </div>
      </div>
    </div>
  )
}
