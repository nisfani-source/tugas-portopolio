import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ isDark, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { text: 'Home', emoji: '🎀', href: '#home' },
    { text: 'Kenalan Yuk', emoji: '🌸', href: '#about' },
    { text: 'Skill Akademik', emoji: '💖', href: '#skills' },
    { text: 'Fav Movie', emoji: '🍿', href: '#projects' },
    { text: 'Contact', emoji: '💌', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  // Pink Dark Mode yang lebih cerah (Vibrant Hot Pink Gradient)
  const pinkDarkMode = "from-[#db2777] via-[#ec4899] to-[#db2777]"; 
  // Pink Light Mode (Tetap Pastel Lembut)
  const pinkLightMode = "from-[#ffe4e6] via-[#fda4af] to-[#fb7185]";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? isDark
            ? `backdrop-blur-xl bg-gradient-to-r ${pinkDarkMode}/90 border-b border-pink-300/40 shadow-[0_4px_20px_rgba(219,39,119,0.3)]`
            : `backdrop-blur-xl bg-gradient-to-r ${pinkLightMode}/95 border-b border-rose-300 shadow-md`
          : isDark
          ? `bg-gradient-to-r ${pinkDarkMode}/80`
          : `bg-gradient-to-r ${pinkLightMode}/80`
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* LOGO NISFANI - GRADASI SOFT ROSE GOLD (TIDAK SILAU) */}
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            whileHover={{ scale: 1.05 }}
            className={`text-2xl md:text-3xl font-extrabold tracking-tight ${
              isDark
                ? 'bg-gradient-to-r from-[#ffd1d9] via-[#feb2c3] to-[#ffd1d9] bg-clip-text text-transparent'
                : 'bg-gradient-to-r from-rose-800 via-rose-600 to-pink-700 bg-clip-text text-transparent'
            }`}
          >
            fannyiech
          </motion.a>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item.text}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="flex items-center gap-1 relative group"
              >
                <span
                  className={`font-bold text-sm transition-colors duration-300 ${
                    isDark
                      ? 'text-pink-50 group-hover:text-white'
                      : 'text-rose-900 group-hover:text-rose-600'
                  }`}
                >
                  {item.text}
                </span>

                <span className="text-base group-hover:rotate-12 transition-transform">{item.emoji}</span>

                {/* Underline Hover */}
                <span className={`absolute left-0 -bottom-1 w-0 h-[2.5px] transition-all duration-300 group-hover:w-full ${
                  isDark ? 'bg-[#ffd1d9]' : 'bg-rose-600'
                }`}></span>
              </motion.a>
            ))}

            {/* TOGGLE THEME */}
            <button 
              onClick={toggleTheme} 
              className={`p-2 rounded-xl transition-all ${
                isDark 
                  ? 'bg-white/20 text-pink-100 hover:bg-white/30' 
                  : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={toggleTheme} className={isDark ? 'text-pink-50' : 'text-rose-800'}>
              {isDark ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isDark ? 'text-pink-50' : 'text-rose-900'}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`md:hidden border-t ${
              isDark ? 'bg-[#ec4899] border-pink-300/30' : 'bg-[#ffe4e6] border-rose-200'
            }`}
          >
            <div className="flex flex-col p-4 gap-4">
              {navItems.map((item) => (
                <button
                  key={item.text}
                  onClick={() => scrollToSection(item.href)}
                  className={`flex items-center justify-between p-3 rounded-xl font-bold transition-colors ${
                    isDark ? 'text-white hover:bg-pink-400' : 'text-rose-900 hover:bg-rose-200'
                  }`}
                >
                  {item.text}
                  <span>{item.emoji}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}