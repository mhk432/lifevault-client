'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';

export default function MostSavedLessons({ lessons }) {
  return (
    <section className="py-20 bg-gradient-to-r from-[#020617] via-[#07111d] to-[#0b1220]">

      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Most Saved Lessons
          </h2>

          <p className="mt-4 text-slate-400">
            Lessons loved and saved by our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {lessons?.map((lesson) => (
            <div
              key={lesson._id}
              className="group bg-[#0f172a] border border-cyan-500/10 rounded-3xl overflow-hidden hover:border-cyan-500/30 transition"
            >
              <Image
                src={lesson.imageURL}
                alt={lesson.title}
                width={600}
                height={400}
                className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="p-6">

                <div className="flex justify-between items-center mb-4">

                  <span className="text-cyan-400 text-sm">
                    {lesson.category}
                  </span>

                  <div className="flex items-center gap-2 text-white">
                    <Bookmark size={16} />
                    {lesson.savesCount}
                  </div>

                </div>

                <h3 className="text-white text-xl font-semibold mb-3">
                  {lesson.title}
                </h3>

                <p className="text-slate-400 text-sm line-clamp-3">
                  {lesson.description}
                </p>

                <Link
                  href={`/lessons/${lesson._id}`}
                  className="inline-block mt-5 text-cyan-400 hover:text-cyan-300"
                >
                  Read Lesson →
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}