'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewEUProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    supplier_sku: '',
    category: '',
    tags: '',
    images: '',
    eur_price: '',
    gbp_price: '',
    stock_level: '',
    is_active: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/admin/products/eu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
          images: formData.images.split(',').map(i => i.trim()).filter(Boolean),
          eur_price: parseFloat(formData.eur_price),
          gbp_price: parseFloat(formData.gbp_price),
          stock_level: parseInt(formData.stock_level, 10),
        }),
      });

      if (response.ok) {
        router.push('/admin/products/eu');
      } else {
        const error = await response.json();
        alert(`Error: ${error.message || 'Failed to create product'}`);
      }
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Failed to create product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Link
            href="/admin/products/eu"
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            ← Back to EU & UK Products
          </Link>
        </div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          🇪🇺🇬🇧 Add New Product - EU & UK
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Create a new product for the European Union and United Kingdom markets
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="Enter product name"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="Enter product description"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Supplier SKU *
            </label>
            <input
              type="text"
              required
              value={formData.supplier_sku}
              onChange={(e) => setFormData({ ...formData, supplier_sku: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="e.g., SUP-12345"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Category
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="e.g., Electronics"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="e.g., featured, new, sale"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Image Paths (comma-separated MinIO paths)
            </label>
            <input
              type="text"
              value={formData.images}
              onChange={(e) => setFormData({ ...formData, images: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="e.g., products/image1.jpg, products/image2.jpg"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Enter MinIO object paths (e.g., products/product-name.jpg)
            </p>
          </div>

          {/* EU & UK Pricing */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 mt-6">EU & UK Pricing</h2>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              EUR Price *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">€</span>
              <input
                type="number"
                step="0.01"
                required
                value={formData.eur_price}
                onChange={(e) => setFormData({ ...formData, eur_price: e.target.value })}
                className="w-full pl-8 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              GBP Price (Auto-calculated)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">£</span>
              <input
                type="number"
                step="0.01"
                value={formData.gbp_price}
                onChange={(e) => setFormData({ ...formData, gbp_price: e.target.value })}
                className="w-full pl-8 pr-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
                placeholder={formData.eur_price ? (parseFloat(formData.eur_price) * 0.85).toFixed(2) : '0.00'}
                readOnly
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              GBP price is calculated automatically (EUR × 0.85). You can override it.
            </p>
          </div>

          {/* Inventory */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 mt-6">Inventory & Status</h2>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Stock Level *
            </label>
            <input
              type="number"
              required
              min="0"
              value={formData.stock_level}
              onChange={(e) => setFormData({ ...formData, stock_level: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Status
            </label>
            <select
              value={formData.is_active ? 'active' : 'inactive'}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.value === 'active' })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* GDPR Notice */}
          <div className="md:col-span-2">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">GDPR Compliance</h3>
              <p className="text-sm text-blue-800 dark:text-blue-300">
                Products created for EU & UK markets must comply with GDPR regulations. 
                Ensure all product data is accurate and customer data handling follows GDPR guidelines.
              </p>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="md:col-span-2 flex gap-4 mt-6">
            <button
              type="submit"
              disabled={loading}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Product'}
            </button>
            <Link
              href="/admin/products/eu"
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

