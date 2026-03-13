"use client";

import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Mic, MicOff, Volume2, Globe, FileText, Search, Database, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Premium Voice Navigation & Audio Output Component
 * Part of the "Elite Agent" library.
 */

export const AgentVoiceControl: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [browserSupported, setBrowserSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'speechRecognition' in window)) {
      setBrowserSupported(true);
    }
  }, []);

  const handleTextToSpeech = (text: string) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const handleListen = () => {
    if (!browserSupported) {
      toast.error("Speech recognition not supported in this browser.");
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      toast.info("Listening...");
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      toast.success(`Heard: "${transcript}"`);
      
      // Auto-trigger help if they mention "help" or "agents"
      if (transcript.toLowerCase().includes('help')) {
        handleTextToSpeech("I am your AI agent. I can help you with research, extraction, and more.");
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast.error("Speech recognition failed.");
    };

    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="flex gap-2 p-2 bg-muted/30 border border-border rounded-2xl backdrop-blur-sm">
      <Button
        variant={isListening ? "primary" : "outline"}
        size="sm"
        onClick={handleListen}
        className="rounded-xl flex items-center gap-2"
      >
        {isListening ? <MicOff size={16} className="animate-pulse" /> : <Mic size={16} />}
        <span className="text-[10px] font-bold uppercase tracking-widest">{isListening ? 'Listening' : 'Voice Command'}</span>
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleTextToSpeech("Hello! I am ready to process your commands.")}
        className="rounded-xl"
      >
        <Volume2 size={16} />
      </Button>
    </div>
  );
};
