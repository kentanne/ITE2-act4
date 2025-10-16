'use client';
import React, { useState } from 'react';
import { Palette, Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

export default function ThemeSelector() {
  const { colors, currentTheme, setCurrentTheme, isDarkMode, toggleDarkMode, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeConfig = {
    lavender: { name: 'Lavender', bg: 'bg-gradient-to-r from-purple-100 to-pink-100' },
    mint: { name: 'Mint', bg: 'bg-gradient-to-r from-green-100 to-blue-100' },
    peach: { name: 'Peach', bg: 'bg-gradient-to-r from-orange-100 to-pink-100' },
    sky: { name: 'Sky', bg: 'bg-gradient-to-r from-blue-100 to-cyan-100' },
    lilac: { name: 'Lilac', bg: 'bg-gradient-to-r from-indigo-100 to-purple-100' },
    rose: { name: 'Rose', bg: 'bg-gradient-to-r from-pink-100 to-rose-100' }
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-2">
      {/* Dark Mode Toggle */}
      <motion.button
        onClick={toggleDarkMode}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`p-3 rounded-full ${colors.iconBg} ${colors.iconText} shadow-lg border-2 ${colors.cardBorder} backdrop-blur-sm`}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </motion.button>

      {/* Theme Selector */}
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`p-3 rounded-full ${colors.iconBg} ${colors.iconText} shadow-lg border-2 ${colors.cardBorder} backdrop-blur-sm`}
        >
          <Palette size={20} />
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }}
              className="absolute top-16 right-0 w-48"
            >
              <div className={`${colors.cardBg} backdrop-blur-sm rounded-2xl shadow-xl border-2 ${colors.cardBorder} p-4`}>
                <h3 className={`${colors.primaryDark} mb-3 text-center`}>Choose Theme</h3>
                <div className="grid grid-cols-3 gap-2">
                  {themes.map((theme: string) => (
                    <button
                      key={theme}
                      onClick={() => {
                        setCurrentTheme(theme);
                        setIsOpen(false);
                      }}
                      className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 border-2 ${
                        currentTheme === theme 
                          ? `${colors.inputBorder} ${colors.accentLight}`
                          : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full ${themeConfig[theme as keyof typeof themeConfig].bg} border-2 ${
                        currentTheme === theme ? colors.inputBorder : 'border-gray-300'
                      } mb-1`} />
                      <span className={`text-xs ${colors.textPrimary} text-center leading-tight`}>
                        {themeConfig[theme as keyof typeof themeConfig].name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}