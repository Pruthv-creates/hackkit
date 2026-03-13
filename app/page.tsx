import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RazorpayButton } from "@/components/ui/RazorpayButton";
import { AIChat } from "@/components/ui/AIChat";
import { AgentVoiceControl } from "@/components/ui/AgentVoiceControl";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col items-center justify-center text-center space-y-8 mb-24">
          <div className="flex flex-col items-center gap-4">
             <AgentVoiceControl />
             <h1 className="text-h1 font-heading tracking-heading leading-heading">
               Hackathon <span className="text-primary drop-shadow-sm">Starter Kit</span>
             </h1>
          </div>
          <p className="text-h3 font-body leading-body tracking-body text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A premium collection of components to help you build and scale your next big idea in record time.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="rounded-full px-8">Get Started</Button>
            <Button variant="outline" size="lg" className="rounded-full px-8">View Docs</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <Card className="p-6 space-y-4">
            <h3 className="text-h3 font-heading tracking-heading leading-heading">UI Components</h3>
            <p className="text-base font-body leading-body tracking-body text-muted-foreground">Atomic components like buttons, inputs, and modals with smooth animations.</p>
            <div className="flex flex-wrap gap-2 pt-4">
              <Button size="sm" className="rounded-lg">Primary</Button>
              <Button variant="secondary" size="sm" className="rounded-lg">Secondary</Button>
            </div>
          </Card>

          <Card className="p-6 space-y-4 shadow-xl border-primary/20 bg-primary/5">
            <h3 className="text-h3 font-heading tracking-heading leading-heading">AI Agent Hub</h3>
            <p className="text-base font-action leading-body tracking-body text-muted-foreground">Automated agents for research, extraction, and synthesis.</p>
            <div className="pt-2">
              <AIChat />
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="text-h3 font-heading tracking-heading leading-heading">Global Payments</h3>
            <p className="text-base font-body leading-body tracking-body text-muted-foreground">Secure Razorpay integration for international and local payments.</p>
            <div className="pt-4">
              <RazorpayButton amount={499} name="Purchase Kit" />
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
