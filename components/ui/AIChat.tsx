"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Bot, User, Copy, Check, Sparkles, Mic, MicOff, 
  Volume2, VolumeX, Paperclip, Loader2, X, Image as ImageIcon, 
  FileDown, FileText, Download, Wand2, PlusSquare, Video
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Button } from './Button';
import { api } from '@/lib/api/fetcher';
import { toast } from 'sonner';
import { jsPDF } from "jspdf";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

interface Message {
  role: 'user' | 'assistant' | 'image' | 'video';
  content: string;
}

const SUGGESTED_PROMPTS = [
  "Explain the tech stack",
  "Generate logo idea",
  "Write project plan"
];

export const AIChat: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm your AI assistant. I can chat, generate images, and export files for you. What's on your mind?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [isGeneratingMedia, setIsGeneratingMedia] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [fileContext, setFileContext] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [showTools, setShowTools] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speakingMessageIndex, setSpeakingMessageIndex] = useState<number | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const speak = (text: string, force: boolean = false, index: number | null = null) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // If we're already speaking this specific message and click it again, STOP.
    if (index !== null && speakingMessageIndex === index && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setSpeakingMessageIndex(null);
      return;
    }

    if (isMuted && !force) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    
    utterance.onstart = () => {
      if (index !== null) setSpeakingMessageIndex(index);
    };
    
    utterance.onend = () => {
      setSpeakingMessageIndex(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (text?: string, forceType?: 'chat' | 'image' | 'video') => {
    const rawMessage = text || input.trim();
    
    // Check for media requests
    const isImageRequest = forceType === 'image' || 
                        rawMessage.toLowerCase().startsWith('/image') ||
                        rawMessage.toLowerCase().startsWith('generate image') ||
                        rawMessage.toLowerCase().startsWith('draw');
    
    const isVideoRequest = forceType === 'video' ||
                        rawMessage.toLowerCase().startsWith('/video') ||
                        rawMessage.toLowerCase().startsWith('generate video') ||
                        rawMessage.toLowerCase().startsWith('make a video');

    if (!rawMessage && !isImageRequest && !isVideoRequest) return;
    if (isLoading) return;

    setInput('');
    setShowTools(false);

    if (isVideoRequest) {
      let videoPrompt = rawMessage
        .replace(/^\/video\s*/i, '')
        .replace(/^generate video\b\s*/i, '')
        .replace(/^make a video\b\s*/i, '')
        .trim();
      
      if (!videoPrompt) {
        toast.error("Please provide a description for the video!");
        return;
      }
      await generateVideo(videoPrompt);
      return;
    }

    if (isImageRequest) {
      let imagePrompt = rawMessage
        .replace(/^\/image\s*/i, '')
        .replace(/^generate image\b\s*/i, '')
        .replace(/^generate an image\b\s*/i, '')
        .replace(/^draw\b\s*/i, '')
        .trim();
      
      if (!imagePrompt) {
        toast.error("Please provide a description for the image!");
        return;
      }
      
      await generateImage(imagePrompt);
      return;
    }

    setMessages(prev => [...prev, { role: 'user', content: rawMessage }]);
    setIsLoading(true);

    try {
      let promptWithContext = rawMessage;
      if (fileContext) {
        promptWithContext = `CONTEXT FROM UPLOADED FILE (${fileName}):\n${fileContext.substring(0, 8000)}\n\nUSER QUESTION: ${rawMessage}`;
      }

      const response = await api.post<{ message: string }>('/api/chat', {
        prompt: promptWithContext,
        history: messages.filter(m => m.role !== 'image').slice(-5)
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
      speak(response.message);
    } catch (error: any) {
      toast.error(error.message || "Failed to get response");
    } finally {
      setIsLoading(false);
    }
  };

  const generateImage = async (prompt: string) => {
    if (!prompt) return;
    setMessages(prev => [...prev, { role: 'user', content: `Generate image: ${prompt}` }]);
    setIsGeneratingMedia(true);
    setIsLoading(true);

    try {
      const response = await api.post<{ imageUrl: string }>('/api/image', { prompt });
      setMessages(prev => [...prev, { role: 'image', content: response.imageUrl }]);
      toast.success("Image generated!");
    } catch (error: any) {
      toast.error(error.message || "Failed to generate image");
    } finally {
      setIsGeneratingMedia(false);
      setIsLoading(false);
    }
  };

  const generateVideo = async (prompt: string) => {
    if (!prompt) return;
    setMessages(prev => [...prev, { role: 'user', content: `Generate video: ${prompt}` }]);
    setIsGeneratingMedia(true);
    setIsLoading(true);

    try {
      const response = await api.post<{ videoUrl: string }>('/api/video', { prompt });
      setMessages(prev => [...prev, { role: 'video', content: response.videoUrl }]);
      toast.success("Video generation started!");
    } catch (error: any) {
      toast.error(error.message || "Failed to generate video");
    } finally {
      setIsGeneratingMedia(false);
      setIsLoading(false);
    }
  };

  // EXPORT TOOLS
  const exportToPDF = (text: string) => {
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(text, 180);
    doc.text(splitText, 10, 10);
    doc.save("ai-export.pdf");
    toast.success("PDF Downloaded");
  };

  const exportToDocx = async (text: string) => {
    const doc = new Document({
      sections: [{
        children: [new Paragraph({ children: [new TextRun(text)] })],
      }],
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, "ai-export.docx");
    toast.success("DOCX Downloaded");
  };

  const exportToTxt = (text: string) => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    saveAs(blob, "ai-export.txt");
    toast.success("TXT Downloaded");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error("Currently only PDF files are supported");
      return;
    }

    setIsParsing(true);
    setFileName(file.name);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/pdf', { method: 'POST', body: formData });
      
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to parse");
        setFileContext(data.text);
        toast.success(`${file.name} context linked!`);
      } else {
        const text = await response.text();
        console.error("Server returned non-JSON response:", text.substring(0, 100));
        throw new Error(`Server error (${response.status}). Please check console.`);
      }
    } catch (error: any) {
      toast.error(error.message);
      setFileName(null);
    } finally {
      setIsParsing(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success("Copied!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      setInput(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="flex flex-col h-[500px] w-full bg-background/50 rounded-2xl overflow-hidden border border-border/50 shadow-inner">
      {/* File Context Indicator */}
      {fileName && (
        <div className="px-4 py-2 bg-primary/10 border-b border-primary/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-bold text-primary truncate max-w-[80%]">
            <Paperclip size={12} />
            Context: {fileName}
          </div>
          <button onClick={() => { setFileContext(null); setFileName(null); }} className="p-1 hover:bg-primary/20 rounded-full text-primary">
            <X size={12} />
          </button>
        </div>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth scrollbar-thin scrollbar-thumb-muted-foreground/20">
        {messages.map((msg, i) => (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center shadow-sm ${
                msg.role === 'user' ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'
              }`}>
                {msg.role === 'user' ? <User size={12} /> : (msg.role === 'assistant' ? <Bot size={12} /> : <Wand2 size={12} />)}
              </div>
              
              <div className="space-y-1 relative group">
                {msg.role === 'image' ? (
                  <div className="rounded-xl overflow-hidden border border-border bg-muted/50 p-2">
                    <img src={msg.content} alt="Generated AI" className="w-full h-auto rounded-lg shadow-sm" />
                    <Button variant="outline" size="sm" className="w-full mt-2 h-7 text-[10px]" onClick={() => saveAs(msg.content, 'ai-image.jpg')}>
                      <Download size={12} className="mr-2" /> Download Image
                    </Button>
                  </div>
                ) : msg.role === 'video' ? (
                  <div className="rounded-xl overflow-hidden border border-border bg-muted/50 p-2">
                    <video src={msg.content} controls className="w-full h-auto rounded-lg shadow-sm" />
                    <Button variant="outline" size="sm" className="w-full mt-2 h-7 text-[10px]" onClick={() => window.open(msg.content, '_blank')}>
                      <Download size={12} className="mr-2" /> Download Video
                    </Button>
                  </div>
                ) : (
                  <div className={`p-3 rounded-xl text-xs leading-body ${
                    msg.role === 'user' ? 'bg-primary/10 border border-primary/20 rounded-tr-none' : 'bg-muted/50 border border-border rounded-tl-none'
                  }`}>
                    <div className="prose prose-xs dark:prose-invert max-w-none break-words">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                        code({node, inline, className, children, ...props}: any) {
                          const match = /language-(\w+)/.exec(className || '')
                          return !inline && match ? (
                            <SyntaxHighlighter 
                              {...props} 
                              style={vscDarkPlus} 
                              language={match[1]} 
                              PreTag="div" 
                              className="rounded-lg bg-code-bg/80! p-3! m-0! border border-code-border text-2xs"
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                          ) : (
                            <code className={`${className} bg-primary/20 px-1 rounded text-primary font-mono`} {...props}>{children}</code>
                          )
                        }
                      }}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}
                
                {msg.role === 'assistant' && (
                  <div className="flex flex-row items-center gap-1 ml-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => copyToClipboard(msg.content, i)} 
                      className="p-1.5 hover:bg-muted rounded-md text-muted-foreground transition-colors"
                      title="Copy"
                    >
                      {copiedIndex === i ? <Check size={11} className="text-green-500" /> : <Copy size={11} />}
                    </button>
                    <button 
                      onClick={() => speak(msg.content, true, i)} 
                      className={`p-1.5 rounded-md transition-colors ${speakingMessageIndex === i ? 'bg-primary/20 text-primary' : 'hover:bg-muted text-muted-foreground'}`}
                      title={speakingMessageIndex === i ? "Stop" : "Listen"}
                    >
                      <Volume2 size={11} />
                    </button>
                    {/* EXPORT DROPUP */}
                    <div className="relative group/export">
                      <button className="p-1.5 hover:bg-muted rounded-md text-muted-foreground text-primary transition-colors">
                        <Download size={11} />
                      </button>
                      <div className="absolute left-0 bottom-full pb-2 hidden group-hover/export:block z-50 min-w-[90px]">
                        <div className="bg-popover border border-border shadow-2xl rounded-lg overflow-hidden mb-1">
                           <button onClick={() => exportToPDF(msg.content)} className="w-full px-3 py-1.5 text-[10px] text-left hover:bg-muted flex items-center gap-2 transition-colors">
                             <FileText size={10} className="text-primary" /> PDF
                           </button>
                           <button onClick={() => exportToDocx(msg.content)} className="w-full px-3 py-1.5 text-[10px] text-left hover:bg-muted flex items-center gap-2 transition-colors">
                             <FileDown size={10} className="text-primary" /> DOCX
                           </button>
                           <button onClick={() => exportToTxt(msg.content)} className="w-full px-3 py-1.5 text-[10px] text-left hover:bg-muted flex items-center gap-2 transition-colors">
                             <Download size={10} className="text-primary" /> TXT
                           </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="text-xs px-3 py-1.5 rounded-full border border-border bg-background/50 hover:bg-primary/10 hover:border-primary/30 transition-all text-muted-foreground hover:text-primary whitespace-nowrap font-action"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[85%] flex gap-2">
              <div className="mt-1 w-6 h-6 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                <Bot size={12} />
              </div>
              <div className="p-3 rounded-xl bg-muted/50 border border-border flex items-center gap-2">
                <Loader2 size={12} className="animate-spin text-primary" />
                <span className="text-[10px] text-muted-foreground italic">{isGeneratingMedia ? "Creating magic..." : "Synthesizing..."}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-border bg-muted/20 space-y-2">
        {/* TOOLBAR */}
        <AnimatePresence>
          {showTools && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="flex gap-2 pb-2 overflow-x-auto no-scrollbar">
               <button onClick={() => handleSend(input, 'image')} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all text-[10px] font-bold">
                 <Wand2 size={12} /> Image
               </button>
               <button onClick={() => handleSend(input, 'video')} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all text-[10px] font-bold">
                 <Video size={12} /> Video
               </button>
               <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all text-[10px] font-bold">
                 <Paperclip size={12} /> PDF
               </button>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2 bg-background border border-border p-1.5 rounded-xl transition-all focus-within:ring-1 focus-within:ring-primary shadow-sm">
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".pdf" />
          
          <button type="button" onClick={() => setShowTools(!showTools)} className={`p-1.5 rounded-md transition-colors ${showTools ? 'bg-primary/10 text-primary' : 'hover:bg-muted text-muted-foreground'}`}>
            <PlusSquare size={14} />
          </button>
          
          <button
            type="button"
            onClick={startListening}
            className={`p-1.5 rounded-md transition-colors ${isListening ? 'bg-red-500/10 text-red-500' : 'hover:bg-muted text-muted-foreground'}`}
            title="Dictate"
          >
            {isListening ? <MicOff size={14} className="animate-pulse" /> : <Mic size={14} />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={showTools ? "Enter prompt to generate..." : "Ask or use tools..."}
            className="flex-1 bg-transparent border-none px-2 py-1 text-xs outline-none placeholder:text-muted-foreground/60 w-full"
          />

          <Button type="submit" size="sm" variant="primary" className="rounded-lg h-8 w-8 p-0 shrink-0 shadow-md shadow-primary/20" disabled={!input.trim() || isLoading || isParsing}>
            <Send size={14} />
          </Button>
        </form>
      </div>
    </div>
  );
};
