"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";

export interface RemoteUser {
  userId: string;
  userName: string;
  cursorPos: number;
  selectionEnd: number;
  color: string;
  isTyping: boolean;
}

export function useCollaborativeText(docId: string, userId: string, userName: string, initialContent: string = "") {
  const [content, setContent] = useState(initialContent);
  const [isTyping, setIsTyping] = useState<Record<string, boolean>>({});
  const [remoteUsers, setRemoteUsers] = useState<Record<string, RemoteUser>>({});
  const channelRef = useRef<any>(null);

  const colors = [
    '#F87171', '#FBBF24', '#34D399', '#60A5FA', '#818CF8', '#A78BFA', '#F472B6', '#fbbf24'
  ];
  
  const userColor = useRef(colors[Math.abs(userId.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % colors.length]);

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
        setRemoteUsers(prev => ({
          ...prev,
          [payload.userId]: {
            ...prev[payload.userId],
            isTyping: payload.isTyping,
            userId: payload.userId
          }
        }));
      })
      .on("broadcast", { event: "cursor" }, ({ payload }) => {
        if (payload.userId === userId) return;
        setRemoteUsers(prev => ({
          ...prev,
          [payload.userId]: {
            ...payload,
            isTyping: prev[payload.userId]?.isTyping ?? false
          }
        }));
      })
      .on("presence", { event: "sync" }, () => {
        // Handle presence if needed
      })
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [docId, userId]);

  const updateContent = useCallback((newContent: string, userId: string) => {
    setContent(newContent);
    channelRef.current?.send({
      type: "broadcast",
      event: "edit",
      payload: { content: newContent, userId },
    });
  }, []);

  const updateCursor = useCallback((pos: number, endPos?: number) => {
    channelRef.current?.send({
      type: "broadcast",
      event: "cursor",
      payload: { userId, userName, cursorPos: pos, selectionEnd: endPos || pos, color: userColor.current },
    });
  }, [userId, userName]);

  const setTypingStatus = useCallback((userId: string, status: boolean) => {
    channelRef.current?.send({
      type: "broadcast",
      event: "typing",
      payload: { userId, isTyping: status },
    });
  }, []);

  return { content, updateContent, updateCursor, remoteUsers, isTyping, setTypingStatus, userColor: userColor.current };
}
