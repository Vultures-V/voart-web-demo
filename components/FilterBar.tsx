import React from 'react';
import { FilterState, RarityClass, SubClass } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export const FilterBar: React.FC<FilterBarProps> = ({ filters, setFilters }) => {
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  const handleRarityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, rarityClass: e.target.value }));
  };

  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setFilters(prev => ({ ...prev, subClass: e.target.value }));
  }

  return (
    <div className="sticky top-20 z-30 mb-8 p-4 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl shadow-lg">
      <div className="flex flex-col md:flex-row gap-4">
        
        {/* Search */}
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="Search by technique, aura, or ID..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 sm:text-sm transition duration-150 ease-in-out"
            value={filters.search}
            onChange={handleSearchChange}
          />
        </div>

        {/* Filters Group */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
            <div className="relative min-w-[140px]">
                <select
                    value={filters.rarityClass}
                    onChange={handleRarityChange}
                    className="block w-full pl-3 pr-10 py-2 text-base border border-slate-700 bg-slate-800 text-slate-200 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg appearance-none"
                >
                    <option value="">All Rarities</option>
                    {Object.values(RarityClass).map(r => (
                        <option key={r} value={r}>{r}</option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                    <SlidersHorizontal className="h-4 w-4" />
                </div>
            </div>

            <div className="relative min-w-[140px]">
                <select
                    value={filters.subClass}
                    onChange={handleClassChange}
                    className="block w-full pl-3 pr-10 py-2 text-base border border-slate-700 bg-slate-800 text-slate-200 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg appearance-none"
                >
                    <option value="">All Classes</option>
                    {Object.values(SubClass).map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                    <SlidersHorizontal className="h-4 w-4" />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};