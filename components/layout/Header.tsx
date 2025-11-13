'use client';

import Link from 'next/link';
import { Region } from '@/config/constants';
import RegionSwitcher from '@/components/region/RegionSwitcher';

interface HeaderProps {
  region: Region;
}

export default function Header({ region }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={`/${region}`} className="text-2xl font-bold">
            Bvado
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href={`/${region}`} className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link href={`/${region}/products`} className="hover:text-primary transition-colors">
              Products
            </Link>
            <Link href={`/${region}/about`} className="hover:text-primary transition-colors">
              About
            </Link>
          </nav>

          {/* Region Switcher & Cart */}
          <div className="flex items-center gap-4">
            <RegionSwitcher currentRegion={region} />
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

