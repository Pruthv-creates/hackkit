'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { api } from '@/lib/api/fetcher';

export interface Item {
  _id: string;
  title: string;
  type: 'lost' | 'found';
  category: string;
  description: string;
  images: string[];
  location: {
    address: string;
  };
  date: string;
  createdAt: string;
  user: {
    _id: string;
    name: string;
  };
  upvotes: string[];
  downvotes: string[];
}

export const useSearch = (maxResults: number) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (!query.trim()) {
      setResults([]);
      setError(null);
      setShowResults(false);
      return;
    }

    debounceTimerRef.current = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const abortController = new AbortController();
        abortControllerRef.current = abortController;

        const encodedQuery = encodeURIComponent(query.trim());
        const data = await api.get<Item[]>(`/items?search=${encodedQuery}`, {
          signal: abortController.signal,
        });

        if (!abortController.signal.aborted) {
          setResults(Array.isArray(data) ? data.slice(0, maxResults) : []);
          setShowResults(true);
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        console.error('Search failed:', err);
        setError('Failed to fetch search results. Please try again.');
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query, maxResults]);

  const handleClear = useCallback(() => {
    setQuery('');
    setResults([]);
    setError(null);
    setShowResults(false);
  }, []);

  return {
    query,
    setQuery,
    results,
    loading,
    error,
    showResults,
    setShowResults,
    handleClear
  };
};
