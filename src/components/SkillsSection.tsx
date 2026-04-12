import React from 'react';
import { motion } from 'framer-motion';

const skills = {
  ipa: [
    { name: 'Matematika', level: 85 },
    { name: 'Fisika', level: 88 },
    { name: 'Biologi', level: 96 },
    { name: 'Kimia', level: 87 },
  ],
  ips: [
    { name: 'Sejarah', level: 90 },
    { name: 'Sosiologi', level: 90 },
    { name: 'Geografi', level: 87 },
    { name: 'Ekonomi', level: 89 },
  ],
  bahasa: [
    { name: 'Bahasa Indonesia', level: 98 },
    { name: 'Bahasa Inggris', level: 92 },
    { name: 'Bahasa Arab', level: 85 },
    { name: 'Bahasa Melayu', level: 90 },
  ],
};

function SkillBar({ name, level, delay, color, isDark }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="space-y-2"
    >
      <div className={`flex justify-between items-center ${isDark ? 'text-pink-100' : 'text-rose-950'}`}>
        <span className="font-bold tracking-tight">{name}</span>
        <span className="text-sm font-black opacity-80">{level}%</span>
      </div>

      {/* Track Bar dengan nuansa Pink Soft */}
      <div className={`h-2.5 rounded-full overflow-hidden border ${
        isDark ? 'bg-pink-900/30 border-pink-700/30' : 'bg-rose-200/40 border-rose-200/50'
      }`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
          className={`h-full rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)] ${color}`}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection({ isDark }) {
  return (
    <section
      id="skills"
      className={`relative py-20 md:py-32 transition-colors duration-500 overflow-hidden ${
        isDark
          ? 'bg-gradient-to-br from-[#831843] via-[#9d174d] to-[#be185d]'
          : 'bg-gradient-to-br from-[#fff1f2] via-[#ffe4e6] to-[#fff7ed]'
      }`}
    >
      {/* Decorative Blur Orbs - Menambah kesan estetik Pink */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-300/30 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-200/30 blur-[120px] rounded-full" />

      <div className="container mx-auto px-4 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className={`font-black tracking-[0.3em] uppercase text-xs mb-3 block ${
            isDark ? 'text-pink-200' : 'text-rose-600'
          }`}>
            Expertise & Knowledge
          </span>

          <h2 className={`text-4xl md:text-6xl font-black mb-6 tracking-tighter ${
            isDark ? 'text-white' : 'text-rose-950'
          }`}>
            Skill Akademik 🔥
          </h2>

          <div className="w-24 h-2 bg-gradient-to-r from-rose-500 to-pink-400 mx-auto rounded-full shadow-sm" />
        </motion.div>

        {/* GRID KARTU SKILL */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

          {/* KATEGORI: IPA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-8 rounded-[40px] border backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              isDark 
                ? 'bg-white/10 border-white/10 shadow-pink-900/20' 
                : 'bg-rose-50/70 border-rose-200 shadow-rose-200/40'
            }`}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 shadow-lg shadow-rose-500/30 text-white text-2xl">
                🧬
              </div>
              <h3 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-rose-950'}`}>IPA</h3>
            </div>

            <div className="space-y-6">
              {skills.ipa.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  isDark={isDark}
                  delay={index * 0.1}
                  color="bg-rose-500"
                />
              ))}
            </div>
          </motion.div>

          {/* KATEGORI: IPS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`p-8 rounded-[40px] border backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              isDark 
                ? 'bg-white/10 border-white/10 shadow-pink-900/20' 
                : 'bg-pink-50/70 border-pink-200 shadow-pink-200/40'
            }`}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 shadow-lg shadow-pink-500/30 text-white text-2xl">
                📜
              </div>
              <h3 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-pink-950'}`}>IPS</h3>
            </div>

            <div className="space-y-6">
              {skills.ips.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  isDark={isDark}
                  delay={index * 0.1}
                  color="bg-pink-500"
                />
              ))}
            </div>
          </motion.div>

          {/* KATEGORI: BAHASA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`p-8 rounded-[40px] border backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              isDark 
                ? 'bg-white/10 border-white/10 shadow-pink-900/20' 
                : 'bg-[#fff5f6]/80 border-rose-200 shadow-rose-200/40'
            }`}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-400 shadow-lg shadow-orange-400/30 text-white text-2xl">
                💬
              </div>
              <h3 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-orange-950'}`}>Bahasa</h3>
            </div>

            <div className="space-y-6">
              {skills.bahasa.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  isDark={isDark}
                  delay={index * 0.1}
                  color="bg-gradient-to-r from-orange-500 to-rose-400"
                />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}