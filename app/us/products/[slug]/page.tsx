import { notFound } from 'next/navigation';
import { REGIONS } from '@/config/constants';
import { getProductBySlug } from '@/lib/data/product';
import Image from 'next/image';
import { getProductImageUrl } from '@/lib/utils/imgproxy';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug, REGIONS.US);

  if (!product) {
    notFound();
  }

  const regionalData = product.regional_data.find((rd) => rd.region_code === REGIONS.US);
  
  if (!regionalData || !regionalData.is_active) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          {product.images && product.images.length > 0 ? (
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={getProductImageUrl(product.images[0], 'large')}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className="aspect-square w-full rounded-lg bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">No image available</span>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-semibold mb-6">
            {regionalData.currency} {regionalData.price.toFixed(2)}
          </p>
          
          <div className="mb-6">
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Stock Status */}
          <div className="mb-6">
            {regionalData.stock_level > 0 ? (
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                In Stock ({regionalData.stock_level} available)
              </span>
            ) : (
              <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                Out of Stock
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            disabled={regionalData.stock_level === 0}
            className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {regionalData.stock_level > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}

