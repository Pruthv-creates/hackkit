"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";

export function useCollaborativeText(docId: string, initialContent: string = "") {
  const [content, setContent] = useState(initialContent);
  const [isTyping, setIsTyping] = useState<Record<string, boolean>>({});
  const channelRef = useRef<any>(null);

  useEffect(() => {
    if (!supabase) return;

    const channel = supabase.channel(`collab:${docId}`);
    channelRef.current = channel;

    channel
      .on("broadcast", { event: "edit" }, ({ payload }) => {
        setContent(payload.content);
      })
      .on("broadcast", { event: "typing" }, ({ payload }) => {
        setIsTyping((prev) => ({
          ...prev,
          [payload.userId]: payload.isTyping,
        }));
      })
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [docId]);

  const updateContent = useCallback((newContent: string, userId: string) => {
    setContent(newContent);
    channelRef.current?.send({
      type: "broadcast",
      event: "edit",
      payload: { content: newContent, userId },
    });
  }, []);

  const setTypingStatus = useCallback((userId: string, status: boolean) => {
    channelRef.current?.send({
      type: "broadcast",
      event: "typing",
      payload: { userId, isTyping: status },
    });
  }, []);

  return { content, updateContent, isTyping, setTypingStatus };
}
