import React from 'react';
import { cookies } from 'next/headers';
import { REGIONS } from '@/config/constants';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import RegionBanner from '@/components/region/RegionBanner';

export const metadata = {
  title: 'Bvado - Quality Products Delivered',
  description: 'Shop quality products with buyer protection',
};

export default async function EULayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const region = REGIONS.EU;

  return (
    <div className="flex min-h-screen flex-col">
      <RegionBanner region={region} />
      <Header region={region} />
      <main className="flex-1">{children}</main>
      <Footer region={region} />
    </div>
  );
}

