import { REGIONS } from '@/config/constants';

export const metadata = {
  title: 'Terms of Service - Bvado',
  description: 'Bvado Terms of Service - Terms and conditions for using our platform.',
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              By accessing or using Bvado&apos;s website and services, you agree to be bound by these Terms of Service 
              and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited 
              from using or accessing this site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Use License</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Permission is granted to temporarily access the materials on Bvado&apos;s website for personal, 
              non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under 
              this license you may not:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Products and Services</h2>
            <h3 className="text-xl font-semibold mb-3">3.1 Product Information</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We strive to provide accurate product descriptions and pricing. However, we do not warrant that product 
              descriptions or other content on this site is accurate, complete, reliable, current, or error-free.
            </p>

            <h3 className="text-xl font-semibold mb-3">3.2 Pricing</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              All prices are displayed in EUR (European Union) or GBP (United Kingdom) and are subject to change 
              without notice. We reserve the right to modify prices at any time.
            </p>

            <h3 className="text-xl font-semibold mb-3">3.3 Third-Party Suppliers</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We work with trusted third-party suppliers to fulfill orders. By purchasing from Bvado, you acknowledge 
              that products may be shipped directly from our suppliers. We act as an intermediary and are not 
              responsible for supplier delays or issues beyond our control.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Orders and Payment</h2>
            <h3 className="text-xl font-semibold mb-3">4.1 Order Acceptance</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Your order is an offer to purchase products from us. We reserve the right to accept or reject your order 
              for any reason, including product availability, errors in pricing or product information, or fraud prevention.
            </p>

            <h3 className="text-xl font-semibold mb-3">4.2 Payment</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              All payments are processed securely through Stripe. By providing payment information, you represent that 
              you are authorized to use the payment method. We reserve the right to refuse or cancel any order at any 
              time for reasons including but not limited to product availability, errors in pricing, or suspected fraud.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Shipping and Delivery</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Shipping times and costs are displayed during checkout. Delivery times are estimates and not guaranteed. 
              We are not responsible for delays caused by shipping carriers or customs. Risk of loss and title for 
              products pass to you upon delivery to the carrier.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Returns and Refunds</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Please review our{' '}
              <a href="/eu/returns" className="text-primary hover:underline">
                Returns Policy
              </a>{' '}
              for detailed information about returns and refunds. All returns are subject to the terms outlined in 
              that policy. Under EU/UK consumer protection laws, you have the right to withdraw from your purchase 
              within 14 days of receipt.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Buyer Protection</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              All transactions are processed securely through Stripe, which provides buyer protection. You may dispute 
              charges or request refunds through Stripe&apos;s dispute resolution process. We will work with you to 
              resolve any issues fairly and in accordance with EU/UK consumer protection regulations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. User Accounts</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              If you create an account, you are responsible for maintaining the confidentiality of your account and 
              password. You agree to accept responsibility for all activities that occur under your account.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Prohibited Uses</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              You may not use our website:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>In any way that violates any applicable law or regulation</li>
              <li>To transmit any malicious code or viruses</li>
              <li>To attempt to gain unauthorized access to any part of the website</li>
              <li>To interfere with or disrupt the website or servers</li>
              <li>For any fraudulent or illegal purpose</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Limitation of Liability</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              To the fullest extent permitted by applicable law, Bvado shall not be liable for any indirect, incidental, 
              special, consequential, or punitive damages. However, nothing in these terms excludes or limits our liability 
              for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded 
              by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Indemnification</h2>
            <p className="text-gray-700 dark:text-gray-300">
              You agree to indemnify and hold harmless Bvado, its officers, directors, employees, and agents from 
              any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of your use 
              of the website or violation of these Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Governing Law</h2>
            <p className="text-gray-700 dark:text-gray-300">
              These Terms shall be governed by and construed in accordance with the laws of the European Union and 
              United Kingdom, without regard to its conflict of law provisions. Any disputes arising from these terms 
              shall be subject to the exclusive jurisdiction of the courts of the European Union or United Kingdom.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Changes to Terms</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We reserve the right to modify these Terms of Service at any time. We will notify users of any material 
              changes by posting the updated terms on this page. Your continued use of the website after changes 
              constitutes acceptance of the new terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">14. Contact Information</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Email:</strong>{' '}
                <a href="mailto:legal@bvado.com" className="text-primary hover:underline">
                  legal@bvado.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

