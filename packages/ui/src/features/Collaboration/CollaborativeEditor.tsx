"use client";

import React, { useRef } from "react";
import { useCollaborativeText } from "@/lib/hooks/useCollaborativeText";
import { motion, AnimatePresence } from "framer-motion";
import { FileEdit, Sparkles, Users } from "lucide-react";
import { cn } from "../../utils/cn";
import { TypingIndicator } from "./TypingIndicator";

interface CollaborativeEditorProps {
  docId: string;
  userId: string;
  userName: string;
  title?: string;
}

export const CollaborativeEditor: React.FC<CollaborativeEditorProps> = ({
  docId,
  userId,
  userName,
  title = "Untitled Document",
}) => {
  const { content, updateContent, isTyping, setTypingStatus } = useCollaborativeText(docId);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateContent(e.target.value, userId);
  };

  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleKeyDown = () => {
    setTypingStatus(userId, true);
    
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      setTypingStatus(userId, false);
      typingTimeoutRef.current = null;
    }, 2000);
  };

  const typingUserNames = Object.entries(isTyping)
    .filter(([id, typing]) => id !== userId && typing)
    .map(([id]) => `User ${id.substring(0, 4)}`); // simplified for demo

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col h-[500px] border border-border rounded-3xl bg-background overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <FileEdit size={20} />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest">{title}</h3>
            <p className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Real-time Sync Active
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <TypingIndicator typingUsers={typingUserNames} />
          <div className="flex -space-x-2">
            {[1, 2].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center">
                <Users size={14} className="text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 relative p-8">
        <div className="absolute top-6 right-6 opacity-10 pointer-events-none">
          <Sparkles size={120} className="text-primary" />
        </div>
        
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          placeholder="Start collaborating..."
          className="w-full h-full bg-transparent border-none outline-none resize-none font-mono text-base leading-relaxed text-foreground placeholder:text-muted-foreground/30 selection:bg-primary/20"
          spellCheck={false}
        />
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-border bg-muted/10 flex items-center justify-between text-[10px] font-bold text-muted-foreground/50 uppercase tracking-[0.2em]">
        <div className="flex gap-4">
          <span>{content.length} characters</span>
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-2">
          <span>P2P Broadcast Layer</span>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1 h-1 rounded-full bg-primary/20" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
