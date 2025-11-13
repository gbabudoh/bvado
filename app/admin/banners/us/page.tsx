'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, EyeOff, ArrowUp, ArrowDown } from 'lucide-react';
import { REGIONS } from '@/config/constants';
import { getOptimizedImageUrl } from '@/lib/utils/imgproxy';

interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image_url: string;
  link_url?: string;
  link_text?: string;
  region: string;
  is_active: boolean;
  display_order: number;
  start_date?: string;
  end_date?: string;
  created_at: string;
  updated_at: string;
}

export default function AdminUSBannersPage() {
  const router = useRouter();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/banners?region=${REGIONS.US}`);
      const data = await response.json();

      if (response.ok) {
        setBanners(data.banners);
      } else {
        setError(data.error || 'Failed to fetch banners');
      }
    } catch (err) {
      setError('Failed to fetch banners');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/admin/banners/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: !currentStatus }),
      });

      if (response.ok) {
        fetchBanners();
      } else {
        alert('Failed to update banner');
      }
    } catch (err) {
      alert('Failed to update banner');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this banner?')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/banners/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchBanners();
      } else {
        alert('Failed to delete banner');
      }
    } catch (err) {
      alert('Failed to delete banner');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500">Loading banners...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">US & Canada Banners</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage homepage banners for the US and Canada region
          </p>
        </div>
        <Link
          href="/admin/banners/us/new"
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Banner
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      {banners.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
          <p className="text-gray-500 mb-4">No banners found</p>
          <Link
            href="/admin/banners/us/new"
            className="text-primary hover:underline"
          >
            Create your first banner
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {banners.map((banner) => (
            <div
              key={banner._id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden"
            >
              <div className="flex">
                {/* Banner Preview */}
                <div className="w-64 h-48 flex-shrink-0">
                  <img
                    src={getOptimizedImageUrl(banner.image_url, {
                      width: 400,
                      height: 300,
                      quality: 80,
                    })}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Banner Details */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{banner.title}</h3>
                      {banner.subtitle && (
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {banner.subtitle}
                        </p>
                      )}
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>Order: {banner.display_order}</span>
                        {banner.link_url && (
                          <span>Link: {banner.link_url}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleActive(banner._id, banner.is_active)}
                        className={`p-2 rounded ${
                          banner.is_active
                            ? 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20'
                            : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                        title={banner.is_active ? 'Active' : 'Inactive'}
                      >
                        {banner.is_active ? (
                          <Eye className="w-5 h-5" />
                        ) : (
                          <EyeOff className="w-5 h-5" />
                        )}
                      </button>
                      <Link
                        href={`/admin/banners/us/${banner._id}/edit`}
                        className="p-2 rounded text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        title="Edit"
                      >
                        <Edit className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(banner._id)}
                        className="p-2 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

