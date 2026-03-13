'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, Search, X, AlertCircle } from 'lucide-react';
import { api } from '@/lib/api/fetcher';
import ItemCard from './ItemCard';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface Item {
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

interface SearchAutocompleteProps {
  onItemSelect?: (item: Item) => void;
  placeholder?: string;
  maxResults?: number;
}

export default function SearchAutocomplete({
  onItemSelect,
  placeholder = 'Search for items...',
  maxResults = 6,
}: SearchAutocompleteProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search function
  useEffect(() => {
    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Clear previous timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // If query is empty, clear results
    if (!query.trim()) {
      setResults([]);
      setError(null);
      setShowResults(false);
      return;
    }

    // Set up debounce timer
    debounceTimerRef.current = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        // Create new AbortController for this request
        const abortController = new AbortController();
        abortControllerRef.current = abortController;

        const encodedQuery = encodeURIComponent(query.trim());
        const data = await api.get<Item[]>(`/items?search=${encodedQuery}`, {
          signal: abortController.signal,
        });

        // Only update if this request wasn't aborted
        if (!abortController.signal.aborted) {
          setResults(Array.isArray(data) ? data.slice(0, maxResults) : []);
          setShowResults(true);
        }
      } catch (err) {
        // Ignore abort errors
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        console.error('Search failed:', err);
        setError('Failed to fetch search results. Please try again.');
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300); // 300ms debounce

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query, maxResults]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setError(null);
    setShowResults(false);
  };

  const handleItemClick = (item: Item) => {
    if (onItemSelect) {
      onItemSelect(item);
    }
    handleClear();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Search Input */}
      <div className="relative">
        <Input
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowResults(true)}
          className="pl-10 pr-10 h-10 w-full"
        />
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

        {/* Clear button */}
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-3 h-4 w-4"
            aria-label="Clear search"
          >
            <X className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {showResults && query && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-8 px-4">
              <Loader2 className="h-5 w-5 animate-spin text-primary mr-2" />
              <span className="text-sm text-muted-foreground">
                Searching...
              </span>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="p-4 flex items-start gap-3 text-sm bg-destructive/10 border-t border-destructive/20">
              <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="font-action text-destructive">
                  {error}
                </p>
              </div>
            </div>
          )}

          {/* Results Grid */}
          {!loading && !error && results.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4">
              {results.map((item) => (
                <button
                  key={item._id}
                  onClick={() => handleItemClick(item)}
                  className="text-left hover:bg-accent rounded-lg transition-colors p-2 border border-border"
                >
                  <div className="flex gap-3">
                    {/* Thumbnail */}
                    <div className="shrink-0 w-16 h-16 rounded-md overflow-hidden bg-secondary">
                      {item.images.length > 0 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                          No Image
                        </div>
                      )}
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-base font-heading tracking-heading text-foreground line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-1">
                        {item.location?.address}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`text-xs font-action tracking-action px-2 py-0.5 rounded-full ${
                            item.type === 'lost'
                              ? 'bg-destructive/10 text-destructive'
                              : 'bg-success/10 text-success'
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-xs font-body text-muted-foreground">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && !error && results.length === 0 && query && (
            <div className="p-8 text-center">
              <p className="text-sm text-muted-foreground">
                No items found for "{query}"
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Try adjusting your search terms
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
