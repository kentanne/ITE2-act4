'use client';
import { useState } from 'react';
import { Send, CheckCircle, Mail, MapPin, Github, Facebook, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../../components/ThemeContext';
import Navigation from '../../components/Navigation';
import ThemeSelector from '../../components/ThemeSelector';

export default function ContactPage() {
  const { colors } = useTheme();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'ecalkentanng@gmail.com' },
    { icon: MapPin, label: 'Location', value: 'Zambales, Philippines' },
    { icon: Github, label: 'GitHub', value: 'github.com/kentanne', url: 'https://github.com/kentanne' },
    { icon: Facebook, label: 'Facebook', value: 'facebook.com/kntnncl', url: 'https://www.facebook.com/kntnncl' },
    { icon: Instagram, label: 'Instagram', value: 'instagram.com/kntnncl', url: 'https://www.instagram.com/kntnncl/' },
  ];

  // Determine text color based on theme
  const inputTextColor = colors.textPrimary === 'text-gray-100' ? 'text-white' : 'text-gray-900';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient} font-sans transition-all duration-700`}>
      <Navigation />
      <ThemeSelector />
      
      <div className="flex items-center justify-center min-h-screen p-4 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl grid md:grid-cols-2 gap-6"
        >
          {/* Contact Form Card */}
          <div className={`${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
            <div className="p-6">
              <div className="text-center mb-5">
                <h2 className={`${colors.primary} mb-1 text-xl`}>Get In Touch</h2>
                <p className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-300' : 'text-gray-600'} text-xs`}>
                  I'd love to hear from you! Send me a message.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="space-y-1">
                    <label htmlFor="name" className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-200' : 'text-gray-700'} text-xs`}>
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full rounded-2xl border-2 ${colors.inputBorder} ${colors.inputFocus} ${colors.inputBg} ${inputTextColor} px-3 py-2 transition-all duration-300 text-sm placeholder-gray-500`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-200' : 'text-gray-700'} text-xs`}>
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full rounded-2xl border-2 ${colors.inputBorder} ${colors.inputFocus} ${colors.inputBg} ${inputTextColor} px-3 py-2 transition-all duration-300 text-sm placeholder-gray-500`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-200' : 'text-gray-700'} text-xs`}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      placeholder="Write your message here..."
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full rounded-2xl border-2 ${colors.inputBorder} ${colors.inputFocus} ${colors.inputBg} ${inputTextColor} px-3 py-2 transition-all duration-300 resize-none text-sm placeholder-gray-500`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full bg-gradient-to-r ${colors.buttonGradient} ${colors.buttonHover} text-white rounded-full py-2 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-1 text-sm`}
                  >
                    <Send size={14} />
                    Send Message
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="flex justify-center mb-3">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className={`p-3 bg-gradient-to-br ${colors.buttonGradient} rounded-full shadow-md`}
                    >
                      <CheckCircle className="text-white" size={24} />
                    </motion.div>
                  </div>
                  <h3 className={`${colors.secondary} mb-1 text-base`}>Message Sent!</h3>
                  <p className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-300' : 'text-gray-600'} text-xs`}>
                    Thank you for reaching out. I'll get back to you soon! ✨
                  </p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Contact Info Card */}
          <div className={`${colors.cardBg} backdrop-blur-sm rounded-3xl shadow-xl border-2 ${colors.cardBorder} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
            <div className="p-6">
              <h3 className={`${colors.primaryDark} mb-4 text-center text-lg`}>Contact Information</h3>
              <div className="space-y-3">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-start gap-3 p-3 ${colors.accentLight} rounded-2xl transition-all duration-300 hover:shadow-md border ${colors.inputBorder}`}
                    >
                      <div className={`p-1.5 ${colors.iconBg} rounded-full ${colors.iconText}`}>
                        <Icon size={16} />
                      </div>
                      <div className="flex-1">
                        <div className={`${colors.textPrimary === 'text-gray-100' ? 'text-gray-400' : 'text-gray-600'} mb-0.5 text-xs`}>{info.label}</div>
                        {info.url ? (
                          <a 
                            href={info.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`${colors.primaryDark} hover:underline transition-all duration-300 text-sm`}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className={`${colors.primaryDark} text-sm`}>{info.value}</div>
                        )}
                      </div>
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