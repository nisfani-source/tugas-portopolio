import React, { useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

const projects = [
  {
    title: 'Barbie The Movie — 💅',
    description:
      'Sebuah perjalanan penuh warna tentang penemuan jati diri dan realitas di balik dunia plastik yang serba pink.',
    image: '/ade.jpg', // Ganti path sesuai file kamu
    // Pink Ikonik Barbie
    color: 'from-pink-300 via-rose-400 to-pink-500', 
  },
  {
    title: 'Corpse Bride — 🦋',
    description:
      'Kisah cinta gotik yang manis sekaligus menyedihkan tentang seorang pria yang tak sengaja menikahi mayat cantik dari dunia arwah.',
    image: '/ed.jpg', // Ganti path sesuai file kamu
    // Biru Gotik & Ungu Arwah
    color: 'from-blue-600 via-indigo-700 to-slate-900', 
  },
  {
    title: 'Coraline — 🧶',
    description:
      'Petualangan mencekam seorang gadis di dunia paralel yang tampak sempurna namun memiliki rahasia mata kancing yang mengerikan.',
    image: '/raim.jpeg', // Ganti path sesuai file kamu
    // Orange Misterius & Rose Gelap
    color: 'from-orange-400 via-rose-500 to-red-600', 
  },
  {
    title: 'Stranger Things — 🔦',
    description:
      'Misteri supernatural tahun 80-an yang mengikuti perjuangan sekelompok sahabat melawan monster dari dimensi gelap.',
    image: '/aziz.jpg', // Ganti path sesuai file kamu
    // Abu-abu Gelap & Slate Upside Down
    color: 'from-slate-500 via-gray-700 to-black', 
  },
  {
    title: 'Evil Dead Rise — 🩸',
    description:
      'Horor brutal yang sangat intens tentang sebuah keluarga yang harus bertahan hidup dari serangan iblis di apartemen mereka.',
    image: '/nadhif.jpg', // Ganti path sesuai file kamu
    // Merah Darah Brutal & Orange Teror
    color: 'from-red-600 via-red-800 to-orange-700', 
  },
  {
    title: 'Frozen — ❄️',
    description:
      'Kisah kakak-beradik yang berusaha mengendalikan kekuatan es dan menemukan arti sebenarnya dari cinta sejati.',
    image: '/andmesh.jpg', // Ganti path sesuai file kamu
    // Biru Es Cyan & Rose Kristal
    color: 'from-cyan-300 via-sky-400 to-blue-500', 
  },
];

export default function ProjectsSection({ isDark }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000); // 4 detik agar pembaca sempat melihat glow
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section
      id="projects"
      className={`relative py-20 md:py-32 overflow-hidden transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-[#831843] via-[#9d174d] to-[#be185d]'
          : 'bg-gradient-to-br from-[#fff1f2] via-[#ffe4e6] to-[#ffedd5]'
      }`}
    >
      {/* Decorative Orbs - Menambah kesan estetik Pink */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-rose-300/20 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-200/20 blur-[100px] rounded-full" />

      <div className="container mx-auto px-4 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className={`flex items-center justify-center gap-2 font-black tracking-[0.3em] uppercase text-xs mb-3 block ${
            isDark ? 'text-pink-200' : 'text-rose-600'
          }`}>
             Musical Odyssey 🌸
          </span>
          <h2 className={`text-4xl md:text-6xl font-black mb-6 tracking-tighter ${
            isDark ? 'text-white' : 'text-rose-950'
          }`}>
           Favorite Movie🩰
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-rose-500 to-pink-400 mx-auto rounded-full shadow-sm" />
        </motion.div>

        {/* CAROUSEL */}
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
            <div className="flex gap-8">

              {projects.map((project, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <motion.div 
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`relative p-7 rounded-[40px] backdrop-blur-xl border-2 shadow-2xl overflow-hidden ${
                    isDark 
                        ? 'bg-pink-950/20 border-white/10 shadow-pink-900/20' 
                        : 'bg-rose-50/70 border-rose-200 shadow-rose-200/40'
                  }`}>

                    <div className="relative group mb-6 rounded-3xl overflow-hidden">

                      {/* ✅ ✅ ✅ EFEK NEON GLOW VIBE MOVIE ✅ ✅ ✅ */}
                      <div
                        className={`absolute -inset-10 rounded-full bg-gradient-to-r ${project.color}
                        blur-3xl opacity-60 group-hover:opacity-100 animate-pulse 
                        scale-90 group-hover:scale-125 transition duration-700 pointer-events-none`}
                      />

                      {/* BORDER & IMAGE CONTAINER */}
                      <div
                        className={`relative p-[3px] rounded-3xl bg-gradient-to-b ${project.color} group-hover:bg-gradient-to-t shadow-inner transition-colors duration-500`}
                      >
                        <div className="aspect-[2/3] w-full rounded-3xl overflow-hidden bg-black flex items-center justify-center shadow-md">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-center scale-100
                            group-hover:scale-110 transition duration-700 ease-in-out"
                          />
                        </div>
                      </div>
                    </div>

                    {/* TITLE */}
                    <h3 className={`text-2xl font-black tracking-tight mt-6 leading-tight transition-colors ${
                       isDark ? 'text-pink-100' : 'text-rose-950'
                    }`}>
                      {project.title}
                    </h3>

                    {/* DESC */}
                    <p className={`text-base font-medium leading-relaxed mt-3 opacity-80 ${
                       isDark ? 'text-pink-50' : 'text-rose-900'
                    }`}>
                      {project.description}
                    </p>
                    
                    {/* Inner Glow Overlay */}
                    <div className="absolute inset-0 rounded-[40px] pointer-events-none border border-white/5 opacity-40"></div>
                  </motion.div>
                </div>
              ))}

            </div>
          </div>

          {/* CUSTOM NAV BUTTONS */}
          <button
            onClick={scrollPrev}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 p-4 rounded-full border backdrop-blur-lg shadow-xl hover:scale-110 transition-all ${
                isDark ? 'bg-pink-200 text-pink-900 border-white/10' : 'bg-rose-500 text-white border-rose-200 shadow-rose-300/40'
            }`}
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={scrollNext}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-30 p-4 rounded-full border backdrop-blur-lg shadow-xl hover:scale-110 transition-all ${
                isDark ? 'bg-pink-200 text-pink-900 border-white/10' : 'bg-rose-500 text-white border-rose-200 shadow-rose-300/40'
            }`}
          >
            <ChevronRight size={24} />
          </button>

        </div>
      </div>
    </section>
  );
}