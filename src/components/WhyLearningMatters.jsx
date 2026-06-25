
'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  BookOpen,
  Users,
  TrendingUp,
} from 'lucide-react';

const benefits = [
  {
    icon: Brain,
    title: 'Gain Self-Awareness',
    description:
      'Reflecting on life experiences helps you understand your strengths, weaknesses, and personal growth journey.',
  },
  {
    icon: BookOpen,
    title: 'Preserve Valuable Wisdom',
    description:
      'Store important lessons and insights so they are never forgotten and can guide future decisions.',
  },
  {
    icon: Users,
    title: 'Inspire Others',
    description:
      'Share meaningful experiences with the community and help others learn from your journey.',
  },
  {
    icon: TrendingUp,
    title: 'Accelerate Growth',
    description:
      'Learning from real-life experiences enables faster personal and professional development.',
  },
];

export default function WhyLearningMatters() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-20 lg:py-28">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-72 bg-cyan-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-5">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            ⭐Why It Matters
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-white">
            Why Learning From Life Matters
          </h2>

          <p className="mt-5 max-w-8xl mx-auto text-gray-400 leading-8">
            Every experience carries a lesson. By preserving and sharing
            personal wisdom,<br /> we create opportunities for growth, reflection,
            and meaningful impact on others.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-7"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-b from-cyan-500/10 to-transparent" />

                <div className="relative">

                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-cyan-400" />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 leading-7 text-sm">
                    {item.description}
                  </p>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

