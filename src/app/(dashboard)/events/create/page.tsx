"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { eventsService } from "@/services/eventsService"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const createEventSchema = z.object({
  name: z.string().min(3, "Event name must be at least 3 characters"),
  type: z.string().min(2, "Type is required"),
  date: z.string().min(1, "Date is required"),
  slug: z.string()
    .min(3, "Slug must be at least 3 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
})

type CreateEventForm = z.infer<typeof createEventSchema>

export default function CreateEventPage() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { register, handleSubmit, formState: { errors } } = useForm<CreateEventForm>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      type: "Wedding"
    }
  })

  const mutation = useMutation({
    mutationFn: eventsService.createEvent,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["events"] })
      // Redirect to builder
      router.push(`/builder/${data.id}`)
    },
  })

  const onSubmit = (data: CreateEventForm) => {
    mutation.mutate(data)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/events"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Event</h1>
          <p className="text-muted-foreground">Fill in the details to start building your microsite.</p>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="name">Event Name</Label>
                <Input id="name" placeholder="E.g. John & Jane's Wedding" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Event Type</Label>
                <Input id="type" placeholder="E.g. Wedding, Birthday" {...register("type")} />
                {errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Event Date</Label>
                <Input id="date" type="date" {...register("date")} />
                {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="slug">Custom URL Slug</Label>
                <div className="flex rounded-md shadow-sm">
                  <span className="inline-flex items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-muted-foreground text-sm">
                    rsvp.com/event/
                  </span>
                  <Input 
                    id="slug" 
                    className="rounded-l-none" 
                    placeholder="john-jane-2024" 
                    {...register("slug")} 
                    onChange={(e) => {
                      // Auto format slug
                      e.target.value = e.target.value.toLowerCase().replace(/\s+/g, '-')
                      register("slug").onChange(e)
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">This will be the public link guests use to RSVP.</p>
                {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <Button variant="outline" asChild>
                <Link href="/events">Cancel</Link>
              </Button>
              <Button type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? "Creating..." : "Create Event & Continue"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
