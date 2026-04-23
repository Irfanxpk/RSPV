"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function SubscriptionPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Upgrade Your Plan</h1>
        <p className="text-xl text-muted-foreground">Unlock premium features and create unforgettable events.</p>
        
        <div className="inline-flex items-center px-3 py-1 mt-4 rounded-full bg-primary/10 text-primary text-sm font-medium">
          Current Plan: Free Tier (Expires in 14 days)
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {/* Free Plan */}
        <Card className="border-2 opacity-80">
          <CardHeader>
            <CardTitle className="text-2xl">Basic</CardTitle>
            <CardDescription>Perfect for small scale events</CardDescription>
            <div className="text-4xl font-bold mt-4">$0 <span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3 text-sm">
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> Up to 50 guests</li>
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> 1 microsite template</li>
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> Basic RSVP tracking</li>
              <li className="flex items-center text-muted-foreground"><Check className="mr-2 h-4 w-4 opacity-0" /> Custom domain</li>
              <li className="flex items-center text-muted-foreground"><Check className="mr-2 h-4 w-4 opacity-0" /> Advanced analytics</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>Current Plan</Button>
          </CardFooter>
        </Card>

        {/* Pro Plan */}
        <Card className="border-2 border-primary shadow-lg scale-[1.02] relative">
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 rounded-bl-lg rounded-tr-sm text-xs font-bold uppercase tracking-wider">
            Most Popular
          </div>
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Pro</CardTitle>
            <CardDescription>Everything you need for beautiful weddings</CardDescription>
            <div className="text-4xl font-bold mt-4">$15 <span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3 text-sm">
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> Unlimited guests</li>
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> All premium templates</li>
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> Custom RSVP questions</li>
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> Custom domain mapping</li>
              <li className="flex items-center"><Check className="text-primary mr-2 h-4 w-4" /> Advanced analytics & exports</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Upgrade to Pro</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
