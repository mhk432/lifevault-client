
'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#07111d] via-[#0b1220] to-black flex items-center justify-center px-6">

      <div className="max-w-2xl mx-auto text-center">

        {/* 404 */}
        <h1 className="text-8xl md:text-9xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-6 text-3xl md:text-5xl font-bold text-white">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-400 text-base md:text-lg leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track and continue your learning journey.
        </p>

        {/* Illustration */}
        <div className="mt-10 flex justify-center">
          <div className="w-44 h-44 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-7xl">📚</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-all duration-300"
          >
            <Home size={18} />
            Back Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

        </div>

        {/* Bottom Text */}
        <p className="mt-10 text-sm text-gray-500">
          LifeVault • Preserve Wisdom • Inspire Growth
        </p>

      </div>
    </section>
  );
}
