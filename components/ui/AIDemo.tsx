"use client";

import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { api } from '@/lib/api/fetcher';
import { toast } from 'sonner';
import { Loader2, Sparkles, Send } from 'lucide-react';

export const AIDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');
    
    try {
      const data = await api.post<{ message: string }>('/api/chat', { prompt });
      setResponse(data.message);
      toast.success("AI respond successfully!");
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleTest} className="flex gap-2">
        <Input 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask something to test..."
          className="flex-1"
        />
        <Button 
          type="submit" 
          disabled={loading || !prompt.trim()}
          size="sm"
          variant="primary"
          className="shrink-0 rounded-xl"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        </Button>
      </form>
      
      {response && (
        <div className="bg-muted/50 border border-border rounded-xl p-4 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2 mb-2 text-primary font-bold">
            <Sparkles size={14} />
            AI RESPONSE:
          </div>
          <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {response}
          </p>
        </div>
      )}
      
      {!response && !loading && (
        <p className="text-[10px] text-muted-foreground italic px-1">
          Try: "Write a tagline for a fitness app"
        </p>
      )}
    </div>
  );
};
