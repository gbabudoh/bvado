import { redirect } from 'next/navigation';
import { isAdminAuthenticated } from '@/lib/auth/admin';

export default async function AdminPage() {
  // Check authentication
  const isAuthenticated = await isAdminAuthenticated();
  
  if (!isAuthenticated) {
    redirect('/admin/login');
  }

  // Redirect to dashboard by default
  redirect('/admin/dashboard');
}

