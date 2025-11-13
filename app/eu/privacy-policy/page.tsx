import { REGIONS } from '@/config/constants';

export const metadata = {
  title: 'Privacy Policy - Bvado',
  description: 'Bvado Privacy Policy - GDPR compliant privacy policy for EU/UK customers.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Welcome to Bvado (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy 
              and ensuring you have a positive experience on our website. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you visit our website, in accordance with the General 
              Data Protection Regulation (GDPR) and UK GDPR.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              By using our website, you consent to the data practices described in this policy. If you do not agree 
              with the data practices described in this policy, you should not use our website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Data Controller</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Bvado is the data controller responsible for your personal data. If you have any questions about this 
              Privacy Policy or our data practices, please contact us at{' '}
              <a href="mailto:privacy@bvado.com" className="text-primary hover:underline">
                privacy@bvado.com
              </a>.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Information We Collect</h2>
            <h3 className="text-xl font-semibold mb-3">3.1 Personal Data</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Name and contact information (email address, phone number)</li>
              <li>Shipping and billing addresses</li>
              <li>Payment information (processed securely through Stripe)</li>
              <li>Account credentials (if you create an account)</li>
              <li>Order history and preferences</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">3.2 Automatically Collected Data</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              When you visit our website, we automatically collect certain information, including:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>IP address and geographic location</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Legal Basis for Processing</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Under GDPR, we process your personal data based on the following legal bases:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li><strong>Contractual Necessity:</strong> To fulfill orders and provide services you request</li>
              <li><strong>Legitimate Interests:</strong> To improve our website, prevent fraud, and ensure security</li>
              <li><strong>Consent:</strong> For marketing communications and non-essential cookies (you can withdraw consent at any time)</li>
              <li><strong>Legal Obligation:</strong> To comply with applicable laws and regulations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. How We Use Your Information</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>Send you marketing communications (only with your explicit consent)</li>
              <li>Improve our website and user experience</li>
              <li>Detect and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Information Sharing and Disclosure</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We do not sell your personal data. We may share your information with:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li><strong>Payment Processors:</strong> Stripe processes your payments securely</li>
              <li><strong>Shipping Providers:</strong> We share shipping information with carriers to fulfill orders</li>
              <li><strong>Dropshipping Partners:</strong> Third-party suppliers who fulfill your orders</li>
              <li><strong>Service Providers:</strong> Companies that help us operate our business (data processors)</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              All third-party processors are contractually obligated to protect your data and use it only for specified purposes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Your Rights Under GDPR/UK GDPR</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              You have the following rights regarding your personal data:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li><strong>Right of Access:</strong> Request a copy of your personal data we hold</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your personal data (&quot;right to be forgotten&quot;)</li>
              <li><strong>Right to Restrict Processing:</strong> Request limitation of how we use your data</li>
              <li><strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format</li>
              <li><strong>Right to Object:</strong> Object to processing based on legitimate interests</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for processing that requires it</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              To exercise these rights, please contact us at{' '}
              <a href="mailto:privacy@bvado.com" className="text-primary hover:underline">
                privacy@bvado.com
              </a>. We will respond to your request within one month.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              You also have the right to lodge a complaint with your local data protection authority if you believe 
              we have not handled your personal data in accordance with GDPR.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Data Retention</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We retain your personal data only for as long as necessary to fulfill the purposes outlined in this 
              Privacy Policy, unless a longer retention period is required or permitted by law.
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Order information: Retained for 7 years for tax and accounting purposes</li>
              <li>Account information: Retained while your account is active</li>
              <li>Marketing data: Retained until you withdraw consent or opt-out</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Data Security</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We implement appropriate technical and organizational measures to protect your personal data against 
              unauthorized access, alteration, disclosure, or destruction, including:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li>Encryption of data in transit (SSL/TLS)</li>
              <li>Secure storage of data at rest</li>
              <li>Regular security assessments</li>
              <li>Access controls and authentication</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300">
              All payment information is processed securely through Stripe and is never stored on our servers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Cookies and Tracking Technologies</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We use cookies and similar tracking technologies. Under GDPR, we require your explicit consent for 
              non-essential cookies. You can manage your cookie preferences at any time.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              We use cookies for:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
              <li><strong>Essential:</strong> Required for website functionality (no consent needed)</li>
              <li><strong>Analytics:</strong> To understand website usage (requires consent)</li>
              <li><strong>Marketing:</strong> For advertising and personalization (requires consent)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. International Data Transfers</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Your personal data may be transferred to and processed in countries outside the EEA/UK. We ensure 
              appropriate safeguards are in place, such as Standard Contractual Clauses (SCCs) or adequacy decisions, 
              to protect your data in accordance with GDPR requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Children&apos;s Privacy</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Our website is not intended for children under the age of 16. We do not knowingly collect personal 
              data from children. If you are a parent or guardian and believe your child has provided us with personal 
              data, please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Changes to This Privacy Policy</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by 
              posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. For significant 
              changes, we may also notify you by email.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">14. Contact Us</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              If you have any questions about this Privacy Policy, wish to exercise your rights, or have concerns 
              about how we handle your data, please contact us:
            </p>
            <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                <strong>Data Protection Officer:</strong>{' '}
                <a href="mailto:privacy@bvado.com" className="text-primary hover:underline">
                  privacy@bvado.com
                </a>
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                <strong>Support:</strong>{' '}
                <a href="mailto:support@bvado.com" className="text-primary hover:underline">
                  support@bvado.com
                </a>
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-sm mt-4">
                You also have the right to contact your local data protection authority:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-sm mt-2 space-y-1">
                <li>UK: Information Commissioner&apos;s Office (ICO) - https://ico.org.uk</li>
                <li>EU: Your local data protection authority</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

