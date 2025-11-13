'use client';

import { useState } from 'react';
import { Save, Globe, CreditCard, Database, Image, Bell, BarChart3, Key } from 'lucide-react';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    // General
    siteName: 'Bvado',
    siteDescription: 'Your trusted e-commerce platform',
    supportEmail: 'support@bvado.com',
    
    // Regional
    defaultRegion: 'us',
    enableAutoRegionDetection: true,
    
    // Payment - Stripe US
    stripeUSEnabled: true,
    stripeUSSecretKey: '',
    stripeUSWebhookSecret: '',
    stripeUSPublishableKey: '',
    
    // Payment - Stripe EU
    stripeEUEnabled: true,
    stripeEUSecretKey: '',
    stripeEUWebhookSecret: '',
    stripeEUPublishableKey: '',
    
    enableTestMode: true,
    
    // Analytics - Google Analytics 4
    ga4Enabled: true,
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '',
    
    // Analytics - Matomo
    matomoEnabled: false,
    matomoUrl: process.env.NEXT_PUBLIC_MATOMO_URL || '',
    matomoSiteId: process.env.NEXT_PUBLIC_MATOMO_SITE_ID || '',
    
    // Inventory
    lowStockThreshold: 10,
    enableStockAlerts: true,
    
    // Images
    imgproxyUrl: process.env.NEXT_PUBLIC_IMGPROXY_URL || '',
    minioEndpoint: process.env.NEXT_PUBLIC_MINIO_ENDPOINT || '',
    minioBucket: process.env.NEXT_PUBLIC_MINIO_BUCKET || 'bvado',
    
    // Notifications
    orderNotifications: true,
    lowStockNotifications: true,
    refundNotifications: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // In a real app, this would save to database or API
    setTimeout(() => {
      alert('Settings saved successfully! (Note: This is a demo - settings are not persisted)');
      setLoading(false);
    }, 1000);
  };

  const SettingSection = ({ 
    title, 
    icon: Icon, 
    children 
  }: { 
    title: string; 
    icon: any; 
    children: React.ReactNode;
  }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      {children}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configure your Bvado platform settings
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* General Settings */}
        <SettingSection title="General Settings" icon={Globe}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">
                Site Description
              </label>
              <textarea
                rows={3}
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
          </div>
        </SettingSection>

        {/* Regional Settings */}
        <SettingSection title="Regional Settings" icon={Globe}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Default Region
              </label>
              <select
                value={settings.defaultRegion}
                onChange={(e) => setSettings({ ...settings, defaultRegion: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              >
                <option value="us">US & Canada</option>
                <option value="eu">EU & UK</option>
              </select>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="autoRegion"
                checked={settings.enableAutoRegionDetection}
                onChange={(e) => setSettings({ ...settings, enableAutoRegionDetection: e.target.checked })}
                className="w-4 h-4 text-primary rounded focus:ring-primary"
              />
              <label htmlFor="autoRegion" className="ml-2 text-sm">
                Enable Automatic Region Detection
              </label>
            </div>
          </div>
        </SettingSection>

        {/* Stripe Settings */}
        <SettingSection title="Stripe Payment Configuration" icon={CreditCard}>
          <div className="space-y-6">
            {/* Stripe US */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🇺🇸🇨🇦</span>
                  <h3 className="text-lg font-semibold">Stripe US & Canada</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.stripeUSEnabled}
                    onChange={(e) => setSettings({ ...settings, stripeUSEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              {settings.stripeUSEnabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Secret Key (sk_test_... or sk_live_...)
                    </label>
                    <input
                      type="password"
                      value={settings.stripeUSSecretKey}
                      onChange={(e) => setSettings({ ...settings, stripeUSSecretKey: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                      placeholder="sk_test_..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Publishable Key (pk_test_... or pk_live_...)
                    </label>
                    <input
                      type="text"
                      value={settings.stripeUSPublishableKey}
                      onChange={(e) => setSettings({ ...settings, stripeUSPublishableKey: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                      placeholder="pk_test_..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">
                      Webhook Secret (whsec_...)
                    </label>
                    <input
                      type="password"
                      value={settings.stripeUSWebhookSecret}
                      onChange={(e) => setSettings({ ...settings, stripeUSWebhookSecret: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                      placeholder="whsec_..."
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Get this from Stripe Dashboard → Webhooks → Your endpoint → Signing secret
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Stripe EU */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🇪🇺🇬🇧</span>
                  <h3 className="text-lg font-semibold">Stripe EU & UK</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.stripeEUEnabled}
                    onChange={(e) => setSettings({ ...settings, stripeEUEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              {settings.stripeEUEnabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Secret Key (sk_test_... or sk_live_...)
                    </label>
                    <input
                      type="password"
                      value={settings.stripeEUSecretKey}
                      onChange={(e) => setSettings({ ...settings, stripeEUSecretKey: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                      placeholder="sk_test_..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Publishable Key (pk_test_... or pk_live_...)
                    </label>
                    <input
                      type="text"
                      value={settings.stripeEUPublishableKey}
                      onChange={(e) => setSettings({ ...settings, stripeEUPublishableKey: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                      placeholder="pk_test_..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">
                      Webhook Secret (whsec_...)
                    </label>
                    <input
                      type="password"
                      value={settings.stripeEUWebhookSecret}
                      onChange={(e) => setSettings({ ...settings, stripeEUWebhookSecret: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                      placeholder="whsec_..."
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Get this from Stripe Dashboard → Webhooks → Your endpoint → Signing secret
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Test Mode */}
            <div className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div>
                <h3 className="font-medium">Test Mode</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Use Stripe test mode for development (test keys start with sk_test_ or pk_test_)
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.enableTestMode}
                  onChange={(e) => setSettings({ ...settings, enableTestMode: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">How to get Stripe keys:</h4>
              <ol className="list-decimal list-inside text-sm text-blue-800 dark:text-blue-300 space-y-1">
                <li>Go to <a href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener noreferrer" className="underline">Stripe Dashboard → API Keys</a></li>
                <li>Copy your Secret key (starts with sk_test_ or sk_live_)</li>
                <li>Copy your Publishable key (starts with pk_test_ or pk_live_)</li>
                <li>For webhooks: <a href="https://dashboard.stripe.com/webhooks" target="_blank" rel="noopener noreferrer" className="underline">Webhooks → Add endpoint</a></li>
                <li>Set webhook URL to: <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">https://yourdomain.com/api/webhook</code></li>
                <li>Copy the signing secret (starts with whsec_)</li>
              </ol>
            </div>
          </div>
        </SettingSection>

        {/* Inventory Settings */}
        <SettingSection title="Inventory Settings" icon={Database}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Low Stock Threshold
              </label>
              <input
                type="number"
                min="0"
                value={settings.lowStockThreshold}
                onChange={(e) => setSettings({ ...settings, lowStockThreshold: parseInt(e.target.value, 10) })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Alert when stock falls below this number
              </p>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="stockAlerts"
                checked={settings.enableStockAlerts}
                onChange={(e) => setSettings({ ...settings, enableStockAlerts: e.target.checked })}
                className="w-4 h-4 text-primary rounded focus:ring-primary"
              />
              <label htmlFor="stockAlerts" className="ml-2 text-sm">
                Enable Stock Alerts
              </label>
            </div>
          </div>
        </SettingSection>

        {/* Image Storage Settings */}
        <SettingSection title="Image Storage Settings" icon={Image}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                imgproxy URL
              </label>
              <input
                type="url"
                value={settings.imgproxyUrl}
                onChange={(e) => setSettings({ ...settings, imgproxyUrl: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
                placeholder="http://localhost:8080"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                MinIO Endpoint
              </label>
              <input
                type="url"
                value={settings.minioEndpoint}
                onChange={(e) => setSettings({ ...settings, minioEndpoint: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
                placeholder="http://localhost:9000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                MinIO Bucket Name
              </label>
              <input
                type="text"
                value={settings.minioBucket}
                onChange={(e) => setSettings({ ...settings, minioBucket: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
                placeholder="bvado"
              />
            </div>
          </div>
        </SettingSection>

        {/* Analytics Settings */}
        <SettingSection title="Analytics Configuration" icon={BarChart3}>
          <div className="space-y-6">
            {/* Google Analytics 4 */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <h3 className="text-lg font-semibold">Google Analytics 4</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.ga4Enabled}
                    onChange={(e) => setSettings({ ...settings, ga4Enabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              {settings.ga4Enabled && (
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2">
                    Measurement ID (G-XXXXXXXXXX)
                  </label>
                  <input
                    type="text"
                    value={settings.ga4MeasurementId}
                    onChange={(e) => setSettings({ ...settings, ga4MeasurementId: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600 font-mono text-sm"
                    placeholder="G-XXXXXXXXXX"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Find this in Google Analytics → Admin → Data Streams → Measurement ID
                  </p>
                  <div className="mt-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                    <p className="text-xs text-blue-800 dark:text-blue-300">
                      <strong>How to get:</strong> Go to{' '}
                      <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="underline">
                        Google Analytics
                      </a>
                      {' '}→ Admin → Data Streams → Select your stream → Copy Measurement ID
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Matomo */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.4c5.302 0 9.6 4.298 9.6 9.6S17.302 21.6 12 21.6 2.4 17.302 2.4 12 6.698 2.4 12 2.4z"/>
                    <path d="M12 4.8c-3.978 0-7.2 3.222-7.2 7.2s3.222 7.2 7.2 7.2 7.2-3.222 7.2-7.2-3.222-7.2-7.2-7.2zm0 2.4c2.65 0 4.8 2.15 4.8 4.8s-2.15 4.8-4.8 4.8S7.2 14.65 7.2 12 9.35 7.2 12 7.2z"/>
                  </svg>
                  <h3 className="text-lg font-semibold">Matomo Analytics</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.matomoEnabled}
                    onChange={(e) => setSettings({ ...settings, matomoEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              {settings.matomoEnabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Matomo URL
                    </label>
                    <input
                      type="url"
                      value={settings.matomoUrl}
                      onChange={(e) => setSettings({ ...settings, matomoUrl: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
                      placeholder="https://your-matomo-instance.com"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Your Matomo instance URL (without trailing slash)
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Site ID
                    </label>
                    <input
                      type="number"
                      value={settings.matomoSiteId}
                      onChange={(e) => setSettings({ ...settings, matomoSiteId: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:border-gray-600"
                      placeholder="1"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Your Matomo site ID (usually 1, 2, 3, etc.)
                    </p>
                  </div>
                  <div className="md:col-span-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                    <p className="text-xs text-blue-800 dark:text-blue-300">
                      <strong>How to get:</strong> Log into your Matomo instance → Administration → Websites → 
                      Your website → Copy the Site ID. The URL is your Matomo instance base URL.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Analytics Setup Tips:</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 list-disc list-inside">
                <li>Google Analytics 4 is recommended for comprehensive e-commerce tracking</li>
                <li>Matomo is privacy-focused and GDPR-compliant (good for EU customers)</li>
                <li>You can use both simultaneously for redundancy</li>
                <li>Analytics will only track when enabled and properly configured</li>
              </ul>
            </div>
          </div>
        </SettingSection>

        {/* Notification Settings */}
        <SettingSection title="Notification Settings" icon={Bell}>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium">Order Notifications</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Get notified when new orders are placed
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.orderNotifications}
                  onChange={(e) => setSettings({ ...settings, orderNotifications: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium">Low Stock Notifications</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Get notified when products are low in stock
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.lowStockNotifications}
                  onChange={(e) => setSettings({ ...settings, lowStockNotifications: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium">Refund Notifications</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Get notified when refunds are processed
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.refundNotifications}
                  onChange={(e) => setSettings({ ...settings, refundNotifications: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </SettingSection>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}

