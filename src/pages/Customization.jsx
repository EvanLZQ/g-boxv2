import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sofa, 
  Lightbulb, 
  Speaker, 
  Thermometer,
  Monitor,
  Gamepad2,
  Palette,
  Image,
  Sun,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlassCard from '../components/ui/GlassCard';
import { createPageUrl } from "@/utils";

export default function CustomizationPage() {
  const { t } = useLanguage();

  const categories = [
    {
      title: t.customization.interior.title,
      icon: Sofa,
      color: 'from-amber-500 to-orange-600',
      items: [
        { name: 'Premium flooring options', icon: Sparkles },
        { name: 'Custom lighting design', icon: Lightbulb },
        { name: 'Seating & furniture', icon: Sofa },
        { name: 'Sound system', icon: Speaker },
        { name: 'Climate control upgrades', icon: Thermometer },
        { name: 'Mini bar / refreshments area', icon: Sparkles },
      ],
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    },
    {
      title: t.customization.technology.title,
      icon: Monitor,
      color: 'from-blue-500 to-cyan-600',
      items: [
        { name: 'Simulator brand choice', icon: Monitor },
        { name: 'Display upgrades', icon: Monitor },
        { name: 'Entertainment systems', icon: Gamepad2 },
        { name: 'Smart controls', icon: Sparkles },
        { name: 'Additional sensors', icon: Sparkles },
      ],
      image: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800'
    },
    {
      title: t.customization.exterior.title,
      icon: Palette,
      color: 'from-purple-500 to-pink-600',
      items: [
        { name: 'Custom paint colors', icon: Palette },
        { name: 'Full wrap branding', icon: Image },
        { name: 'Logo placement', icon: Sparkles },
        { name: 'Window tinting', icon: Sun },
        { name: 'Lighting accents', icon: Lightbulb },
      ],
      image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FEFAE0]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#1B4332] via-[#2D5A45] to-[#1B4332] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4AF37] font-medium tracking-wide uppercase text-sm mb-4">
              Personalization
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t.customization.title}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t.customization.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {categories.map((category, index) => (
              <AnimatedSection key={index}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Image Side */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                      <img 
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20`} />
                    </div>
                    
                    {/* Floating Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className={`absolute -bottom-6 ${index % 2 === 1 ? '-left-6' : '-right-6'} bg-white rounded-2xl shadow-xl p-4`}
                    >
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                        <category.icon className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Content Side */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mb-6">
                      {category.title}
                    </h2>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      {category.items.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ x: 5 }}
                          className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                        >
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} bg-opacity-10 flex items-center justify-center`}>
                            <item.icon className="w-5 h-5 text-[#1B4332]" />
                          </div>
                          <span className="text-gray-700 font-medium">{item.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#D4AF37] font-medium tracking-wide uppercase text-sm">
              How It Works
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3">
              Customization Process
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Contact Us', description: 'Reach out with your requirements and vision' },
              { step: '02', title: 'Consultation', description: 'We discuss options and create a plan' },
              { step: '03', title: 'Design', description: 'Review and approve your custom design' },
              { step: '04', title: 'Delivery', description: 'Your custom G-Box is built and delivered' },
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="relative">
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/20" />
                  )}
                  <GlassCard className="p-6 bg-white border-gray-100 relative z-10" hover={false}>
                    <div className="w-16 h-16 bg-[#1B4332] rounded-2xl flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl font-bold text-[#D4AF37]">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#1B4332] mb-2 text-center">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm text-center">
                      {item.description}
                    </p>
                  </GlassCard>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1B4332] to-[#0D2818]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              {t.customization.cta}
            </h2>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              Every G-Box is unique. Tell us your vision and we'll make it a reality.
            </p>
            <Link to={createPageUrl('Contact')}>
              <Button 
                size="lg"
                className="bg-[#D4AF37] hover:bg-[#B8962E] text-white px-10"
              >
                {t.customization.ctaButton}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}