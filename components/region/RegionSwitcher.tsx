'use client';

import { Region, REGIONS } from '@/config/constants';
import { useRouter, usePathname } from 'next/navigation';
import { Suspense } from 'react';

interface RegionSwitcherProps {
  currentRegion: Region;
}

function RegionSwitcherInner({ currentRegion }: RegionSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleSwitch = (newRegion: Region) => {
    // Set cookie
    document.cookie = `bvado-region=${newRegion}; path=/; max-age=${60 * 60 * 24 * 365}`;
    
    // Get current path without region prefix
    let newPath = pathname;
    
    // Replace region prefix in path
    if (pathname.startsWith(`/${currentRegion}`)) {
      // Replace /us or /eu with new region
      newPath = pathname.replace(`/${currentRegion}`, `/${newRegion}`);
    } else if (pathname === '/') {
      // If on root, go to new region root
      newPath = `/${newRegion}`;
    } else {
      // Fallback: prepend new region
      newPath = `/${newRegion}${pathname}`;
    }
    
    // Preserve query parameters from URL
    const currentUrl = window.location.href;
    const url = new URL(currentUrl);
    const queryString = url.search;
    const fullPath = queryString ? `${newPath}${queryString}` : newPath;
    
    router.push(fullPath);
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2 border rounded-lg p-1">
      <button
        onClick={() => handleSwitch(REGIONS.US)}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          currentRegion === REGIONS.US
            ? 'bg-primary text-white'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        US/CA
      </button>
      <button
        onClick={() => handleSwitch(REGIONS.EU)}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          currentRegion === REGIONS.EU
            ? 'bg-primary text-white'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        EU/UK
      </button>
    </div>
  );
}

export default function RegionSwitcher(props: RegionSwitcherProps) {
  return (
    <Suspense fallback={
      <div className="flex items-center gap-2 border rounded-lg p-1">
        <div className="px-3 py-1 rounded text-sm font-medium bg-gray-100 dark:bg-gray-800 animate-pulse">
          US/CA
        </div>
        <div className="px-3 py-1 rounded text-sm font-medium bg-gray-100 dark:bg-gray-800 animate-pulse">
          EU/UK
        </div>
      </div>
    }>
      <RegionSwitcherInner {...props} />
    </Suspense>
  );
}

