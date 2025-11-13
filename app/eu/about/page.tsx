import { REGIONS } from '@/config/constants';

export const metadata = {
  title: 'About Us - Bvado',
  description: 'Learn about Bvado - your trusted e-commerce platform for quality products with buyer protection.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">About Bvado</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Your trusted e-commerce platform connecting you with quality products from around the world
        </p>
      </div>

      {/* Mission Section */}
      <section className="mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            At Bvado, we believe that everyone deserves access to quality products at fair prices. 
            Our mission is to create a seamless shopping experience that connects customers with trusted 
            suppliers while ensuring complete transparency and buyer protection.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            We operate with integrity, prioritizing customer satisfaction and building long-term 
            relationships based on trust and reliability.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">How Bvado Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Browse Products</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Explore our curated selection of quality products, each verified for authenticity and quality.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Checkout</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Complete your purchase through our secure Stripe payment system with full buyer protection.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your order is processed and shipped directly from our trusted suppliers for quick delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Transparency</h3>
              <p className="text-gray-700 dark:text-gray-300">
                We believe in complete transparency about our business model, pricing, and supplier relationships. 
                No hidden fees, no surprises.
              </p>
            </div>
            <div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Buyer Protection</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Every transaction is protected through Stripe&apos;s secure payment system. You can dispute charges 
                or request refunds if needed.
              </p>
            </div>
            <div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">GDPR Compliance</h3>
              <p className="text-gray-700 dark:text-gray-300">
                We are fully compliant with GDPR and UK GDPR regulations. Your data privacy and rights are 
                protected at all times.
              </p>
            </div>
            <div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Customer First</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Your satisfaction is our priority. We&apos;re committed to providing excellent customer service 
                and resolving any issues quickly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Focus */}
      <section className="mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Serving Europe & UK</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            Bvado EU/UK is dedicated to serving customers across the European Union and United Kingdom. 
            We understand the unique needs of European shoppers and work with suppliers who can provide 
            fast, reliable shipping to these regions.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            All prices are displayed in EUR or GBP, and we are fully compliant with GDPR and UK GDPR 
            regulations to protect your privacy and personal data.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            You have the right to access, rectify, or delete your personal data at any time. 
            For more information, please see our{' '}
            <a href="/eu/privacy-policy" className="text-primary hover:underline font-medium">
              Privacy Policy
            </a>.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          We&apos;re here to help! Reach out to our support team anytime.
        </p>
        <a
          href="mailto:support@bvado.com"
          className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
        >
          Contact Support
        </a>
      </section>
    </div>
  );
}

