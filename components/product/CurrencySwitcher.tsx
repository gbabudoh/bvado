'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Region } from '@/config/constants';
import { getRegionCurrencies, getCurrencySymbol } from '@/lib/utils/currency';
import { ChevronDown } from 'lucide-react';

interface CurrencySwitcherProps {
  region: Region;
  currentCurrency: string;
  onCurrencyChange?: (currency: string) => void;
  className?: string;
}

export default function CurrencySwitcher({
  region,
  currentCurrency,
  onCurrencyChange,
  className = '',
}: CurrencySwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currencies = getRegionCurrencies(region);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCurrencyChange = (currency: string) => {
    if (onCurrencyChange) {
      onCurrencyChange(currency);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.set('currency', currency);
      params.delete('page'); // Reset to page 1
      router.push(`/${region}/products?${params.toString()}`);
    }
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-gray-900"
      >
        <span className="font-medium">
          {getCurrencySymbol(currentCurrency)} {currentCurrency}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white dark:bg-gray-900 border rounded-lg shadow-lg z-20 min-w-[120px]">
          {currencies.map((currency) => (
            <button
              key={currency}
              onClick={() => handleCurrencyChange(currency)}
              className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                currentCurrency === currency
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary font-medium'
                  : ''
              }`}
            >
              {getCurrencySymbol(currency)} {currency}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

