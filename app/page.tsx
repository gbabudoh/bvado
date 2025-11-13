import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { REGIONS } from '@/config/constants';

/**
 * Root page - redirects to regional homepage based on geo-detection
 * Middleware handles the actual routing, but this is a fallback
 */
export default async function RootPage() {
  const cookieStore = await cookies();
  const region = cookieStore.get('bvado-region')?.value || REGIONS.US;
  
  redirect(`/${region}`);
}
