"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useMutation, useQuery } from "@tanstack/react-query"
import { publicService } from "@/services/publicService"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const rsvpSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  attending: z.enum(["yes", "no"]),
  guests: z.number().min(0, "Guest count cannot be negative").max(10, "Max 10 guests allowed"),
  meal: z.string().optional(),
  dietary: z.string().optional()
})

type RsvpForm = z.infer<typeof rsvpSchema>

export default function RsvpPage({ params }: { params: { slug: string } }) {
  const [submitted, setSubmitted] = useState(false)
  
  const { data: event, isLoading } = useQuery({
    queryKey: ["publicEvent", params.slug],
    queryFn: () => publicService.getEventBySlug(params.slug)
  })

  const { register, handleSubmit, watch, formState: { errors } } = useForm<RsvpForm>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: { guests: 0 }
  })

  const attending = watch("attending")

  const mutation = useMutation({
    mutationFn: (data: RsvpForm) => publicService.submitRsvp(event?.id || "", data),
    onSuccess: () => {
      setSubmitted(true)
    }
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20">
        <div className="animate-pulse w-8 h-8 rounded-full bg-primary" />
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-muted/20 p-4">
        <Card className="max-w-md w-full text-center py-10">
           <CardContent className="space-y-4 flex flex-col items-center">
             <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
               <CheckCircle className="w-8 h-8" />
             </div>
             <h2 className="text-2xl font-bold">RSVP Received!</h2>
             <p className="text-muted-foreground">
               Thank you for letting us know! You can close this page now.
             </p>
             <Button className="mt-4" asChild>
               <Link href={`/event/${params.slug}`}>Back to Event Page</Link>
             </Button>
           </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/20 py-12 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        <Button variant="ghost" className="mb-2 -ml-4" asChild>
          <Link href={`/event/${params.slug}`}><ArrowLeft className="mr-2 h-4 w-4" /> Back to event</Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-serif">RSVP</CardTitle>
            <CardDescription>We hope you can make it!</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" {...register("name")} />
                  {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" {...register("email")} />
                  {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-3 p-4 bg-muted/30 rounded-lg border">
                <Label className="text-base font-semibold block mb-2">Will you be attending? *</Label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer border rounded-md p-3 flex-1 hover:bg-muted/50 transition-colors">
                    <input type="radio" value="yes" {...register("attending")} className="accent-primary w-4 h-4" />
                    <span>Joyfully Accept</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer border rounded-md p-3 flex-1 hover:bg-muted/50 transition-colors">
                    <input type="radio" value="no" {...register("attending")} className="accent-primary w-4 h-4" />
                    <span>Regretfully Decline</span>
                  </label>
                </div>
                {errors.attending && <p className="text-xs text-destructive">{errors.attending.message}</p>}
              </div>

              {attending === "yes" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="space-y-2">
                    <Label htmlFor="guests">Number of additional guests</Label>
                    <Input id="guests" type="number" min="0" max="10" {...register("guests", { valueAsNumber: true })} />
                    {errors.guests && <p className="text-xs text-destructive">{errors.guests.message}</p>}
                  </div>
                  
                  {/* These would normally map dynamically based on rsvp event config */}
                  <div className="space-y-4 pt-4 border-t">
                     <h4 className="font-medium">Additional Questions</h4>
                     <div className="space-y-2">
                        <Label htmlFor="meal">Meal Preference</Label>
                        <select 
                          id="meal" 
                          {...register("meal")}
                          className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                           <option value="">Select an option</option>
                           <option value="chicken">Chicken</option>
                           <option value="beef">Beef</option>
                           <option value="vegetarian">Vegetarian</option>
                           <option value="vegan">Vegan</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <Label htmlFor="dietary">Dietary Restrictions</Label>
                        <Input id="dietary" {...register("dietary")} placeholder="e.g. Peanut allergy" />
                     </div>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full h-12 text-lg" disabled={mutation.isPending}>
                {mutation.isPending ? "Submitting..." : "Send RSVP"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
