import { REGIONS } from '@/config/constants';
import { getFeaturedProducts } from '@/lib/data/product';
import { getActiveBanners } from '@/lib/data/banner';
import ProductCard from '@/components/product/ProductCard';
import BannerSlider from '@/components/layout/BannerSlider';

export default async function USHomePage() {
  const [featuredProducts, banners] = await Promise.all([
    getFeaturedProducts(REGIONS.US, 8),
    getActiveBanners(REGIONS.US),
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Banner Slider */}
      <BannerSlider region={REGIONS.US} banners={banners} />
      
      {/* Featured Products Section */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const regionalData = product.regional_data.find((rd) => rd.region_code === REGIONS.US);
            if (!regionalData) return null;
            
            const productId = product._id 
              ? (typeof product._id === 'string' ? product._id : String(product._id))
              : '';
            
            return (
              <ProductCard
                key={productId}
                product={product}
                region={REGIONS.US}
                regionalData={regionalData}
              />
            );
          })}
        </div>
      </section>

      {/* Transparency Notice */}
      <section className="mt-16 p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
        <h3 className="text-xl font-semibold mb-2">Buyer Protection & Transparency</h3>
        <p className="text-gray-700 dark:text-gray-300">
          All transactions are processed securely through Stripe. We work with trusted third-party suppliers 
          to fulfill your orders. Your payment is protected, and you can request refunds or dispute charges 
          through Stripe&apos;s buyer protection program.
        </p>
      </section>
    </div>
  );
}

