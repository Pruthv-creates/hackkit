import { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";

export interface Message {
    id: string;
    content: string;
    sender_id: string;
    sender_name: string;
    sender_avatar?: string;
    created_at: string;
}

export function useTeamChat(caseId: string, currentUser: { id: string, name: string, avatar?: string }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const channelRef = useRef<any>(null);

    const fetchMessages = useCallback(async () => {
        if (!supabase) {
            setError("Realtime chat is disabled: Supabase is not configured.");
            return;
        }
        try {
            const { data, error: fetchError } = await supabase
                .from("chat_messages")
                .select("*")
                .eq("case_id", caseId)
                .order("created_at", { ascending: true });

            if (fetchError) {
                console.error("Supabase fetch error:", fetchError);
                throw fetchError;
            }
            setMessages(data || []);
            setError(null);
        } catch (err: any) {
            console.error("Error fetching messages:", err);
            setError(`Failed to load message history: ${err.message || "Unauthorized Access"}`);
        }
    }, [caseId]);

    useEffect(() => {
        if (!caseId || !supabase) return;

        const channel = supabase
            .channel(`chat:${caseId}`, {
                config: {
                    broadcast: { self: false },
                },
            });
            
        channelRef.current = channel;

        channel
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "chat_messages",
                    filter: `case_id=eq.${caseId}`,
                },
                (payload) => {
                    const newMessage = payload.new as Message;
                    setMessages((prev) => {
                        if (prev.some(m => m.id === newMessage.id)) return prev;
                        return [...prev, newMessage];
                    });
                }
            )
            .on(
                "broadcast",
                { event: "message" },
                ({ payload }) => {
                    setMessages((prev) => {
                        if (prev.some(m => m.id === payload.id)) return prev;
                        return [...prev, payload as Message];
                    });
                }
            )
            .subscribe((status) => {
                if (status === 'SUBSCRIBED') {
                    console.log(`[Chat] Realtime connection established for case ${caseId}`);
                }
            });

        fetchMessages();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [caseId, fetchMessages]);

    async function sendMessage(e?: React.FormEvent) {
        if (e) e.preventDefault();
        if (!supabase) {
            setError("Realtime chat is disabled: Supabase is not configured.");
            return;
        }
        if (!newMessage.trim() || !caseId) return;

        setLoading(true);
        setError(null);
        
        try {
            const messageId = crypto.randomUUID();
            const messageObj: Message = {
                id: messageId,
                content: newMessage.trim(),
                case_id: caseId,
                sender_id: currentUser.id,
                sender_name: currentUser.name,
                sender_avatar: currentUser.avatar || undefined,
                created_at: new Date().toISOString(),
            } as any; // Cast to bypass strict type check for custom fields if any

            // Broadcast immediately for low latency
            if (channelRef.current) {
                channelRef.current.send({
                    type: "broadcast",
                    event: "message",
                    payload: messageObj,
                });
            }

            // Also add to local state immediately (optimistic UI)
            setMessages((prev) => {
                if (prev.some(m => m.id === messageId)) return prev;
                return [...prev, messageObj];
            });

            const { error: sendError } = await supabase.from("chat_messages").insert([
                {
                    id: messageId,
                    content: messageObj.content,
                    case_id: caseId,
                    sender_id: messageObj.sender_id,
                    sender_name: messageObj.sender_name,
                    sender_avatar: messageObj.sender_avatar || null,
                },
            ]);

            if (sendError) throw sendError;
            setNewMessage("");
        } catch (err: any) {
            console.error("Error sending message:", err);
            setError(`Transmission Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    }

    return {
        messages,
        newMessage,
        setNewMessage,
        loading,
        error,
        sendMessage
    };
}