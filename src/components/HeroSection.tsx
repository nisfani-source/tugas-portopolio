import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import ThreeScene from './ThreeScene';

export default function HeroSection({ isDark }) {
  const glowRef = useRef(null);
  const canvasRef = useRef(null);
  const [trail, setTrail] = useState([]);
  const mouse = useRef({ x: 0, y: 0 });

  // Efek Mouse Follower
  useEffect(() => {
    const move = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px';
        glowRef.current.style.top = e.clientY + 'px';
      }

      setTrail((prev) => [
        ...prev.slice(-15),
        { x: e.clientX, y: e.clientY, id: Date.now() }
      ]);
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  // Efek Animasi Background Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5,
        speed: Math.random() * 0.25
      });
    }

    const animate = () => {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);

      if (isDark) {
        gradient.addColorStop(0, '#9d174d'); 
        gradient.addColorStop(0.5, '#db2777'); 
        gradient.addColorStop(1, '#f472b6'); 
      } else {
        gradient.addColorStop(0, '#fff1f2'); 
        gradient.addColorStop(0.5, '#ffe4e6'); 
        gradient.addColorStop(1, '#ffedd5'); 
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.y += star.speed;
        if (star.y > canvas.height) star.y = 0;
        ctx.fillStyle = isDark ? 'rgba(255,192,203,0.4)' : 'rgba(244,114,182,0.3)';
        ctx.fillRect(star.x, star.y, star.size, star.size);
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [isDark]);

  const handleMagnet = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
  };

  const resetMagnet = (e) => {
    e.currentTarget.style.transform = "translate(0px, 0px) scale(1)";
  };

  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 -z-20" />

      <div className={`absolute inset-0 -z-10 ${
        isDark ? 'bg-pink-900/10' : 'bg-white/20'
      }`} />

      <div
        ref={glowRef}
        className="pointer-events-none fixed w-80 h-80 rounded-full 
        bg-gradient-to-br from-pink-400/20 via-rose-300/20 to-orange-200/20
        blur-3xl -translate-x-1/2 -translate-y-1/2 z-10"
      />

      {trail.map((t) => (
        <motion.div
          key={t.id}
          className={`pointer-events-none fixed w-2 h-2 rounded-full blur-[1px] z-20 ${
            isDark ? 'bg-pink-100/80' : 'bg-rose-400/50'
          }`}
          style={{ left: t.x, top: t.y }}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 2.5 }}
          transition={{ duration: 0.6 }}
        />
      ))}

      <ThreeScene />

      <div className="container mx-auto px-4 relative z-30">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">

          {/* IMAGE SECTION - SEKARANG BULAT (CIRCLE) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative group">
              {/* GLOW BULAT DI BELAKANG FOTO */}
              <div className={`absolute -inset-4 rounded-full blur-3xl opacity-70 animate-pulse transition-all duration-1000 ${
                isDark
                  ? 'bg-gradient-to-r from-pink-500 via-rose-400 to-peach-300 shadow-[0_0_50px_rgba(219,39,119,0.5)]'
                  : 'bg-gradient-to-r from-pink-300 via-rose-200 to-orange-100 shadow-[0_0_40px_rgba(251,113,133,0.3)]'
              }`}></div>

              {/* CONTAINER FOTO BULAT */}
              <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 backdrop-blur-xl border-2 transition-all duration-500 overflow-hidden ${
                isDark 
                    ? 'bg-pink-900/20 border-white/30 shadow-2xl' 
                    : 'bg-white/40 border-rose-200 shadow-xl'
              }`}>
                <img
                  src="/foto ke 2 jpg.jpg"
                  alt="Nisfani Syahfitri"
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* AKSEN RING BERPUTAR (OPSIONAL UNTUK ESTETIKA) */}
              <div className={`absolute -inset-1 rounded-full border-2 border-dashed animate-[spin_10s_linear_infinite] opacity-30 ${
                isDark ? 'border-pink-200' : 'border-rose-400'
              }`}></div>
            </div>
          </motion.div>

          {/* TEXT SECTION */}
          <div className="text-center md:text-left">
            <span className={`inline-block px-5 py-2 rounded-full text-xs font-bold mb-6 tracking-wider shadow-sm ${
              isDark 
                ? 'bg-pink-200 text-pink-900' 
                : 'bg-rose-500 text-white'
            }`}>
              Welcome to my show ✨
            </span>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              <span className={isDark ? 'text-pink-50' : 'text-rose-950'}>
                Akses Dimulai
              </span>
              <br />
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Nisfani Syahfitri 
              </span>
            </h1>

            <p className={`mt-6 max-w-xl text-lg font-semibold leading-relaxed ${
              isDark ? 'text-pink-100/90' : 'text-rose-900/80'
            }`}>
              ✨ Setiap hari adalah 
              <span className="text-pink-600 font-extrabold italic mx-1"> kesempatan baru </span> 
              untuk menjadi versi terbaikmu.
            </p>

            <div className="flex gap-4 mt-10 justify-center md:justify-start">
              <button
                onClick={scrollToAbout}
                onMouseMove={handleMagnet}
                onMouseLeave={resetMagnet}
                className="px-8 py-4 rounded-2xl text-white font-bold transition-all shadow-lg
                bg-gradient-to-r from-pink-500 to-rose-500 hover:shadow-pink-500/30 hover:scale-105"
              >
                🚀 Jelajahi
              </button>

              <a
                href="#contact"
                className={`px-8 py-4 rounded-2xl font-bold border transition-all ${
                  isDark
                    ? 'text-pink-100 bg-white/10 border-white/20 hover:bg-white/20'
                    : 'text-rose-900 bg-white/60 border-rose-200 hover:bg-rose-50'
                }`}
              >
                ✉️ Hubungi
              </a>
            </div>
          </div>

        </div>
      </div>

      <motion.button
        onClick={scrollToAbout}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 p-3 rounded-full border backdrop-blur-md z-30 transition-colors ${
          isDark ? 'bg-white/10 border-white/20 text-pink-200' : 'bg-white/30 border-rose-200 text-rose-600'
        }`}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={24} />
      </motion.button>
    </section>
  );
}