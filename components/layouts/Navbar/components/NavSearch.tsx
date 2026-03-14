import React from 'react';
import { Search } from 'lucide-react';

interface NavSearchProps {
  query: string;
  setQuery: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const NavSearch: React.FC<NavSearchProps> = ({ query, setQuery, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="hidden md:flex items-center flex-1 max-w-sm relative mr-4">
      <input
        type="text"
        placeholder="Search..."
        className="w-full pl-10 pr-4 py-2 rounded-full border border-input bg-background focus:outline-none focus:ring-1 focus:ring-ring text-sm"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
    </form>
  );
};
