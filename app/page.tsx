import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RazorpayButton } from "@/components/ui/RazorpayButton";
import { WipeToggler } from "@/components/ui/WipeToggler";
import Navbar from "@/components/layouts/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col items-center justify-center text-center space-y-8 mb-24">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-500 dark:from-white dark:to-gray-400">
            Hackathon <span className="text-blue-600">Starter Kit</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
            A premium collection of components to help you build and scale your next big idea in record time.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="rounded-full px-8">Get Started</Button>
            <Button variant="outline" size="lg" className="rounded-full px-8">View Docs</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-6 space-y-4">
            <h3 className="text-xl font-bold">UI Components</h3>
            <p className="text-gray-500">Atomic components like buttons, inputs, and modals with smooth animations.</p>
            <div className="flex flex-wrap gap-2 pt-4">
              <Button size="sm">Primary</Button>
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="outline" size="sm">Outline</Button>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="text-xl font-bold">AI Integration</h3>
            <p className="text-gray-500">Built-in wrappers for OpenAI GPT-4o with streaming support.</p>
            <div className="pt-4">
              <code className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-sm">
                generateAIResponse(prompt)
              </code>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="text-xl font-bold">Payments Ready</h3>
            <p className="text-gray-500">Accept payments instantly with our pre-configured Razorpay button.</p>
            <div className="pt-4">
              <RazorpayButton amount={499} name="Demo Plan" />
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
