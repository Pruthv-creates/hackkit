"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Copy, Check, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Button } from './Button';
import { api } from '@/lib/api/fetcher';
import { toast } from 'sonner';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED_PROMPTS = [
  "Explain the tech stack",
  "Brainstorm ideas",
  "Integrate payments?"
];

export const AIChat: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm your AI assistant. How can I help you build your hackathon project today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (text?: string) => {
    const messageToSend = text || input.trim();
    if (!messageToSend || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: messageToSend }]);
    setIsLoading(true);

    try {
      const response = await api.post<{ message: string }>('/api/chat', {
        prompt: messageToSend,
        history: messages.slice(-5)
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
    } catch (error: any) {
      toast.error(error.message || "Failed to get response from AI");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex flex-col h-[500px] w-full bg-background/50 rounded-2xl overflow-hidden border border-border/50">
      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth scrollbar-thin scrollbar-thumb-muted-foreground/20"
      >
        {messages.map((msg, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[90%] flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center shadow-sm ${
                msg.role === 'user' ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'
              }`}>
                {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
              </div>
              <div className="space-y-1 relative group">
                <div className={`p-3 rounded-xl text-xs leading-body ${
                  msg.role === 'user' 
                    ? 'bg-primary/10 border border-primary/20 rounded-tr-none' 
                    : 'bg-muted/50 border border-border rounded-tl-none'
                }`}>
                  <div className="prose prose-xs dark:prose-invert max-w-none break-words">
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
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
                            <code className={`${className} bg-primary/20 px-1 rounded text-primary font-mono`} {...props}>
                              {children}
                            </code>
                          )
                        }
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
                
                {msg.role === 'assistant' && (
                  <button 
                    onClick={() => copyToClipboard(msg.content, i)}
                    className="absolute -right-8 top-1 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-muted rounded-md text-muted-foreground"
                  >
                    {copiedIndex === i ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                  </button>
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
              <div className="mt-1 w-6 h-6 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
                <Bot size={12} />
              </div>
              <div className="p-3 rounded-xl bg-muted/50 border border-border rounded-tl-none flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-border bg-muted/20">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center gap-2 bg-background border border-border p-1.5 rounded-xl transition-all focus-within:ring-1 focus-within:ring-primary"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for magic..."
            className="flex-1 bg-transparent border-none px-2 py-1 text-xs outline-none placeholder:text-muted-foreground/60"
          />
          <Button 
            type="submit" 
            size="sm" 
            variant="primary" 
            className="rounded-lg h-8 w-8 p-0 flex items-center justify-center shrink-0"
            disabled={!input.trim() || isLoading}
          >
            <Send size={14} />
          </Button>
        </form>
      </div>
    </div>
  );
};
