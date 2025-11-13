'use client';

import { Region, REGIONS } from '@/config/constants';
import { useRouter, usePathname } from 'next/navigation';
import { Suspense } from 'react';

interface RegionBannerProps {
  region: Region;
}

function RegionBannerInner({ region }: RegionBannerProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleRegionSwitch = (newRegion: Region) => {
    // Set cookie
    document.cookie = `bvado-region=${newRegion}; path=/; max-age=${60 * 60 * 24 * 365}`;
    
    // Get current path without region prefix
    let newPath = pathname;
    
    // Replace region prefix in path
    if (pathname.startsWith(`/${region}`)) {
      // Replace /us or /eu with new region
      newPath = pathname.replace(`/${region}`, `/${newRegion}`);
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
    <div className="bg-primary text-white py-2 px-4 text-center text-sm">
      <div className="container mx-auto flex items-center justify-between">
        <span>
          {region === REGIONS.US
            ? '🇺🇸 Shopping from North America'
            : '🇪🇺 Shopping from Europe/UK'}
        </span>
        <button
          onClick={() => handleRegionSwitch(region === REGIONS.US ? REGIONS.EU : REGIONS.US)}
          className="underline hover:no-underline font-medium"
        >
          Switch to {region === REGIONS.US ? 'EU/UK' : 'US/CA'}
        </button>
      </div>
    </div>
  );
}

export default function RegionBanner(props: RegionBannerProps) {
  return (
    <Suspense fallback={
      <div className="bg-primary text-white py-2 px-4 text-center text-sm">
        <div className="container mx-auto flex items-center justify-between">
          <span className="animate-pulse">Loading...</span>
        </div>
      </div>
    }>
      <RegionBannerInner {...props} />
    </Suspense>
  );
}

