"use client";

import { useEffect, useState, useCallback, useRef } from "react";

export function useVoiceComms(caseId: string, currentUser: any, onActiveChange?: (active: boolean) => void) {
    const [isActive, setIsActive] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [peers, setPeers] = useState<Record<string, any>>({});
    const [activeSpeakers, setActiveSpeakers] = useState<Record<string, boolean>>({});
    const [networkQuality, setNetworkQuality] = useState<'unknown' | 'good' | 'relay' | 'poor'>('unknown');
    const sessionId = useRef(Math.random().toString(36).substring(7)).current;

    const joinChannel = useCallback(() => {
        setIsActive(true);
        onActiveChange?.(true);
        setNetworkQuality('good');
        
        // Mock a peer joining after 1 second
        setTimeout(() => {
            setPeers(prev => ({
                ...prev,
                ['mock-peer-1']: {
                    userName: 'Alex Agent',
                    state: 'connected',
                    stream: new MediaStream()
                }
            }));
        }, 1500);
    }, [onActiveChange]);

    const leaveChannel = useCallback(() => {
        setIsActive(false);
        onActiveChange?.(false);
        setPeers({});
    }, [onActiveChange]);

    const toggleMute = useCallback(() => {
        setIsMuted(prev => !prev);
    }, []);

    const getAudioContext = useCallback(() => {
        return new (window.AudioContext || (window as any).webkitAudioContext)();
    }, []);

    return {
        isActive,
        isMuted,
        error,
        peers,
        activeSpeakers,
        networkQuality,
        joinChannel,
        leaveChannel,
        toggleMute,
        sessionId,
        getAudioContext
    };
}
