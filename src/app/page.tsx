'use client';
import { useState } from 'react';
import { Github, Facebook, Instagram, Mail, Linkedin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { useTheme } from '../components/ThemeContext';
import { ImageWithFallback } from '../components/ImageWithFallback';
import Navigation from '../components/Navigation';
import ThemeSelector from '../components/ThemeSelector';

export default function Home() {
  const { colors } = useTheme();
  const [nameColor, setNameColor] = useState('text-gray-800');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  const handleMagicClick = () => {
    const colorClass = colors.accent;
    setNameColor(colorClass);
    setIsAnimating(true);
    
    setShowGreeting(true);
    setTimeout(() => setShowGreeting(false), 3000);
    
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
    
    setTimeout(() => setIsAnimating(false), 600);
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: 'https://github.com/kentanne', color: 'hover:bg-gray-100 hover:text-gray-900' },
    { icon: Facebook, label: 'Facebook', url: 'https://facebook.com/kntnncl', color: 'hover:bg-blue-50 hover:text-blue-600' },
    { icon: Instagram, label: 'Instagram', url: 'https://instagram.com/kntnncl', color: 'hover:bg-pink-50 hover:text-pink-600' },
    { icon: Mail, label: 'Email', url: 'mailto:ecalkentanng@gmail.com', color: 'hover:bg-purple-50 hover:text-purple-600' },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient} font-sans transition-all duration-700`}>
      <Navigation />
      <ThemeSelector />
      
      <div className="flex items-center justify-center min-h-screen p-4 pt-24 relative">
        <AnimatePresence>
          {showGreeting && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: -50 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
            >
              <div className={`bg-gradient-to-r ${colors.buttonGradient} text-white px-12 py-8 rounded-3xl shadow-2xl`}>
                <motion.h2
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: 2, duration: 0.5 }}
                  className="text-center"
                >
                  👋 Hello from Kent Ann! ✨
                </motion.h2>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={`w-full max-w-md ${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl ${colors.cardHover}`}>
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <h1 className={colors.primary}>My Profile</h1>
              </div>

              <div className="flex justify-center mb-6">
                <div className="relative group">
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${colors.buttonGradient} rounded-full blur-md opacity-0 group-hover:opacity-70 transition-opacity duration-300`}
                    whileHover={{ scale: 1.1 }}
                  />
                  <ImageWithFallback
                    src="/kent.jpg"
                    alt="Kent Ann G. Ecal"
                    className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border-4 ${colors.cardBorder} shadow-lg transition-all duration-300 group-hover:scale-105`}
                  />
                </div>
              </div>

              <div className="text-center mb-6">
                <motion.h2 
                  className={`mb-2 transition-all duration-500 ${nameColor === 'text-gray-800' ? colors.textPrimary : nameColor}`}
                  animate={isAnimating ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                >
                  Kent Ann G. Ecal
                </motion.h2>
                <p className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-300' : 'text-gray-600'} text-sm leading-relaxed`}>
                  I am a third-year Bachelor of Science in Information Technology (BSIT) student at Gordon College. 
                  Passionate about learning, driven to improve my skills, and eager to gain hands-on experience in the field of IT.
                </p>
              </div>

              <div className="flex justify-center gap-3 mb-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      aria-label={social.label}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3 rounded-full ${colors.iconBg} ${colors.iconText} transition-all duration-300 shadow-sm hover:shadow-md ${social.color}`}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleMagicClick}
                  className={`bg-gradient-to-r ${colors.buttonGradient} ${colors.buttonHover} text-white rounded-full px-8 py-3 shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2`}
                >
                  <Sparkles size={18} />
                  Wave to Me!
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}