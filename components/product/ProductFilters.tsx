'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Region } from '@/config/constants';
import { X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';

interface ProductFiltersProps {
  region: Region;
  categories: string[];
  tags?: string[];
  priceRange?: { min: number; max: number };
  currentCategory: string;
  currentSearch: string;
  currentSort: string;
  activeFiltersCount: number;
}

export default function ProductFilters({
  region,
  categories,
  tags = [],
  priceRange,
  currentCategory,
  currentSearch,
  currentSort,
  activeFiltersCount,
}: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  // State for filters
  const [searchQuery, setSearchQuery] = useState(currentSearch);
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [selectedTags, setSelectedTags] = useState<string[]>(
    searchParams.get('tags')?.split(',').filter(Boolean) || []
  );
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('inStock') === 'true');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    categories: true,
    price: true,
    tags: false,
    stock: true,
  });

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== currentSearch) {
        updateFilters({ search: searchQuery || undefined });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const updateFilters = useCallback((updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    
    params.delete('page'); // Reset to page 1 on filter change
    
    router.push(`${pathname}?${params.toString()}`);
  }, [searchParams, pathname, router]);

  const handleCategoryClick = (category: string) => {
    updateFilters({ category: category === currentCategory ? undefined : category });
  };

  const handleTagToggle = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(newTags);
    updateFilters({ tags: newTags.length > 0 ? newTags.join(',') : undefined });
  };

  const handlePriceRange = () => {
    updateFilters({
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    });
  };

  const handleStockFilter = (value: boolean) => {
    setInStockOnly(value);
    updateFilters({ inStock: value ? 'true' : undefined });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSort = e.target.value;
    updateFilters({ sort: newSort !== 'newest' ? newSort : undefined });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setSelectedTags([]);
    setInStockOnly(false);
    router.push(pathname);
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const activeFilters = [
    currentCategory && { key: 'category', label: currentCategory },
    minPrice && { key: 'minPrice', label: `Min: ${minPrice}` },
    maxPrice && { key: 'maxPrice', label: `Max: ${maxPrice}` },
    selectedTags.length > 0 && { key: 'tags', label: `${selectedTags.length} tags` },
    inStockOnly && { key: 'inStock', label: 'In Stock Only' },
  ].filter(Boolean) as Array<{ key: string; label: string }>;

  const FilterSection = ({ 
    title, 
    sectionKey, 
    children 
  }: { 
    title: string; 
    sectionKey: string; 
    children: React.ReactNode;
  }) => (
    <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between mb-3 font-semibold text-gray-900 dark:text-gray-100"
      >
        <span>{title}</span>
        {expandedSections[sectionKey] ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </button>
      {expandedSections[sectionKey] && <div>{children}</div>}
    </div>
  );

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-4 border-b border-gray-200 dark:border-gray-700">
          {activeFilters.map((filter) => (
            <span
              key={filter.key}
              className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 rounded-full text-sm"
            >
              {filter.label}
              <button
                onClick={() => {
                  if (filter.key === 'category') updateFilters({ category: undefined });
                  else if (filter.key === 'minPrice') {
                    setMinPrice('');
                    updateFilters({ minPrice: undefined });
                  }
                  else if (filter.key === 'maxPrice') {
                    setMaxPrice('');
                    updateFilters({ maxPrice: undefined });
                  }
                  else if (filter.key === 'tags') {
                    setSelectedTags([]);
                    updateFilters({ tags: undefined });
                  }
                  else if (filter.key === 'inStock') {
                    setInStockOnly(false);
                    updateFilters({ inStock: undefined });
                  }
                }}
                className="hover:text-primary-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Search */}
      <div>
        <h3 className="font-semibold mb-3">Search</h3>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:border-gray-700"
        />
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-semibold mb-3">Sort By</h3>
        <select
          value={currentSort}
          onChange={handleSortChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:border-gray-700"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <FilterSection title="Categories" sectionKey="categories">
          <div className="space-y-2">
            <button
              onClick={() => handleCategoryClick('')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                !currentCategory
                  ? 'bg-primary text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              All Categories ({categories.length})
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  currentCategory === category
                    ? 'bg-primary text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Price Range */}
      {priceRange && (
        <FilterSection title="Price Range" sectionKey="price">
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder={`Min ${priceRange.min}`}
                min={priceRange.min}
                max={priceRange.max}
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:border-gray-700"
              />
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder={`Max ${priceRange.max}`}
                min={priceRange.min}
                max={priceRange.max}
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
            <button
              onClick={handlePriceRange}
              className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary-600 transition-colors"
            >
              Apply Price Filter
            </button>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Range: {priceRange.min} - {priceRange.max}
            </div>
          </div>
        </FilterSection>
      )}

      {/* Stock Filter */}
      <FilterSection title="Availability" sectionKey="stock">
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => handleStockFilter(e.target.checked)}
              className="w-4 h-4 text-primary rounded focus:ring-primary"
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </FilterSection>

      {/* Tags */}
      {tags.length > 0 && (
        <FilterSection title="Tags" sectionKey="tags">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <button
          onClick={clearFilters}
          className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-4 right-4 z-40 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-600 transition-colors flex items-center gap-2"
      >
        <SlidersHorizontal className="w-5 h-5" />
        {activeFiltersCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {activeFiltersCount}
          </span>
        )}
      </button>

      {/* Mobile Filter Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setIsMobileOpen(false)}>
          <div
            className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-xl overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Filters</h2>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-72 flex-shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Filters</h2>
            {activeFiltersCount > 0 && (
              <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <FilterContent />
        </div>
      </aside>
    </>
  );
}
