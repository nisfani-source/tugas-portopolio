import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Rocket, ChevronDown, Sparkles, GraduationCap, Target, Heart } from 'lucide-react';

const STATS = [
  { icon: Coffee, value: '3000+', label: 'Dimsum' },
  { icon: Rocket, value: '980+', label: 'Kertas' },
];

const ACCORDION_DATA = [
  {
    id: 'edu',
    icon: <GraduationCap className="w-5 h-5" />,
    title: "Perkenalan & Pendidikan",
    content:
      "I am Nisfani Syahfitri, a student at MAN (Madrasah Aliyah Negeri). I am a highly motivated individual with a strong interest in leadership and public service."
  },
  {
    id: 'vision',
    icon: <Target className="w-5 h-5" />,
    title: "Visi & Cita-cita",
    content:
      "My vision is to serve the nation by becoming a Praja at IPDN (Institut Pemerintahan Dalam Negeri). I am committed to developing the discipline and integrity needed to become a future leader in Indonesia’s civil service."
  }
];

export default function AboutSection({ isDark }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <section
      id="about"
      className={`relative py-20 md:py-32 overflow-hidden transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-[#9d174d] via-[#db2777] to-[#f472b6]'
          : 'bg-gradient-to-br from-[#fff1f2] via-[#ffe4e6] to-[#ffedd5]'
      }`}
    >
      {/* Decorative Orbs - Soft Pink & Peach */}
      <div className={`absolute top-0 left-0 w-80 h-80 blur-[120px] rounded-full opacity-20 ${isDark ? 'bg-white' : 'bg-rose-300'}`} />
      <div className={`absolute bottom-0 right-0 w-80 h-80 blur-[120px] rounded-full opacity-20 ${isDark ? 'bg-pink-300' : 'bg-orange-200'}`} />

      <div className="container mx-auto px-4 relative z-10">

        {/* HEADER SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className={`flex items-center justify-center gap-2 font-black tracking-[0.3em] uppercase text-xs mb-4 ${
            isDark ? 'text-pink-200' : 'text-rose-600'
          }`}>
            <Sparkles size={16} />
            Kenalan Yuk 🌸
          </span>

          <h2 className={`text-4xl md:text-6xl font-black mb-6 tracking-tighter ${
            isDark ? 'text-white' : 'text-rose-950'
          }`}>
            Tentang Aku 💫
          </h2>

          <div className="w-24 h-2 bg-gradient-to-r from-pink-500 to-rose-400 mx-auto rounded-full shadow-sm" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">

          {/* LEFT COLUMN: IMAGE & STATS */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center md:justify-end"
            >
              <div className="relative group">
                
                {/* ✅ EFEK NEON GLOW KOTAK (OUTER) */}
                <div className={`absolute -inset-4 rounded-3xl blur-3xl opacity-70 animate-pulse transition-all duration-1000 ${
                  isDark
                    ? 'bg-gradient-to-r from-pink-400 via-rose-500 to-pink-300 drop-shadow-[0_0_20px_rgba(244,114,182,0.8)]'
                    : 'bg-gradient-to-r from-pink-200 via-rose-300 to-orange-200 drop-shadow-[0_0_15px_rgba(251,113,133,0.5)]'
                }`}></div>

                {/* ✅ BINGKAI FOTO KOTAK GLASSMORPHISM */}
                <div className={`relative backdrop-blur-3xl border-2 rounded-3xl p-3 shadow-2xl transition-all duration-500 hover:scale-105 hover:rotate-1 ${
                  isDark 
                      ? 'bg-white/10 border-white/20 shadow-pink-500/30' 
                      : 'bg-white/40 border-rose-200 shadow-rose-300/40'
                }`}>
                  <img
                    src="/foto ke 1 jpg.jpg"Ganti dengan path foto kamu yang petak
                    alt="Nisfani Syahfitri"
                    className="w-64 h-80 md:w-80 md:h-[420px] object-cover rounded-2xl shadow-inner"
                  />
                  
                  {/* Inner Glow Overlay */}
                  <div className="absolute inset-0 rounded-3xl pointer-events-none border border-white/10 group-hover:border-white/30 transition-colors"></div>
                </div>
              </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-6">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-6 rounded-3xl text-center backdrop-blur-xl border transition-all hover:shadow-xl hover:-translate-y-1 ${
                    isDark
                      ? 'bg-white/10 text-white border-white/10'
                      : 'bg-white/80 text-rose-950 border-rose-100 shadow-sm'
                  }`}
                >
                  <stat.icon className={`h-7 w-7 mx-auto mb-3 ${isDark ? 'text-pink-300' : 'text-rose-500'}`} />
                  <p className="text-3xl font-black tracking-tighter">{stat.value}</p>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: TEXT & ACCORDION */}
          <div className={`space-y-8 p-8 md:p-12 rounded-[40px] shadow-2xl backdrop-blur-md border ${
            isDark ? 'bg-pink-950/20 border-white/10' : 'bg-white/80 border-rose-100'
          }`}>
            <div className="space-y-4">
              <h3 className={`text-3xl md:text-4xl font-black tracking-tight ${
                isDark ? 'text-pink-100' : 'text-rose-950'
              }`}>
                Future Leader 🚀
              </h3>
              <p className={`text-xl font-medium leading-relaxed ${
                isDark ? 'text-pink-50/80' : 'text-rose-900'
              }`}>
                Hello, I am <span className="text-rose-600 font-extrabold">Nisfani Syahfitri</span>. I believe that discipline is the bridge between goals and accomplishment.
              </p>
            </div>

            {/* Accordion Component */}
            <div className="space-y-4">
              {ACCORDION_DATA.map((item, idx) => (
                <div key={item.id} className={`rounded-2xl overflow-hidden border ${
                  isDark ? 'border-white/10' : 'border-rose-200/50'
                }`}>
                  <button
                    onClick={() => setExpanded(expanded === idx ? null : idx)}
                    className={`w-full flex justify-between items-center p-5 transition-all duration-300 ${
                      isDark
                        ? 'bg-white/5 text-white hover:bg-white/10'
                        : 'bg-white/90 text-rose-950 hover:bg-rose-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isDark ? 'text-pink-300' : 'text-rose-600'}>{item.icon}</span>
                      <span className="font-bold tracking-tight">{item.title}</span>
                    </div>
                    <ChevronDown
                      className={`transition-transform duration-500 ${
                        expanded === idx ? 'rotate-180 text-rose-600' : 'opacity-40'
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expanded === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                      >
                        <div className={`p-6 text-lg leading-relaxed font-medium ${
                          isDark ? 'bg-white/5 text-pink-100/90' : 'bg-rose-50/50 text-rose-900'
                        }`}>
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            
            {/* Dedicated Footer Tagline */}
            <div className={`pt-4 flex items-center gap-2 text-sm font-bold italic ${isDark ? 'text-pink-300' : 'text-rose-500'}`}>
               <Heart size={16} className="fill-current" />
               Dedicated to serve, committed to lead.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}