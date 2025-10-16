'use client';
import React from 'react';
import { useTheme } from './ThemeContext';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const { colors } = useTheme();
  const pathname = usePathname();

  const navItems = [
    { key: '/', label: 'Home' },
    { key: '/about', label: 'About' },
    { key: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className={`${colors.cardBg} backdrop-blur-sm rounded-full shadow-lg border-2 ${colors.cardBorder} px-6 py-3`}>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.key}
              className={`relative px-4 py-2 rounded-full transition-all duration-300 ${
                pathname === item.key 
                  ? colors.textPrimary 
                  : colors.textPrimary === 'text-gray-100' ? 'text-gray-400' : 'text-gray-500'
              }`}
            >
              {pathname === item.key && (
                <motion.div
                  layoutId="activeNav"
                  className={`absolute inset-0 ${colors.accentLight} rounded-full border ${colors.inputBorder}`}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 font-medium">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}