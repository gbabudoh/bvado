import { REGIONS } from '@/config/constants';

export const metadata = {
  title: 'Returns Policy - Bvado',
  description: 'Bvado Returns and Refunds Policy - EU/UK consumer rights and return information.',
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
            <h2 className="text-2xl font-semibold mb-4">1. Your Right to Withdraw (EU/UK Consumer Rights)</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Under EU and UK consumer protection laws, you have the right to withdraw from your purchase within 
              <strong> 14 days</strong> of receiving the goods without giving any reason.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              The withdrawal period will expire 14 days after the day on which you acquire physical possession of 
              the goods. To exercise your right of withdrawal, you must inform us of your decision by clear statement 
              (e.g., by email).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Return Eligibility</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              You may return items within 14 days of delivery for a full refund, provided:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>The item is unused and in its original condition</li>
              <li>The item is in its original packaging with all tags attached</li>
              <li>You have proof of purchase (order confirmation or receipt)</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Note:</strong> You are responsible for the diminished value of goods resulting from handling 
              beyond what is necessary to establish the nature, characteristics, and functioning of the goods.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Exceptions to Right of Withdrawal</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              The right of withdrawal does not apply to:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Goods made to your specifications or clearly personalized</li>
              <li>Sealed goods which are not suitable for return due to health protection or hygiene reasons</li>
              <li>Goods which are inseparably mixed with other items after delivery</li>
              <li>Digital content if you have consented to immediate supply and acknowledged loss of withdrawal right</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. How to Exercise Your Right of Withdrawal</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              To exercise your right of withdrawal:
            </p>
            <ol className="list-decimal list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Notify us of your decision to withdraw by emailing{' '}
                <a href="mailto:returns@bvado.com" className="text-primary hover:underline">
                  returns@bvado.com
                </a>{' '}
                with your order number
              </li>
              <li>We will send you a Return Merchandise Authorization (RMA) number</li>
              <li>Return the goods to us without undue delay and no later than 14 days after notifying us</li>
              <li>You must bear the direct cost of returning the goods unless we have agreed otherwise</li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Refund Process</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We will reimburse you for all payments received from you, including delivery costs (except for 
              additional costs resulting from your choice of a delivery method other than the least expensive 
              standard delivery we offer), without undue delay and in any event not later than:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>14 days after the day we receive back the goods, or</li>
              <li>14 days after the day you provide evidence of having sent back the goods (whichever is earlier)</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We will make the refund using the same means of payment as you used for the initial transaction. 
              You will not incur any fees as a result of the reimbursement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Return Shipping Costs</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              You are responsible for the cost of returning the goods unless:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>The goods are defective or damaged</li>
              <li>We delivered the wrong item</li>
              <li>We failed to inform you about your right of withdrawal</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              In these cases, we will cover the return shipping costs and provide a prepaid return label.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Damaged or Defective Items</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              If you receive damaged or defective goods, you have additional rights under EU/UK consumer law:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Right to repair or replacement</li>
              <li>Right to a price reduction</li>
              <li>Right to reject the goods and receive a full refund</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              Contact us immediately at{' '}
              <a href="mailto:support@bvado.com" className="text-primary hover:underline">
                support@bvado.com
              </a>{' '}
              with photos of the damage or defect.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Extended Warranty and Guarantees</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Under EU/UK law, goods must be:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Of satisfactory quality</li>
              <li>Fit for purpose</li>
              <li>As described</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              You have up to 6 years (in the UK) or 2 years (in the EU) to claim if goods are faulty or not as 
              described, though you may need to prove the fault was present at the time of purchase after 6 months.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              For questions about returns, refunds, or to exercise your rights, please contact us:
            </p>
            <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                <strong>Returns Email:</strong>{' '}
                <a href="mailto:returns@bvado.com" className="text-primary hover:underline">
                  returns@bvado.com
                </a>
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                <strong>Support:</strong>{' '}
                <a href="mailto:support@bvado.com" className="text-primary hover:underline">
                  support@bvado.com
                </a>
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-sm mt-4">
                You also have the right to contact your local consumer protection authority if you have concerns 
                about your rights as a consumer.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

