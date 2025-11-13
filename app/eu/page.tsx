import { REGIONS } from '@/config/constants';
import { getFeaturedProducts } from '@/lib/data/product';
import { getActiveBanners } from '@/lib/data/banner';
import ProductCard from '@/components/product/ProductCard';
import BannerSlider from '@/components/layout/BannerSlider';

export default async function EUHomePage() {
  const [featuredProducts, banners] = await Promise.all([
    getFeaturedProducts(REGIONS.EU, 8),
    getActiveBanners(REGIONS.EU),
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Banner Slider */}
      <BannerSlider region={REGIONS.EU} banners={banners} />
      
      {/* Featured Products Section */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const regionalData = product.regional_data.find((rd) => rd.region_code === REGIONS.EU);
            if (!regionalData) return null;
            
            const productId = product._id 
              ? (typeof product._id === 'string' ? product._id : String(product._id))
              : '';
            
            return (
              <ProductCard
                key={productId}
                product={product}
                region={REGIONS.EU}
                regionalData={regionalData}
              />
            );
          })}
        </div>
      </section>

      {/* GDPR Transparency Notice */}
      <section className="mt-16 p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
        <h3 className="text-xl font-semibold mb-2">GDPR Compliance & Buyer Protection</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          We are committed to protecting your privacy and personal data in accordance with GDPR and UK GDPR regulations. 
          All transactions are processed securely through Stripe, and we work with trusted third-party suppliers 
          to fulfill your orders.
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          You have the right to access, rectify, or delete your personal data at any time. 
          For more information, please see our{' '}
          <a href="/eu/privacy-policy" className="underline font-medium">Privacy Policy</a>.
        </p>
      </section>
    </div>
  );
}

