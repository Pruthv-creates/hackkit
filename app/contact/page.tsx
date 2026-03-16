"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Rocket } from "lucide-react";
import Link from "next/link";
import { ContactCard } from "@/components/ContactCard";

const teamMembers = [
  {
    name: "Pruthviraj Kachate",
    github: "https://github.com/Pruthv-creates",
    email: "pruthvirajkachate2005@gmail.com",
    avatar: "https://github.com/Pruthv-creates.png"
  },
  {
    name: "Shreyas Mukadam",
    github: "https://github.com/0shreyas0",
    email: "githubshreyas@gmail.com",
    avatar: "https://github.com/0shreyas0.png"
  }
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden font-body selection:bg-primary/30">
      {/* Background Orbs - Matching landing page style */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[50rem] h-[50rem] bg-primary/10 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[40rem] h-[40rem] bg-blue-500/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        {/* Navigation / Header */}
        <nav className="flex items-center justify-between mb-24">
          <Link 
            href="/" 
            className="flex items-center gap-2 group text-zinc-400 hover:text-white transition-colors"
          >
            <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors">
              <ArrowLeft size={18} />
            </div>
            <span className="font-medium">Back to Home</span>
          </Link>

          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <Rocket size={20}/>
            </div>
            <span className="font-heading font-bold text-xl tracking-tight hidden sm:block">HackKit</span>
          </Link>
        </nav>

        {/* Hero Section */}
        <div className="text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-bold mb-4 uppercase tracking-widest">
              Team
            </span>
            <h1 className="text-5xl md:text-6xl font-heading font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
              Contact the Creators
            </h1>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Meet the minds behind HackKit. We're building the future of rapid hackathon development, one module at a time.
            </p>
          </motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-32">
          {teamMembers.map((member, index) => (
            <ContactCard
              key={member.name}
              name={member.name}
              github={member.github}
              email={member.email}
              avatar={member.avatar}
            />
          ))}
        </div>

        {/* Decorative Grid Background */}
        <div className="absolute inset-0 -z-20 opacity-20 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]">
          <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        {/* Footer */}
        <footer className="py-12 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-6 text-zinc-500 text-sm">
           <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary"><Rocket size={16}/></div>
             <span className="font-bold text-zinc-200">HackKit</span>
           </div>
           <div className="text-center sm:text-right">
             © 2026 Developed by the HackKit Team. Built for elite hackers.
           </div>
        </footer>
      </div>
    </main>
  );
}
