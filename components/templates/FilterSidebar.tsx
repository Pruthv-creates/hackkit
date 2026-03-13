'use client';

import { useState, useEffect, ReactNode } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { X } from 'lucide-react';

interface FilterGroup {
  id: string;
  title: string;
  type: 'checkbox' | 'select' | 'radio';
  options: { id: string; label: string }[];
}

interface FilterSidebarProps {
  filters: any;
  onFilterChange: (newFilters: any) => void;
  groups?: FilterGroup[];
  title?: string;
  showLocationFilter?: boolean;
}

export default function FilterSidebar({ 
  filters, 
  onFilterChange,
  groups = [],
  title = "Filters",
  showLocationFilter = true
}: FilterSidebarProps) {
  /* eslint-disable @typescript-eslint/no-var-requires */
  const { Country, State, City } = require('country-state-city');

  const [countries, setCountries] = useState<any[]>([]);
  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);

  const [isGeocoding, setIsGeocoding] = useState(false);
  const [localLocation, setLocalLocation] = useState(filters.location || '');

  // Init Countries if location filter is enabled
  useEffect(() => {
    if (showLocationFilter) {
      setCountries(Country.getAllCountries());
    }
  }, [showLocationFilter]);

  const handleToggleFilter = (groupId: string, optionId: string) => {
    const current = filters[groupId] || [];
    const updated = current.includes(optionId)
      ? current.filter((id: string) => id !== optionId)
      : [...current, optionId];
    
    onFilterChange({ ...filters, [groupId]: updated });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  return (
    <div className="sticky top-20 space-y-8 max-h-[calc(100vh-6rem)] overflow-y-auto pb-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <button onClick={clearFilters} className="text-sm text-blue-600 hover:underline">
          Clear all
        </button>
      </div>

      {/* Dynamic Filter Groups */}
      {groups.map((group) => (
        <div key={group.id} className="space-y-3">
          <h4 className="font-bold text-sm">{group.title}</h4>
          <div className="space-y-2">
            {group.options.map((opt) => (
              <label key={opt.id} className="flex items-center space-x-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  checked={(filters[group.id] || []).includes(opt.id)}
                  onChange={() => handleToggleFilter(group.id, opt.id)}
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-blue-600">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}

      {/* Structured Location Filters (Optional Slot) */}
      {showLocationFilter && (
        <div className="space-y-6 border-t pt-6 dark:border-gray-800">
          <div className="space-y-3">
            <h4 className="font-bold text-sm">Location</h4>
            
            {/* Country */}
            <select 
              className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm p-2"
              value={countries.find(c => c.name === filters.country)?.isoCode || ''}
              onChange={(e) => {
                const country = countries.find(c => c.isoCode === e.target.value);
                setStates(country ? State.getStatesOfCountry(country.isoCode) : []);
                onFilterChange({ ...filters, country: country?.name || '', state: '', city: '' });
              }}
            >
              <option value="">Select Country</option>
              {countries.map((c) => (
                <option key={c.isoCode} value={c.isoCode}>{c.name}</option>
              ))}
            </select>

            {/* Specific Address Fallback */}
            <div className="flex gap-2">
              <Input 
                placeholder="Specific address..." 
                value={localLocation}
                onChange={(e) => setLocalLocation(e.target.value)}
                className="h-9 text-sm"
              />
              <Button size="sm" variant="outline" onClick={() => onFilterChange({ ...filters, location: localLocation })}>
                Go
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
