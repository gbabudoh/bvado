import Link from 'next/link';
import { Region } from '@/config/constants';

interface FooterProps {
  region: Region;
}

export default function Footer({ region }: FooterProps) {
  return (
    <footer className="border-t bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Bvado</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Your trusted e-commerce platform for quality products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${region}`} className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${region}/products`} className="hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href={`/${region}/about`} className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${region}/privacy-policy`} className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={`/${region}/terms`} className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href={`/${region}/returns`} className="hover:text-primary transition-colors">
                  Returns Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@bvado.com" className="hover:text-primary transition-colors">
                  support@bvado.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Bvado. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

