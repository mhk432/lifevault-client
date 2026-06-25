
'use client';

import Image from 'next/image';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    id: 1,
    title: 'Discover Perspectives That Resonate',
    description:
      'Browse a public library of life lessons shared by others. Learn from real experiences and accelerate your personal growth journey.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600',
  },
  {
    id: 2,
    title: 'Share Your Life Lessons',
    description:
      'Capture meaningful experiences, document personal growth, and inspire thousands through your wisdom.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600',
  },
  {
    id: 3,
    title: 'Learn From Community Wisdom',
    description:
      'Explore valuable lessons, save favorites, and grow through a global community of lifelong learners.',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600',
  },
];

export default function HeroSlider() {
  return (
    <section className="w-full bg-[#050816]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative min-h-screen overflow-hidden bg-gradient-to-r from-[#020617] via-[#07111d] to-[#0b1220]">

              {/* Background Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12),transparent_60%)]" />

              <div className="relative max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex items-center">

                <div className="grid lg:grid-cols-2 gap-14 items-center w-full">

                  {/* Left Side */}
                  <div>

                    <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
                      ⭐ Curated Wisdom
                    </span>

                    <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
                      {slide.title}
                    </h1>

                    <p className="mt-6 text-lg text-gray-400 max-w-xl leading-8">
                      {slide.description}
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">

                      <Link
                        href="/public-lessons"
                        className="rounded-full bg-cyan-500 px-8 py-4 text-white font-medium hover:bg-cyan-600 transition"
                      >
                        Explore Library →
                      </Link>

                      <Link
                        href="/dashboard/add-lesson"
                        className="rounded-full border border-white/10 px-8 py-4 text-white hover:bg-white/5 transition"
                      >
                        Share Wisdom
                      </Link>

                    </div>

                    {/* Stats */}
                    <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">

                      <div>
                        <h3 className="text-3xl font-bold text-white">
                          10K+
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Active Learners
                        </p>
                      </div>

                      <div>
                        <h3 className="text-3xl font-bold text-white">
                          5K+
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Lessons Shared
                        </p>
                      </div>

                      <div>
                        <h3 className="text-3xl font-bold text-white">
                          98%
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Growth Rate
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Right Side */}
                  <div className="relative">

                    <div className="absolute -inset-5 bg-cyan-500/10 blur-3xl rounded-3xl" />

                    <div className="relative overflow-hidden rounded-[32px] border border-white/10">

                      <Image
                        src={slide.image}
                        alt={slide.title}
                        width={1000}
                        height={1000}
                        priority
                        className="h-[350px] md:h-[600px] w-full object-cover"
                      />

                      {/* Rating */}
                      <div className="absolute top-5 left-5 rounded-2xl bg-white/10 backdrop-blur-md px-4 py-3 text-white">
                        <p className="font-bold text-lg">⭐ 4.9</p>
                        <p className="text-xs text-gray-300">
                          Rating
                        </p>
                      </div>

                      {/* Community Card */}
                      <div className="absolute bottom-5 right-5 rounded-2xl bg-white/10 backdrop-blur-md px-5 py-4 text-white">
                        <p className="font-semibold">
                          Join 10K+ Learners
                        </p>
                        <p className="text-sm text-gray-300">
                          Sharing Wisdom Daily
                        </p>
                      </div>

                    </div>
                  </div>

                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
