import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, DollarSign } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../context/LanguageContext';
import { createPageUrl } from "@/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, currency, toggleCurrency, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: t.nav.home, path: 'Home' },
    { name: t.nav.models, path: 'Models' },
    { name: t.nav.customization, path: 'Customization' },
    { name: t.nav.useCases, path: 'UseCases' },
    { name: t.nav.gallery, path: 'Gallery' },
    { name: t.nav.faq, path: 'FAQ' },
    { name: t.nav.contact, path: 'Contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-lg shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center space-x-2">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center"
              >
                <span className={`text-2xl font-bold tracking-tight ${
                  isScrolled ? 'text-[#1B4332]' : 'text-white'
                }`}>
                  G-Box
                </span>
                <span className={`ml-1 text-xs font-medium px-2 py-0.5 rounded ${
                  isScrolled 
                    ? 'bg-[#D4AF37] text-white' 
                    : 'bg-white/20 text-white'
                }`}>
                  Golf
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={createPageUrl(link.path)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-[#1B4332] hover:bg-[#1B4332]/5'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right side controls */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Language Toggle */}
              <button
                onClick={toggleLanguage}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isScrolled
                    ? 'text-gray-600 hover:bg-gray-100'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>{language.toUpperCase()}</span>
              </button>

              {/* Currency Toggle */}
              <button
                onClick={toggleCurrency}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isScrolled
                    ? 'text-gray-600 hover:bg-gray-100'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span>{currency}</span>
              </button>

              {/* CTA Button */}
              <Link to={createPageUrl('Contact')}>
                <Button 
                  className="bg-[#D4AF37] hover:bg-[#B8962E] text-white font-medium px-6"
                >
                  {t.nav.getQuote}
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl"
            >
              <div className="p-6 pt-24">
                <div className="space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={createPageUrl(link.path)}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-[#1B4332]/5 hover:text-[#1B4332] font-medium transition-all"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">Language</span>
                    <button
                      onClick={toggleLanguage}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700"
                    >
                      <Globe className="w-4 h-4" />
                      <span>{language.toUpperCase()}</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm text-gray-500">Currency</span>
                    <button
                      onClick={toggleCurrency}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700"
                    >
                      <DollarSign className="w-4 h-4" />
                      <span>{currency}</span>
                    </button>
                  </div>
                  <Link 
                    to={createPageUrl('Contact')}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button className="w-full bg-[#D4AF37] hover:bg-[#B8962E] text-white">
                      {t.nav.getQuote}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}