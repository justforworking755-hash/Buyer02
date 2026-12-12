import React from 'react';
import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MenuCategoryId } from '../data/menu';

interface MenuFilterBarProps {
  selectedCategory: MenuCategoryId | 'all';
  onSelectCategory: (category: MenuCategoryId | 'all') => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  resultCount: number;
}

export const MenuFilterBar: React.FC<MenuFilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  resultCount,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="menu-search" className="sr-only">
            Search menu dishes
          </label>
          <Search
            className="w-4 h-4 text-[#6F655B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="menu-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Kabsa, Mandi, Al-Faham, platters..."
            className="w-full pl-10 pr-10 py-2.5 min-h-[44px] bg-[#F8F4EC] border border-[#302923]/20 text-sm text-[#302923] placeholder:text-[#6F655B] focus:outline-none focus:border-[#C29A60]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear menu search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#6F655B] hover:text-[#29201B] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="text-xs text-[#6F655B] tabular-nums">
          Showing {resultCount} {resultCount === 1 ? 'dish' : 'dishes'} · All prices in BDT (৳)
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Menu categories"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={`px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#29201B] text-[#F8F4EC] border-[#29201B]'
              : 'bg-transparent text-[#302923] border-[#302923]/15 hover:border-[#C29A60]'
          }`}
        >
          All Categories
        </button>

        {MENU_CATEGORIES.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(category.id)}
              className={`px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#29201B] text-[#F8F4EC] border-[#29201B]'
                  : 'bg-transparent text-[#302923] border-[#302923]/15 hover:border-[#C29A60]'
              }`}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
};
