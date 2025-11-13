'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import type { Region } from '@/config/constants';
import { getOptimizedImageUrl } from '@/lib/utils/imgproxy';
import Link from 'next/link';

// Helper function to get image URL (handles both MinIO paths and external URLs)
function getBannerImageUrl(imageUrl: string, options: { width: number; height: number; quality: number }) {
  // If it's already a full URL (http/https), use it directly
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }
  // Otherwise, use imgproxy for MinIO paths
  return getOptimizedImageUrl(imageUrl, options.width, options.height);
}

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image_url: string;
  link_url?: string;
  link_text?: string;
}

interface BannerSliderProps {
  region: Region;
  banners: Banner[];
}

export default function BannerSlider({ region, banners }: BannerSliderProps) {
  // If no banners, show a default banner
  if (!banners || banners.length === 0) {
    return (
      <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden bg-gradient-to-r from-primary-600 to-primary-400 mb-8">
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {region === 'us' ? 'Welcome to Bvado US' : 'Welcome to Bvado EU'}
            </h1>
            <p className="text-xl md:text-2xl">Discover quality products at great prices</p>
          </div>
        </div>
      </div>
    );
  }

  // Single banner - no slider needed
  if (banners.length === 1) {
    const banner = banners[0];
    const content = (
      <div
        className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${getBannerImageUrl(banner.image_url, { width: 1200, height: 600, quality: 85 })})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative h-full flex items-center justify-center text-white p-8">
          <div className="text-center max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{banner.title}</h1>
            {banner.subtitle && (
              <p className="text-lg md:text-2xl mb-6">{banner.subtitle}</p>
            )}
            {banner.description && (
              <p className="text-base md:text-lg mb-6 opacity-90">{banner.description}</p>
            )}
            {banner.link_url && (
              <Link
                href={banner.link_url}
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors font-medium"
              >
                {banner.link_text || 'Learn More'}
              </Link>
            )}
          </div>
        </div>
      </div>
    );

    return <div className="mb-8">{content}</div>;
  }

  // Multiple banners - use Swiper
  return (
    <div className="mb-8">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        loop={banners.length > 1}
        className="banner-swiper rounded-lg overflow-hidden"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner._id}>
            <div
              className="relative w-full h-64 md:h-96 bg-cover bg-center"
              style={{
                backgroundImage: `url(${getBannerImageUrl(banner.image_url, { width: 1200, height: 600, quality: 85 })})`,
              }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative h-full flex items-center justify-center text-white p-8">
                <div className="text-center max-w-3xl">
                  <h1 className="text-3xl md:text-5xl font-bold mb-4">{banner.title}</h1>
                  {banner.subtitle && (
                    <p className="text-lg md:text-2xl mb-6">{banner.subtitle}</p>
                  )}
                  {banner.description && (
                    <p className="text-base md:text-lg mb-6 opacity-90">{banner.description}</p>
                  )}
                  {banner.link_url && (
                    <Link
                      href={banner.link_url}
                      className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors font-medium"
                    >
                      {banner.link_text || 'Learn More'}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .banner-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
        }
        .banner-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: var(--bvado-primary);
        }
        .banner-swiper .swiper-button-next,
        .banner-swiper .swiper-button-prev {
          color: white;
        }
        .banner-swiper .swiper-button-next:after,
        .banner-swiper .swiper-button-prev:after {
          font-size: 24px;
        }
      `}</style>
    </div>
  );
}
