"use client";

import React, { useState } from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { FileUp, Search, Loader2, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import { api } from '@/lib/api/fetcher';
import { toast } from 'sonner';

export const PDFProcessor: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [query, setQuery] = useState("Summarize this document");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setExtractedText("");
      setResult("");
    }
  };

  const parsePDF = async () => {
    if (!file) return;

    setIsParsing(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      // We use fetch directly because our local 'api' fetcher might not handle FormData correctly depending on config
      const response = await fetch('/api/pdf', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to parse");

      setExtractedText(data.text);
      toast.success("PDF Parsed successfully!");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsParsing(false);
    }
  };

  const analyzeWithAgent = async () => {
    if (!extractedText) return;

    setIsAnalyzing(true);
    try {
      // Calling the chat API but we'll use a specific prompt for the agent
      const response = await api.post<{ message: string }>('/api/chat', {
        prompt: `DOCUMENT TEXT: ${extractedText.substring(0, 8000)}\n\nQUERY: ${query}\n\nAct as a Document Auditor and answer the query based on the text provided.`,
      });

      setResult(response.message);
      toast.success("Analysis complete!");
    } catch (error: any) {
      toast.error("Agent failed to analyze");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card className="p-4 bg-background/40 border-primary/10 shadow-lg space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          <FileText size={20} />
        </div>
        <div>
          <h4 className="font-bold text-sm">PDF Processing Agent</h4>
          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Elite Tooling</p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Upload Slot */}
        <div className="relative group">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="border-2 border-dashed border-border group-hover:border-primary/50 transition-colors rounded-xl p-8 flex flex-col items-center justify-center gap-2 bg-muted/20">
            <FileUp className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-xs font-medium text-muted-foreground">
              {file ? file.name : "Click or drag PDF here"}
            </span>
          </div>
        </div>

        {file && !extractedText && (
          <Button 
            className="w-full rounded-xl" 
            onClick={parsePDF} 
            loading={isParsing}
            variant="primary"
          >
            Extract Text
          </Button>
        )}

        {extractedText && (
          <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-center gap-2 text-[10px] text-green-500 font-bold bg-green-500/10 p-2 rounded-lg border border-green-500/20">
              <CheckCircle2 size={12} />
              TEXT EXTRACTED ({extractedText.length} characters)
            </div>
            
            <div className="flex items-center gap-2 bg-background border border-border p-1.5 rounded-xl">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask the agent about this PDF..."
                className="flex-1 bg-transparent border-none px-2 py-1 text-xs outline-none"
              />
              <Button 
                size="sm" 
                onClick={analyzeWithAgent} 
                className="h-8 w-8 p-0 rounded-lg"
                loading={isAnalyzing}
              >
                <Search size={14} />
              </Button>
            </div>
          </div>
        )}

        {result && (
          <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl space-y-2 animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-tighter">
              <Sparkles size={12} />
              Agent Analysis
            </div>
            <p className="text-[11px] leading-relaxed text-foreground/90 whitespace-pre-wrap">
              {result}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};
