import { Suspense } from 'react';
import { REGIONS, REGION_DEFAULT_CURRENCY } from '@/config/constants';
import { getAllProducts, getProductCategories, getProductTags, getPriceRange } from '@/lib/data/product';
import ProductCard from '@/components/product/ProductCard';
import ProductFilters from '@/components/product/ProductFilters';
import ProductViewControls from '@/components/product/ProductViewControls';
import CurrencySwitcher from '@/components/product/CurrencySwitcher';
import ProductsPageClient from '@/components/product/ProductsPageClient';

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
    page?: string;
    minPrice?: string;
    maxPrice?: string;
    tags?: string;
    inStock?: string;
    perPage?: string;
    view?: string;
    currency?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const category = params.category || '';
  const search = params.search || '';
  const sortBy = (params.sort as 'newest' | 'price-low' | 'price-high' | 'name' | 'name-desc') || 'newest';
  const page = parseInt(params.page || '1', 10);
  const perPage = parseInt(params.perPage || '20', 10);
  const minPrice = params.minPrice ? parseFloat(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? parseFloat(params.maxPrice) : undefined;
  const tags = params.tags ? params.tags.split(',').filter(Boolean) : [];
  const inStock = params.inStock === 'true';
  const view = params.view || 'grid';
  const selectedCurrency = params.currency || REGION_DEFAULT_CURRENCY[REGIONS.EU];
  
  const skip = (page - 1) * perPage;

  const [{ products, total }, categories, allTags, priceRange] = await Promise.all([
    getAllProducts(REGIONS.EU, {
      category: category || undefined,
      search: search || undefined,
      sortBy,
      minPrice,
      maxPrice,
      tags: tags.length > 0 ? tags : undefined,
      inStock: inStock || undefined,
      limit: perPage,
      skip,
    }),
    getProductCategories(REGIONS.EU),
    getProductTags(REGIONS.EU),
    getPriceRange(REGIONS.EU),
  ]);

  const totalPages = Math.ceil(total / perPage);
  
  // Calculate active filters count
  const activeFiltersCount = [
    category,
    search,
    minPrice !== undefined,
    maxPrice !== undefined,
    tags.length > 0,
    inStock,
  ].filter(Boolean).length;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* EU/UK Specific Header */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-yellow-50 dark:from-blue-900/20 dark:to-yellow-900/20 border-l-4 border-primary p-6 rounded-lg mb-6">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            🇪🇺🇬🇧 Products for Europe & UK
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Shop with confidence - Prices shown in EUR and GBP. Free shipping on orders over €50. GDPR compliant.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-gray-100">{total}</strong> {total === 1 ? 'product' : 'products'} found
              {activeFiltersCount > 0 && ` • ${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} active`}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Suspense fallback={<div className="h-10 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />}>
              <CurrencySwitcher
                region={REGIONS.EU}
                currentCurrency={selectedCurrency}
              />
            </Suspense>
            <Suspense fallback={<div className="h-10 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />}>
              <ProductViewControls 
                region={REGIONS.EU}
                currentView={view}
                currentPerPage={perPage}
                searchParams={params}
              />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <Suspense fallback={<div className="lg:w-72 h-96 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />}>
          <ProductFilters
            region={REGIONS.EU}
            categories={categories}
            tags={allTags}
            priceRange={priceRange}
            currentCategory={category}
            currentSearch={search}
            currentSort={sortBy}
            activeFiltersCount={activeFiltersCount}
          />
        </Suspense>

        {/* Products Grid/List */}
        <main className="flex-1">
          {products.length > 0 ? (
            <>
              <div className={
                view === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              }>
                {products.map((product) => {
                  const regionalData = product.regional_data.find(
                    (rd) => rd.region_code === REGIONS.EU
                  );
                  if (!regionalData) return null;

                  const productId = product._id
                    ? typeof product._id === 'string'
                      ? product._id
                      : String(product._id)
                    : '';

                  return (
                    <ProductCard
                      key={productId}
                      product={product}
                      region={REGIONS.EU}
                      regionalData={regionalData}
                      view={view}
                      selectedCurrency={selectedCurrency}
                    />
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <ProductsPageClient
                  region={REGIONS.EU}
                  page={page}
                  totalPages={totalPages}
                  total={total}
                  perPage={perPage}
                  params={params}
                />
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                No products found
              </p>
              <p className="text-gray-500 dark:text-gray-500 mb-6">
                Try adjusting your filters or search terms
              </p>
              <a
                href="/eu/products"
                className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                Clear All Filters
              </a>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
