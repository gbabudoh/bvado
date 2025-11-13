'use client';

import { Region } from '@/config/constants';

interface ProductsPageClientProps {
  region: Region;
  page: number;
  totalPages: number;
  total: number;
  perPage: number;
  params: Record<string, string | undefined>;
}

export default function ProductsPageClient({
  region,
  page,
  totalPages,
  total,
  perPage,
  params,
}: ProductsPageClientProps) {
  const buildUrl = (newPage: number) => {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value && key !== 'page') {
        searchParams.set(key, value);
      }
    });
    
    searchParams.set('page', String(newPage));
    
    return `/${region}/products?${searchParams.toString()}`;
  };

  const startItem = (page - 1) * perPage + 1;
  const endItem = Math.min(page * perPage, total);

  return (
    <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
      <div className="flex items-center gap-2">
        {page > 1 && (
          <a
            href={buildUrl(page - 1)}
            className="px-4 py-2 border rounded-lg hover:bg-primary-50 dark:hover:bg-gray-800 transition-colors"
          >
            Previous
          </a>
        )}

        <span className="px-4 py-2 text-gray-600 dark:text-gray-400">
          Page {page} of {totalPages}
        </span>

        {page < totalPages && (
          <a
            href={buildUrl(page + 1)}
            className="px-4 py-2 border rounded-lg hover:bg-primary-50 dark:hover:bg-gray-800 transition-colors"
          >
            Next
          </a>
        )}
      </div>
      
      <div className="text-sm text-gray-500 dark:text-gray-400">
        Showing {startItem} - {endItem} of {total}
      </div>
    </div>
  );
}

