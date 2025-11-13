import Link from 'next/link';
import Image from 'next/image';
import { ProductLean, IRegionalData } from '@/lib/models/Product';
import { Region } from '@/config/constants';
import { getProductImageUrl } from '@/lib/utils/imgproxy';
import { convertCurrency, formatCurrency, getRegionCurrencies } from '@/lib/utils/currency';

interface ProductCardProps {
  product: ProductLean;
  region: Region;
  regionalData: IRegionalData;
  view?: 'grid' | 'list';
  selectedCurrency?: string;
}

export default function ProductCard({ product, region, regionalData, view = 'grid', selectedCurrency }: ProductCardProps) {
  // Handle _id which can be ObjectId, string, or unknown when using .lean()
  const productId = product._id 
    ? (typeof product._id === 'string' ? product._id : String(product._id))
    : '';
  const productSlug = productId;
  const imageUrl = product.images && product.images.length > 0
    ? getProductImageUrl(product.images[0], view === 'list' ? 'thumbnail' : 'medium')
    : null;

  // Currency handling
  const currencies = getRegionCurrencies(region);
  const displayCurrency = selectedCurrency || regionalData.currency;
  const basePrice = regionalData.price;
  const displayPrice = displayCurrency === regionalData.currency
    ? basePrice
    : convertCurrency(basePrice, regionalData.currency, displayCurrency);
  
  // Get alternate currency price for display
  const alternateCurrency = currencies.find(c => c !== displayCurrency);
  const alternatePrice = alternateCurrency
    ? convertCurrency(basePrice, regionalData.currency, alternateCurrency)
    : null;

  if (view === 'list') {
    return (
      <Link href={`/${region}/products/${productSlug}`}>
        <div className="group cursor-pointer border rounded-lg overflow-hidden hover:shadow-lg transition-shadow flex gap-4 p-4">
          {/* Product Image */}
          <div className="relative w-32 h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                No image
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">
                {product.description}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xl font-bold">
                  {formatCurrency(displayPrice, displayCurrency)}
                </div>
                {alternatePrice && alternateCurrency && (
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {formatCurrency(alternatePrice, alternateCurrency)}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                {product.category && (
                  <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
                    {product.category}
                  </span>
                )}
                {regionalData.stock_level > 0 ? (
                  <span className="text-xs text-green-600 font-medium">In Stock</span>
                ) : (
                  <span className="text-xs text-red-600 font-medium">Out of Stock</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/${region}/products/${productSlug}`}>
      <div className="group cursor-pointer border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
        {/* Product Image */}
        <div className="relative aspect-square w-full bg-gray-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold">
                {formatCurrency(displayPrice, displayCurrency)}
              </div>
              {alternatePrice && alternateCurrency && (
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {formatCurrency(alternatePrice, alternateCurrency)}
                </div>
              )}
            </div>
            {regionalData.stock_level > 0 ? (
              <span className="text-xs text-green-600">In Stock</span>
            ) : (
              <span className="text-xs text-red-600">Out of Stock</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

