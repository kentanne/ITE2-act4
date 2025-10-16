'use client';
import { Heart, BookOpen, Palette, Music, Camera, Plane, Tv } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../../components/ThemeContext';
import Navigation from '../../components/Navigation';
import ThemeSelector from '../../components/ThemeSelector';

export default function AboutPage() {
  const { colors } = useTheme();

  const hobbies = [
    { icon: BookOpen, label: 'Reading', description: 'Fiction books & tech' },
    { icon: Tv, label: 'Movies', description: 'Watching films & series' },
    { icon: Palette, label: 'Design', description: 'UI/UX design' },
    { icon: Music, label: 'Music', description: 'Various genres' },
    { icon: Camera, label: 'Photography', description: 'Nature photography' },
    { icon: Plane, label: 'Travel', description: 'Exploring new places' },
  ];

  const education = [
    { year: '2023-2027', degree: 'Bachelor of Science in Information Technology', school: 'Gordon College', gpa: 'Current Student' },
    { year: '2021-2023', degree: 'Senior High School', school: 'Columban College', gpa: 'With High Honors' },
    { year: '2016-2021', degree: 'Junior High School', school: 'St. Williams School of San Marcelino Inc.', gpa: 'With Honors' },
  ];

  const skills = [
    { category: 'Programming', items: ['HTML/CSS', 'JavaScript', 'Python', 'Java'] },
    { category: 'Tools', items: ['VS Code', 'Git', 'Figma', 'Microsoft Office'] },
    { category: 'Other', items: ['Problem Solving', 'Team Collaboration', 'Adaptability', 'Continuous Learning'] },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient} font-sans transition-all duration-700`}>
      <Navigation />
      <ThemeSelector />
      
      <div className="flex items-center justify-center min-h-screen p-4 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl space-y-6"
        >
          {/* Main About Card */}
          <div className={`${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
            <div className="p-8 sm:p-10">
              <div className="flex items-center justify-center mb-6">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className={`p-4 bg-gradient-to-br ${colors.buttonGradient} rounded-full shadow-md`}
                >
                  <Heart className="text-white fill-white" size={32} />
                </motion.div>
              </div>

              <div className="text-center mb-6">
                <h2 className={`${colors.primary} mb-2`}>About Me</h2>
                <p className={colors.textPrimary === 'text-gray-100' ? 'text-gray-300' : 'text-gray-600'}>Get to know me better</p>
              </div>

              <div className={`space-y-4 ${colors.textPrimary === 'text-gray-100' ? 'text-gray-300' : 'text-gray-700'} text-center`}>
                <p>
                  Hello! I'm Kent Ann G. Ecal, a third-year BSIT student at Gordon College with a strong passion for 
                  technology and continuous learning. I'm driven to improve my skills and eager to gain hands-on 
                  experience in the field of Information Technology.
                </p>
                <p>
                  I consider myself a dependable and enthusiastic individual who is committed to contributing 
                  positively to any team or organization I join. My goal is to become a well-rounded IT professional 
                  capable of adapting to various work environments and challenges.
                </p>
                <p className="flex items-center justify-center gap-2">
                  <Heart size={16} className={`${colors.iconText} fill-current`} />
                  <span className={colors.secondary}>Let's create something amazing together!</span>
                  <Heart size={16} className={`${colors.iconText} fill-current`} />
                </p>
              </div>
            </div>
          </div>

          {/* Skills Card */}
          <div className={`${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
            <div className="p-8 sm:p-10">
              <h3 className={`${colors.primaryDark} mb-6 text-center`}>Skills & Technologies</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {skills.map((skillCategory, index) => (
                  <motion.div
                    key={skillCategory.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`${colors.accentLight} rounded-2xl p-4 transition-all duration-300 hover:shadow-md border ${colors.inputBorder}`}
                  >
                    <h4 className={`${colors.primaryDark} mb-3 text-center`}>{skillCategory.category}</h4>
                    <ul className="space-y-2">
                      {skillCategory.items.map((item, itemIndex) => (
                        <li key={itemIndex} className={`text-sm ${colors.textPrimary === 'text-gray-100' ? 'text-gray-400' : 'text-gray-600'} text-center`}>
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className={`${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
            <div className="p-8 sm:p-10">
              <h3 className={`${colors.primaryDark} mb-6 text-center`}>Education</h3>
              <div className="space-y-5">
                {education.map((item, index) => (
                  <motion.div
                    key={item.year + item.degree}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`${colors.accentLight} p-5 rounded-2xl transition-all duration-300 hover:shadow-md border ${colors.inputBorder}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className={colors.primaryDark}>{item.degree}</h4>
                      <div className={`${colors.badgeBg} ${colors.badgeText} px-3 py-1 rounded-full border ${colors.inputBorder}`}>
                        {item.year}
                      </div>
                    </div>
                    <p className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>{item.school}</p>
                    <p className={colors.secondary}>{item.gpa}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Hobbies Card */}
          <div className={`${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
            <div className="p-8 sm:p-10">
              <h3 className={`${colors.primaryDark} mb-6 text-center`}>Interests & Hobbies</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {hobbies.map((hobby, index) => {
                  const Icon = hobby.icon;
                  return (
                    <motion.div
                      key={hobby.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`${colors.accentLight} rounded-2xl p-4 text-center transition-all duration-300 hover:shadow-md cursor-pointer border ${colors.inputBorder}`}
                    >
                      <Icon className={`${colors.iconText} mx-auto mb-2`} size={28} />
                      <div className={`${colors.primaryDark} mb-1`}>{hobby.label}</div>
                      <div className={colors.textPrimary === 'text-gray-100' ? 'text-gray-400' : 'text-gray-600'}>{hobby.description}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}