'use client';

export default function Skills() {
  const skills = {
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

  return (
    <section className="py-24 px-6 relative">
      
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-16">Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:-translate-y-1 transition"
            >
              <h3 className="text-lg font-semibold text-purple-400 mb-4">
                {category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm rounded-full bg-black/40 border border-white/10 text-gray-300 hover:bg-purple-500 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
