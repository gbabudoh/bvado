'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Region } from '@/config/constants';
import { Grid3x3, List } from 'lucide-react';

interface ProductViewControlsProps {
  region: Region;
  currentView: string;
  currentPerPage: number;
  searchParams: Record<string, string | undefined>;
}

export default function ProductViewControls({
  region,
  currentView,
  currentPerPage,
  searchParams,
}: ProductViewControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const urlSearchParams = useSearchParams();

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(urlSearchParams.toString());
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    
    params.delete('page'); // Reset to page 1 on view/perPage change
    
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-4">
      {/* View Toggle */}
      <div className="flex items-center gap-2 border rounded-lg p-1">
        <button
          onClick={() => updateParams({ view: 'grid' })}
          className={`p-2 rounded transition-colors ${
            currentView === 'grid'
              ? 'bg-primary text-white'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          aria-label="Grid view"
        >
          <Grid3x3 className="w-4 h-4" />
        </button>
        <button
          onClick={() => updateParams({ view: 'list' })}
          className={`p-2 rounded transition-colors ${
            currentView === 'list'
              ? 'bg-primary text-white'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          aria-label="List view"
        >
          <List className="w-4 h-4" />
        </button>
      </div>

      {/* Products Per Page */}
      <select
        value={currentPerPage}
        onChange={(e) => updateParams({ perPage: e.target.value })}
        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:border-gray-700 text-sm"
      >
        <option value="12">12 per page</option>
        <option value="20">20 per page</option>
        <option value="40">40 per page</option>
        <option value="60">60 per page</option>
      </select>
    </div>
  );
}

