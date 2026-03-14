"use client";

import { useState } from "react";
import { Button, Card, RazorpayButton, AIChat, TeamChat } from "@/ui";
import { X, MessageSquare } from "lucide-react";

export default function Home() {
  const [isAIHubOpen, setIsAIHubOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col items-center justify-center text-center space-y-8 mb-24">
          <div className="flex flex-col items-center gap-4">
             <h1 className="text-h1 font-heading tracking-heading leading-heading">
               Hackathon <span className="text-primary drop-shadow-sm">Starter Kit</span>
             </h1>
          </div>
          <p className="text-h3 font-body leading-body tracking-body text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A premium collection of components to help you build and scale your next big idea in record time.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="rounded-full px-8" onClick={() => window.location.href='/docs'}>
              Explore Library
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8" onClick={() => window.location.href='/docs/ai-chat'}>
              View AI Chat
            </Button>
          </div>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 items-start`}>
          {!isAIHubOpen && (
            <Card className="p-6 space-y-4">
              <h3 className="text-h3 font-heading tracking-heading leading-heading">UI Components</h3>
              <p className="text-base font-body leading-body tracking-body text-muted-foreground">Atomic components like buttons, inputs, and modals with smooth animations.</p>
              <div className="flex flex-wrap gap-2 pt-4">
                <Button size="sm" className="rounded-lg">Primary</Button>
                <Button variant="secondary" size="sm" className="rounded-lg">Secondary</Button>
              </div>
            </Card>
          )}

          <Card 
            className={`p-6 transition-all duration-500 overflow-hidden ${isAIHubOpen ? 'md:col-span-3 shadow-2xl border-primary/40 bg-background/50 backdrop-blur-sm' : 'space-y-4 shadow-xl border-primary/20 bg-primary/5 cursor-pointer hover:border-primary/40 hover:-translate-y-1'}`}
            onClick={!isAIHubOpen ? () => setIsAIHubOpen(true) : undefined}
          >
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <h3 className="text-h3 font-heading tracking-heading leading-heading">AI Agent Hub</h3>
                <p className="text-base font-body leading-body tracking-body text-muted-foreground">Automated agents for research, extraction, and synthesis.</p>
              </div>
              {isAIHubOpen && (
                <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setIsAIHubOpen(false); }} className="p-1 h-8 w-8 rounded-full hover:bg-muted shrink-0">
                  <X size={16} />
                </Button>
              )}
            </div>
            
            {!isAIHubOpen && (
              <div className="pt-4">
                <Button size="sm" variant="outline" className="rounded-lg pointer-events-none w-full border-primary/20 text-primary hover:bg-primary/10">
                  Launch AI Hub
                </Button>
              </div>
            )}

            {isAIHubOpen && (
              <div className="pt-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <AIChat />
              </div>
            )}
          </Card>

          {!isAIHubOpen && (
            <Card className="p-6 space-y-4">
              <h3 className="text-h3 font-heading tracking-heading leading-heading">Global Payments</h3>
              <p className="text-base font-body leading-body tracking-body text-muted-foreground">Secure Razorpay integration for international and local payments.</p>
              <div className="pt-4">
                <RazorpayButton amount={499} name="Purchase Kit" />
              </div>
            </Card>
          )}
        </div>

        {!isAIHubOpen && (
          <div className="mt-24 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center space-y-4">
              <h2 className="text-h2 font-heading tracking-heading leading-heading">Real-time Collaboration</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Connect with your team in real-time with group-specific chat rooms and instant notifications.
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <TeamChat />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
