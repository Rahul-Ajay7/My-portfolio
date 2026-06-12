'use client';

import { motion } from 'framer-motion';

const SKILLS: Record<string, string[]> = {
  'Programming Languages': ['C', 'Java', 'Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  'Web & Frameworks': ['React.js', 'Next.js', 'Node.js', 'Firebase', 'Tailwind CSS'],
  'Machine Learning & AI': [
    'Supervised Learning',
    'Neural Networks',
    'CNN',
    'Vision Transformers (ViT)',
    'Scikit-learn',
    'TensorFlow',
  ],
  'Databases & Tools': ['MongoDB', 'Git', 'GitHub', 'Linux', 'VS Code'],
  'Embedded Systems / IoT': ['Arduino', 'ESP32', 'Motion Sensors', 'Micromouse'],
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            What I work with
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Skills
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SKILLS).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-purple-400/30"
            >
              <h3 className="mb-4 text-base font-semibold text-purple-300">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
