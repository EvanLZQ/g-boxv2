import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Building2, Home as HomeIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import GBoxModel from '../components/three/GBoxModel';
import { createPageUrl } from "@/utils";

export default function ModelsPage() {
  const { t, formatPrice, currency } = useLanguage();

  const models = [
    {
      id: 'pro',
      name: t.models.pro.name,
      tagline: t.models.pro.tagline,
      description: t.models.pro.description,
      price: currency === 'CAD' ? '$14,999 CAD' : '$11,099 USD',
      priceNote: t.models.pro.priceNote,
      features: t.models.pro.features,
      icon: Building2,
      color: 'from-[#1B4332] to-[#2D5A45]',
      accent: '#D4AF37',
      dimensions: { w: 4, h: 4, d: 8 },
      weight: '1,500 KG',
      capacity: '8',
      recommended: true
    },
    {
      id: 'home',
      name: t.models.home.name,
      tagline: t.models.home.tagline,
      description: t.models.home.description,
      price: currency === 'CAD' ? '$9,999 CAD' : '$7,399 USD',
      priceNote: t.models.home.priceNote,
      features: t.models.home.features,
      icon: HomeIcon,
      color: 'from-[#2D5A45] to-[#3D6B56]',
      accent: '#D4AF37',
      dimensions: { w: 3, h: 3, d: 5 },
      weight: '1,000 KG',
      capacity: '1-4',
      recommended: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#FEFAE0]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#1B4332] via-[#2D5A45] to-[#1B4332] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4AF37] font-medium tracking-wide uppercase text-sm mb-4">
              Our Products
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t.models.title}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t.models.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Models Grid */}
      <section className="py-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {models.map((model, index) => (
              <AnimatedSection key={model.id} delay={index * 0.2}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className={`relative bg-white rounded-3xl shadow-2xl overflow-hidden ${
                    model.recommended ? 'ring-2 ring-[#D4AF37]' : ''
                  }`}
                >
                  {model.recommended && (
                    <div className="absolute top-6 right-6 bg-[#D4AF37] text-white text-xs font-semibold px-4 py-1.5 rounded-full z-10">
                      Popular
                    </div>
                  )}

                  {/* Header */}
                  <div className={`bg-gradient-to-br ${model.color} p-8 pb-32 relative`}>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <model.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">{model.name}</h2>
                        <p className="text-white/70 text-sm">{model.tagline}</p>
                      </div>
                    </div>
                  </div>

                  {/* 3D Model */}
                  <div className="h-64 -mt-24 relative z-10">
                    <Suspense fallback={
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                      </div>
                    }>
                      <GBoxModel 
                        className="w-full h-full" 
                        size={model.id === 'home' ? 'small' : 'large'} 
                      />
                    </Suspense>
                  </div>

                  {/* Content */}
                  <div className="p-8 pt-4">
                    <p className="text-gray-600 mb-6">
                      {model.description}
                    </p>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="bg-[#FEFAE0] rounded-xl p-4 text-center">
                        <p className="text-xs text-gray-500 mb-1">{t.specs.dimensions}</p>
                        <p className="font-semibold text-[#1B4332]">
                          {model.dimensions.w}×{model.dimensions.h}×{model.dimensions.d}m
                        </p>
                      </div>
                      <div className="bg-[#FEFAE0] rounded-xl p-4 text-center">
                        <p className="text-xs text-gray-500 mb-1">{t.specs.weight}</p>
                        <p className="font-semibold text-[#1B4332]">{model.weight}</p>
                      </div>
                      <div className="bg-[#FEFAE0] rounded-xl p-4 text-center">
                        <p className="text-xs text-gray-500 mb-1">{t.specs.capacity}</p>
                        <p className="font-semibold text-[#1B4332]">{model.capacity}</p>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {model.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="w-5 h-5 bg-[#D4AF37]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[#D4AF37]" />
                          </div>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Price */}
                    <div className="border-t border-gray-100 pt-6">
                      <div className="flex items-end justify-between mb-2">
                        <div>
                          <p className="text-sm text-gray-500">Starting from</p>
                          <p className="text-3xl font-bold text-[#1B4332]">{model.price}</p>
                        </div>
                        <Link to={createPageUrl('Contact')}>
                          <Button className="bg-[#1B4332] hover:bg-[#2D5A45] text-white px-6">
                            {t.models.requestQuote}
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                      <p className="text-xs text-gray-400">{model.priceNote}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mb-4">
              {t.models.compare}
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-[#FEFAE0] rounded-3xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#1B4332]">
                      <th className="px-6 py-5 text-left text-white font-semibold">Feature</th>
                      <th className="px-6 py-5 text-center text-white font-semibold">G-Box Pro</th>
                      <th className="px-6 py-5 text-center text-white font-semibold">G-Box Home</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { feature: t.specs.dimensions, pro: '4m × 4m × 8m', home: '3m × 3m × 5m' },
                      { feature: t.specs.weight, pro: '1,500 KG', home: '1,000 KG' },
                      { feature: t.specs.capacity, pro: `8 ${t.specs.golfers}`, home: `1-4 ${t.specs.golfers}` },
                      { feature: t.specs.simulator, pro: 'GolfIn IDRA II', home: 'GolfIn IDRA II' },
                      { feature: 'Climate Control', pro: '✓', home: '✓' },
                      { feature: 'Customizable Interior', pro: '✓', home: '✓' },
                      { feature: 'Commercial Grade', pro: '✓', home: '—' },
                      { feature: 'Branding Options', pro: 'Full', home: 'Limited' },
                      { feature: 'Price', pro: currency === 'CAD' ? '$14,999+ CAD' : '$11,099+ USD', home: currency === 'CAD' ? '$9,999+ CAD' : '$7,399+ USD' },
                    ].map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-[#FEFAE0]/50'}>
                        <td className="px-6 py-4 font-medium text-[#1B4332]">{row.feature}</td>
                        <td className="px-6 py-4 text-center text-gray-700">{row.pro}</td>
                        <td className="px-6 py-4 text-center text-gray-700">{row.home}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#FEFAE0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mb-6">
              Not sure which model is right for you?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact us for a personalized consultation. We'll help you choose the perfect G-Box for your needs.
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
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}