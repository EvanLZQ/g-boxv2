import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, MapPin, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { createPageUrl } from "@/utils";

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { name: t.nav.home, path: 'Home' },
    { name: t.nav.models, path: 'Models' },
    { name: t.nav.customization, path: 'Customization' },
    { name: t.nav.useCases, path: 'UseCases' },
    { name: t.nav.gallery, path: 'Gallery' },
    { name: t.nav.faq, path: 'FAQ' },
    { name: t.nav.contact, path: 'Contact' },
  ];

  return (
    <footer className="bg-[#1B4332] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold tracking-tight">G-Box</span>
                <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#D4AF37] text-white">
                  Golf
                </span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                {t.footer.tagline}
              </p>
              <div className="flex items-center space-x-2 text-sm text-white/60">
                <Leaf className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.footer.canada}</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-6 text-[#D4AF37]">
                {t.footer.links}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={createPageUrl(link.path)}
                      className="text-white/70 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-6 text-[#D4AF37]">
                {t.nav.contact}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                  <a 
                    href="mailto:evanabysshchc@gmail.com"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    evanabysshchc@gmail.com
                  </a>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                  <span className="text-white/70 text-sm">
                    {t.contact.info.locationValue}
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Legal */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold mb-6 text-[#D4AF37]">
                {t.footer.legal}
              </h4>
              <ul className="space-y-3">
                <li>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {t.footer.privacy}
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {t.footer.terms}
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-white/50 text-sm">
              {t.footer.copyright}
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-white/50 text-sm">g-box.ca</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}