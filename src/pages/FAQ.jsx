import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import { createPageUrl } from "@/utils";

export default function FAQPage() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-[#FEFAE0]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#1B4332] via-[#2D5A45] to-[#1B4332] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/3 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4AF37] font-medium tracking-wide uppercase text-sm mb-4">
              Support
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t.faq.title}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t.faq.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {t.faq.questions.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  className={`bg-white rounded-2xl shadow-sm overflow-hidden border-2 transition-colors duration-300 ${
                    openIndex === index ? 'border-[#D4AF37]' : 'border-transparent'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        openIndex === index ? 'bg-[#D4AF37]' : 'bg-[#1B4332]/10'
                      }`}>
                        <HelpCircle className={`w-5 h-5 ${
                          openIndex === index ? 'text-white' : 'text-[#1B4332]'
                        }`} />
                      </div>
                      <span className="font-semibold text-[#1B4332] text-lg pr-8">
                        {item.q}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className={`w-5 h-5 ${
                        openIndex === index ? 'text-[#D4AF37]' : 'text-gray-400'
                      }`} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-8 pb-6 pl-24">
                          <p className="text-gray-600 leading-relaxed">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="bg-gradient-to-br from-[#1B4332] to-[#2D5A45] rounded-3xl p-12 shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-4">
                Still have questions?
              </h2>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                Can't find the answer you're looking for? Our team is here to help with any questions about G-Box.
              </p>
              <Link to={createPageUrl('Contact')}>
                <Button 
                  size="lg"
                  className="bg-[#D4AF37] hover:bg-[#B8962E] text-white px-10"
                >
                  {t.nav.contact}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}