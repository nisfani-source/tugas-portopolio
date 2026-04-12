import { motion } from 'framer-motion';
import { Github, Instagram, Heart } from 'lucide-react';

export default function Footer({ isDark }) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  // Skema warna yang sama persis dengan Navbar cerah kita
  const pinkDarkMode = "from-[#db2777] via-[#ec4899] to-[#db2777]"; 
  const pinkLightMode = "from-[#ffe4e6] via-[#fda4af] to-[#fb7185]";

  return (
    <footer
      className={`py-12 transition-all duration-500 border-t ${
        isDark
          ? `bg-gradient-to-r ${pinkDarkMode} border-pink-300/30 shadow-[0_-10px_30px_rgba(219,39,119,0.25)]`
          : `bg-gradient-to-r ${pinkLightMode} border-rose-300 shadow-[0_-10px_30px_rgba(251,113,133,0.1)]`
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* TEXT COPYRIGHT & CREATOR */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start gap-2"
          >
            <div className="flex items-center gap-2 text-sm font-bold tracking-wide">
              <span className={isDark ? 'text-pink-50' : 'text-rose-900'}>
                © {currentYear} Crafted with
              </span>

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Heart 
                  className={`h-4 w-4 ${
                    isDark ? 'text-[#ffd1d9] fill-[#ffd1d9]' : 'text-rose-600 fill-rose-600'
                  }`} 
                />
              </motion.div>

              <span className={isDark ? 'text-pink-50' : 'text-rose-900'}>
                by
              </span>
            </div>

            {/* NAMA DENGAN GRADIENT ROSE GOLD (DARK MODE) */}
            <span className={`text-xl font-black tracking-tight ${
              isDark 
                ? 'bg-gradient-to-r from-[#ffd1d9] via-[#feb2c3] to-[#ffd1d9] bg-clip-text text-transparent' 
                : 'text-rose-950 underline decoration-rose-400 underline-offset-8 decoration-2'
            }`}>
              Nisfani Syahfitri
            </span>
          </motion.div>

          {/* SOCIAL LINKS DENGAN GLASSMORPHISM STYLE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`p-3 rounded-2xl transition-all duration-300 group ${
                  isDark 
                    ? 'bg-white/10 text-pink-50 hover:bg-white/20 border border-white/10 hover:-translate-y-2' 
                    : 'bg-white/40 text-rose-900 hover:bg-white/60 border border-rose-200 hover:-translate-y-2'
                }`}
              >
                <social.icon className="h-6 w-6 group-hover:rotate-[15deg] transition-transform" />
              </a>
            ))}
          </motion.div>
          
        </div>

        {/* FOOTER BOTTOM ACCENT */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className={`text-[10px] uppercase tracking-[0.3em] font-black ${
            isDark ? 'text-pink-200/50' : 'text-rose-800/40'
          }`}>
           Nisfani Syahfitri • Personal Project
          </p>
        </div>
      </div>
    </footer>
  );
}