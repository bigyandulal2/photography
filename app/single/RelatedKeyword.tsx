'use client';

import { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const relatedKeywords = [
  "Mountain Hiking","Backpacker","Scenic View","Adventure Travel",
  "Nature Landscape","Outdoor Trekking","Summit View","Hiker Silhouette",
  "Alpine Trail","Wilderness","Sunrise Mountain","Travel Exploration",
  "Rock Climbing","Valley Panorama","Freedom"
];

export default function RelatedKeywords() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    setSwiperReady(true); // After mount, refs exist
  }, []);

  return (
    <section className="py-12 max-w-8xl mx-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Title */}
          <div className="flex items-center">
            <h3 className="text-2xl font-semibold text-gray-800 font-extrabold uppercase">Related Keywords</h3>
          </div>

          {/* Carousel */}
          <div className="md:col-span-3 relative">
            {swiperReady && (
              <Swiper
                modules={[Navigation]}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                loop={true}
                spaceBetween={12}
                slidesPerView="auto"
                breakpoints={{
                  640: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  1024: { slidesPerView: 5 },
                }}
                className="py-4"
              >
                {relatedKeywords.map((keyword, index) => (
                  <SwiperSlide key={index} className="!w-auto">
                    <button className="px-6 py-3 rounded-full border border-gray-300 bg-white text-outline hover:text-white  transition text-sm font-medium whitespace-nowrap btn btn-secondary">
                      {keyword}
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Custom navigation buttons */}
            <button
              ref={prevRef}
              className="absolute -left-10 top-1/2 -translate-y-1/2 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition"
            >
              <FaChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              ref={nextRef}
              className="absolute -right-10 top-1/2 -translate-y-1/2 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition"
            >
              <FaChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
