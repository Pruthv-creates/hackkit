"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Terminal, 
  Copy, 
  Check, 
  Rocket, 
  Search, 
  PlusCircle, 
  Stethoscope, 
  RefreshCw, 
  Download, 
  Layout, 
  MessageSquare, 
  Mic, 
  Code2, 
  Database, 
  Sparkles, 
  ArrowDown, 
  Plus, 
  Monitor, 
  Cpu, 
  Zap,
  X,
  Cloud,
  FileText,
  ShieldCheck,
  CreditCard,
  ChevronRight,
  Github
} from "lucide-react";
import { Button, Card, RazorpayButton, AIChat } from "@/ui";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const [isAIHubOpen, setIsAIHubOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  const copyToClipboard = () => {
    const text = `npx create-hackkit-app my-app
cd my-app
npx hackkit marketplace
npx hackkit add team-chat
npx hackkit add ai-chat`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTerminal = () => {
    terminalRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden font-body">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[30rem] h-[30rem] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center space-y-8 mb-24"
        >
          <div className="flex flex-col items-center gap-4">
             <h1 className="text-6xl md:text-7xl font-heading tracking-tighter leading-tight">
               Build Fast. <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">Hack Faster.</span>
             </h1>
          </div>
          <p className="text-xl md:text-2xl font-body leading-relaxed text-zinc-400 max-w-3xl mx-auto">
            Not just a component library. HackKit is a <span className="text-white font-medium">developer framework</span> with a CLI ecosystem that installs production-ready full-stack features directly into your codebase.
          </p>
          <div className="flex items-center gap-4 bg-zinc-900/50 px-4 py-2 rounded-full border border-zinc-800 animate-in fade-in slide-in-from-bottom-2 duration-1000">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-mono text-zinc-400">Live on NPM:</span>
            <a href="https://www.npmjs.com/package/create-hackkit-app" target="_blank" className="text-xs font-mono text-primary hover:underline">create-hackkit-app@0.0.2</a>
            <span className="text-zinc-700">|</span>
            <a href="https://www.npmjs.com/package/hackkit" target="_blank" className="text-xs font-mono text-primary hover:underline">hackkit@0.0.1</a>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-primary hover:bg-primary/90 text-black font-bold" onClick={scrollToTerminal}>
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-10 h-14 text-lg border-zinc-800 hover:bg-zinc-900 text-white" onClick={() => window.open('https://github.com/Pruthv-creates/hackathon-starter-kit', '_blank')}>
              <Github size={20} className="mr-2" /> GitHub
            </Button>
            <Button variant="ghost" size="lg" className="rounded-full px-10 h-14 text-lg text-zinc-400 hover:text-white hover:bg-zinc-900" onClick={() => window.location.href='/docs'}>
              View Docs
            </Button>
          </div>
        </motion.div>

        {/* SECTION 1: CLI Installation Hero */}
        <section ref={terminalRef} className="mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full max-w-3xl mx-auto"
          >
            <h2 className="text-2xl font-bold mb-6 text-center text-zinc-300">Install HackKit in seconds</h2>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden shadow-2xl">
                {/* macOS Header */}
                <div className="bg-zinc-900/50 px-4 py-3 flex items-center justify-between border-b border-zinc-800">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="text-xs text-zinc-500 font-mono">zsh — hackkit</div>
                  <button onClick={copyToClipboard} className="text-zinc-500 hover:text-primary transition-colors">
                    {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
                  </button>
                </div>
                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm sm:text-base leading-relaxed overflow-x-auto">
                  <div className="flex gap-3 mb-2">
                    <span className="text-primary">➜</span>
                    <span className="text-emerald-400">npx create-hackkit-app my-app</span>
                  </div>
                  <div className="flex gap-3 mb-4">
                    <span className="text-primary">➜</span>
                    <span className="text-emerald-400">cd my-app</span>
                  </div>
                  <div className="flex gap-3 mb-2">
                    <span className="text-primary">➜</span>
                    <span className="text-emerald-400">npx hackkit marketplace</span>
                  </div>
                  <div className="flex gap-3 mb-2">
                    <span className="text-primary">➜</span>
                    <span className="text-emerald-400">npx hackkit add team-chat</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-primary">➜</span>
                    <span className="text-emerald-400">npx hackkit add ai-chat</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div> section
        </section>

        {/* Existing Feature Grid - Integrated */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {!isAIHubOpen && (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}>
                <Card className="p-8 space-y-5 bg-zinc-900/30 border-zinc-800 hover:border-primary/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Layout size={24} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold">UI Components</h3>
                  <p className="text-zinc-400 font-body">Atomic components like buttons, inputs, and modals with smooth animations designed for speed.</p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    <Button size="sm" className="rounded-lg bg-primary hover:bg-primary/90 text-black font-bold">Primary</Button>
                    <Button variant="outline" size="sm" className="rounded-lg border-zinc-800">Secondary</Button>
                  </div>
                </Card>
              </motion.div>
            )}

            <motion.div 
              layout
              className={`transition-all duration-700 ease-in-out ${isAIHubOpen ? 'md:col-span-3' : 'md:col-span-1'}`}
            >
              <Card 
                className={`p-8 bg-zinc-900/30 border-zinc-800 transition-all ${isAIHubOpen ? 'shadow-2xl border-primary/40 bg-background/50 backdrop-blur-md' : 'shadow-xl cursor-pointer hover:border-primary/40 hover:-translate-y-1'}`}
                onClick={!isAIHubOpen ? () => setIsAIHubOpen(true) : undefined}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Sparkles size={24} />
                    </div>
                    <h3 className="text-2xl font-heading font-bold">AI Agent Hub</h3>
                    <p className="text-zinc-400 font-body">Automated agents for research, extraction, and synthesis. Integrated seamlessly with the CLI.</p>
                  </div>
                  {isAIHubOpen && (
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setIsAIHubOpen(false); }} className="p-2 h-10 w-10 rounded-full hover:bg-zinc-800 shrink-0">
                      <X size={20} />
                    </Button>
                  )}
                </div>
                
                {!isAIHubOpen && (
                  <div className="pt-6">
                    <Button size="sm" variant="outline" className="rounded-xl w-full border-primary/20 text-primary hover:bg-primary/10 font-bold">
                      Launch AI Hub Preview
                    </Button>
                  </div>
                )}

                <AnimatePresence>
                  {isAIHubOpen && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-10"
                    >
                      <AIChat />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>

            {!isAIHubOpen && (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }}>
                <Card className="p-8 space-y-5 bg-zinc-900/30 border-zinc-800 hover:border-primary/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <CreditCard size={24} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold">Global Payments</h3>
                  <p className="text-zinc-400 font-body">Secure Razorpay integration for international and local payments. Source code available via CLI.</p>
                  <div className="pt-4">
                    <RazorpayButton amount={499} name="Purchase Kit" />
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </section>

        {/* SECTION 2: Developer Workflow Visualization */}
        <section className="mb-48 text-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-heading font-bold">Built for Developer Velocity</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">The fastest way to go from idea to a production-scale application.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-[40%] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0"></div>
              
              {[
                { icon: <PlusCircle size={24} />, title: "Create Project", color: "bg-blue-500/20 text-blue-400", desc: "Run create-hackkit-app to generate a Next.js project preconfigured for HackKit." },
                { icon: <Search size={24} />, title: "Browse Modules", color: "bg-emerald-500/20 text-emerald-400", desc: "Explore the ecosystem with hackkit marketplace to find exactly what you need." },
                { icon: <Download size={24} />, title: "Install Features", color: "bg-primary/20 text-primary", desc: "Install production-ready modules like chat, AI tools, and payments instantly." },
                { icon: <Zap size={24} />, title: "Build Product", color: "bg-orange-500/20 text-orange-400", desc: "Combine modules to build your hackathon project or startup MVP in record time." }
              ].map((step, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="relative z-10 flex flex-col items-center space-y-4 p-6 rounded-2xl bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm"
                >
                  <div className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center`}>
                    {step.icon}
                  </div>
                  <h4 className="text-lg font-bold">{step.title}</h4>
                  <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* SECTION 3: CLI Commands Grid */}
        <section className="mb-48">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-4">
              <h2 className="text-4xl font-heading font-bold">Command Center</h2>
              <p className="text-zinc-400">Manage your entire stack from the terminal.</p>
            </div>
            <div className="px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-mono font-bold">
              v0.0.2 Stable
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { cmd: "create-hackkit-app", desc: "Generate a new preconfigured Next.js project.", icon: <Plus size={18} /> },
              { cmd: "hackkit marketplace", desc: "Browse all available modules and features.", icon: <Search size={18} /> },
              { cmd: "hackkit add <module>", desc: "Install source code and dependencies.", icon: <Download size={18} /> },
              { cmd: "hackkit doctor", desc: "Verify project environment and health.", icon: <Stethoscope size={18} /> },
              { cmd: "hackkit inspect <id>", desc: "View module architecture and requirements.", icon: <Search size={18} /> },
              { cmd: "hackkit upgrade", desc: "Update modules to their latest stable version.", icon: <RefreshCw size={18} /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all flex items-start gap-4"
              >
                <div className="mt-1 text-primary">{item.icon}</div>
                <div className="space-y-2">
                  <code className="text-emerald-400 font-mono text-sm leading-none">npx {item.cmd}</code>
                  <p className="text-sm text-zinc-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 4: Module Ecosystem Showcase */}
        <section className="mb-48">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-heading font-bold">Powerful Modules</h2>
            <p className="text-zinc-400">Production-grade features, source-code included.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: "team-chat", name: "TeamChat", icon: <MessageSquare />, desc: "Realtime messaging with Supabase channels." },
              { id: "collaborative-editor", name: "Collaborative Editor", icon: <FileText />, desc: "Google Docs style operational transformation." },
              { id: "ai-chat", name: "AIChat", icon: <Sparkles />, desc: "Full LLM interface with file and voice support." },
              { id: "pdf-processor", name: "PDF Processor", icon: <FileText />, desc: "Autonomous text extraction and synthesis." },
              { id: "scraper-service", name: "ScraperService", icon: <Database />, desc: "High-performance Python scraping cluster." },
              { id: "voice-comms", name: "VoiceComms", icon: <Mic />, desc: "P2P Mesh networking for crystal-clear audio." }
            ].map((module, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full flex flex-col bg-zinc-900/30 border-zinc-800 hover:border-primary/30 transition-all group overflow-hidden">
                  <div className="mb-6 w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    {module.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{module.name}</h4>
                  <p className="text-sm text-zinc-500 mb-6 flex-grow">{module.desc}</p>
                  <div className="space-y-4">
                    <div className="p-3 rounded-lg bg-black/50 border border-zinc-800 font-mono text-xs text-zinc-400">
                      npx hackkit add {module.id}
                    </div>
                    <Button variant="ghost" size="sm" className="w-full text-zinc-400 group-hover:text-primary p-0 h-auto font-bold flex gap-2">
                       Explore Module <ChevronRight size={14} />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 5: Architecture Diagram */}
        <section className="mb-48">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl font-heading font-bold leading-tight">Elite Platform <span className="text-primary italic">Architecture</span></h2>
                <div className="space-y-6">
                  {[
                    { title: "CLI First", desc: "A unified terminal experience to manage your lifecycle." },
                    { title: "Cloud Registry", desc: "Real-time sync with our global module catalog." },
                    { title: "Source-Code Delivery", desc: "We don't hide code in node_modules. We install raw source code directly into your /src folder." },
                    { title: "Full Customization", desc: "Modify, extend, and own the features you install." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Check size={12} />
                      </div>
                      <div>
                        <h5 className="font-bold">{item.title}</h5>
                        <p className="text-sm text-zinc-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                 {/* Visual Diagram */}
                 <div className="flex flex-col items-center gap-8">
                    <div className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-primary gap-3 shadow-xl">
                      <Terminal size={20} /> <span className="font-mono text-sm">CLI Environment</span>
                    </div>
                    <ArrowDown className="text-primary/20" />
                    <div className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 gap-3 shadow-xl">
                      <Cloud size={20} /> <span className="font-mono text-sm">Remote Registry</span>
                    </div>
                    <ArrowDown className="text-primary/20" />
                    <div className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 gap-3 shadow-xl">
                      <Code2 size={20} /> <span className="font-mono text-sm">Module Templates</span>
                    </div>
                    <ArrowDown className="text-primary/20" />
                    <div className="w-full p-6 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-white gap-3 shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                      <Rocket size={24} /> <span className="font-bold">Your Next.js App</span>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 6: Call To Action */}
        <section className="mb-32">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="p-16 rounded-[2.5rem] bg-zinc-900/50 border border-zinc-800 text-center space-y-10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            <div className="space-y-4">
              <h2 className="text-5xl font-heading font-bold tracking-tight">Ready to build faster?</h2>
              <p className="text-xl text-zinc-400">Install HackKit today and dominate the next hackathon.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Button size="lg" className="rounded-full px-12 h-16 text-xl bg-primary hover:bg-primary/90 text-black font-bold shadow-2xl shadow-primary/20" onClick={scrollToTerminal}>
                 Get Started
               </Button>
               <Button variant="outline" size="lg" className="rounded-full px-12 h-16 text-xl border-zinc-800 hover:bg-zinc-900 text-white font-medium flex items-center gap-3" onClick={() => window.open('https://github.com/Pruthv-creates/hackathon-starter-kit', '_blank')}>
                 <Github size={24} /> Star on GitHub
               </Button>
            </div>
            <div className="pt-10 flex items-center justify-center gap-12 text-zinc-600 text-sm font-medium">
               <div className="flex items-center gap-2 tracking-widest uppercase"><ShieldCheck size={16} /> Production-Ready</div>
               <div className="flex items-center gap-2 tracking-widest uppercase"><Monitor size={16} /> Cross-Platform</div>
               <div className="flex items-center gap-2 tracking-widest uppercase"><Cpu size={16} /> Open Source</div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-zinc-900 flex justify-between items-center text-zinc-500 text-sm">
           <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary"><Rocket size={16}/></div>
             <span className="font-bold text-zinc-200">HackKit</span>
           </div>
           <div className="flex flex-col items-end gap-2">
             <Link href="/contact" className="hover:text-primary transition-colors">Contact the Creators</Link>
             <div>© 2026 Developed by Pruthv. Built for elite hackers.</div>
           </div>
        </footer>

      </div>
    </main>
  );
}
