import { REGIONS } from '@/config/constants';

export const metadata = {
  title: 'Returns Policy - Bvado',
  description: 'Bvado Returns and Refunds Policy - Information about returns and refunds.',
};

export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Returns & Refunds Policy</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Return Eligibility</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              You may return most items within 30 days of delivery for a full refund, provided:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>The item is unused, unopened, and in its original packaging</li>
              <li>You have the original receipt or order confirmation</li>
              <li>The item is not a personalized or custom-made product</li>
              <li>The item is not perishable or consumable</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. How to Initiate a Return</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              To initiate a return:
            </p>
            <ol className="list-decimal list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Contact our support team at{' '}
                <a href="mailto:returns@bvado.com" className="text-primary hover:underline">
                  returns@bvado.com
                </a>{' '}
                with your order number
              </li>
              <li>We will provide you with a Return Merchandise Authorization (RMA) number</li>
              <li>Package the item securely with the RMA number visible</li>
              <li>Ship the item to the address provided by our support team</li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Return Shipping</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Return shipping costs are the responsibility of the customer unless the return is due to:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Defective or damaged items</li>
              <li>Wrong item received</li>
              <li>Our error in processing your order</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              In these cases, we will provide a prepaid return shipping label.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Refund Process</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Once we receive and inspect your returned item:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>We will process your refund within 5-10 business days</li>
              <li>Refunds will be issued to the original payment method</li>
              <li>You will receive an email confirmation when the refund is processed</li>
              <li>It may take 5-10 business days for the refund to appear in your account</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Non-Refundable Items</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              The following items are not eligible for return:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Personalized or custom-made products</li>
              <li>Perishable goods</li>
              <li>Digital products or software</li>
              <li>Items damaged by misuse or normal wear and tear</li>
              <li>Items returned without original packaging</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Exchanges</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We currently do not offer direct exchanges. To exchange an item:
            </p>
            <ol className="list-decimal list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Return the original item following our return process</li>
              <li>Place a new order for the desired item</li>
            </ol>
            <p className="text-gray-700 dark:text-gray-300">
              We will process your refund promptly so you can use it for your new order.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Damaged or Defective Items</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              If you receive a damaged or defective item:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Contact us immediately at{' '}
                <a href="mailto:support@bvado.com" className="text-primary hover:underline">
                  support@bvado.com
                </a>
              </li>
              <li>Include photos of the damage or defect</li>
              <li>We will arrange for a replacement or full refund</li>
              <li>We will cover all return shipping costs</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Late or Missing Refunds</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              If you haven&apos;t received your refund within 10 business days:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Check your bank account or credit card statement</li>
              <li>Contact your bank or credit card company</li>
              <li>
                Contact us at{' '}
                <a href="mailto:support@bvado.com" className="text-primary hover:underline">
                  support@bvado.com
                </a>{' '}
                if the issue persists
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              For questions about returns or refunds, please contact us:
            </p>
            <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                <strong>Returns Email:</strong>{' '}
                <a href="mailto:returns@bvado.com" className="text-primary hover:underline">
                  returns@bvado.com
                </a>
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Support:</strong>{' '}
                <a href="mailto:support@bvado.com" className="text-primary hover:underline">
                  support@bvado.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

