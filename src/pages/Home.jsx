import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Clock, 
  Truck, 
  Palette,
  Tent,
  Flag,
  Calendar,
  Home as HomeIcon,
  ArrowRight,
  Play,
  ChevronRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlassCard from '../components/ui/GlassCard';
import GBoxModel from '../components/three/GBoxModel';
import { createPageUrl } from "@/utils";

export default function HomePage() {
  const { t, formatPrice } = useLanguage();

  const features = [
    { 
      icon: DollarSign, 
      title: t.features.cost.title, 
      description: t.features.cost.description,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    { 
      icon: Clock, 
      title: t.features.setup.title, 
      description: t.features.setup.description,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    { 
      icon: Truck, 
      title: t.features.portable.title, 
      description: t.features.portable.description,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    { 
      icon: Palette, 
      title: t.features.custom.title, 
      description: t.features.custom.description,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
  ];

  const useCases = [
    { icon: Tent, name: t.useCasesPreview.camping, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800' },
    { icon: Flag, name: t.useCasesPreview.golf, image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800' },
    { icon: Calendar, name: t.useCasesPreview.events, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800' },
    { icon: HomeIcon, name: t.useCasesPreview.private, image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B4332] via-[#2D5A45] to-[#1B4332]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        {/* Animated particles/dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#D4AF37]/30 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight 
              }}
              animate={{ 
                y: [null, Math.random() * -200],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ 
                duration: 5 + Math.random() * 5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
              >
                <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
                <span className="text-white/80 text-sm">Canada & USA</span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
                {t.hero.title}
              </h1>
              
              <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-xl mx-auto lg:mx-0">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link to={createPageUrl('Models')}>
                  <Button 
                    size="lg"
                    className="bg-[#D4AF37] hover:bg-[#B8962E] text-white px-8 py-6 text-lg font-medium group"
                  >
                    {t.hero.cta}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to={createPageUrl('Contact')}>
                  <Button 
                    size="lg"
                    className="bg-white/10 border border-white/30 text-white hover:bg-white/20 px-8 py-6 text-lg backdrop-blur-sm"
                  >
                    {t.hero.secondaryCta}
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10"
              >
                <div>
                  <p className="text-3xl font-bold text-[#D4AF37]">2</p>
                  <p className="text-white/60 text-sm">Models</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#D4AF37]">8</p>
                  <p className="text-white/60 text-sm">{t.specs.golfers}</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#D4AF37]">0</p>
                  <p className="text-white/60 text-sm">Setup Time</p>
                </div>
              </motion.div>
            </motion.div>

            {/* 3D Model */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[400px] lg:h-[600px]"
            >
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                </div>
              }>
                <GBoxModel className="w-full h-full" />
              </Suspense>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* What is G-Box Section */}
      <section className="py-24 lg:py-32 bg-[#FEFAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800"
                    alt="Golf simulator interior"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                  {/* Play Button Overlay */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <Play className="w-8 h-8 text-[#1B4332] ml-1" />
                    </div>
                  </motion.div>
                </div>

                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6"
                >
                  <p className="text-sm text-gray-500">Starting from</p>
                  <p className="text-2xl font-bold text-[#1B4332]">{formatPrice(9999)}</p>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <span className="text-[#D4AF37] font-medium tracking-wide uppercase text-sm">
                Discover
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#1B4332] mt-3 mb-6">
                {t.whatIs.title}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {t.whatIs.description}
              </p>

              <ul className="space-y-4">
                {t.whatIs.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <Link to={createPageUrl('Models')} className="inline-block mt-8">
                <Button className="bg-[#1B4332] hover:bg-[#2D5A45] text-white px-8">
                  {t.nav.models}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#D4AF37] font-medium tracking-wide uppercase text-sm">
              Benefits
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1B4332] mt-3">
              {t.features.title}
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <GlassCard className="p-8 h-full bg-white border-gray-100">
                  <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6`}>
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1B4332] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Preview */}
      <section className="py-24 lg:py-32 bg-[#1B4332]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#D4AF37] font-medium tracking-wide uppercase text-sm">
              Applications
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
              {t.useCasesPreview.title}
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <Link to={createPageUrl('UseCases')}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="relative group cursor-pointer"
                  >
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                      <img 
                        src={useCase.image}
                        alt={useCase.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center mb-4">
                        <useCase.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">
                        {useCase.name}
                      </h3>
                    </div>
                  </motion.div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to={createPageUrl('UseCases')}>
              <Button 
                className="bg-white/10 border border-white/30 text-white hover:bg-white/20 px-8 backdrop-blur-sm"
              >
                {t.nav.useCases}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Specs Preview */}
      <section className="py-24 lg:py-32 bg-[#FEFAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-[#D4AF37] font-medium tracking-wide uppercase text-sm">
                Technical
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#1B4332] mt-3 mb-8">
                {t.specs.title}
              </h2>

              <div className="space-y-6">
                {/* Pro Specs */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-[#1B4332]">G-Box Pro</h3>
                    <span className="text-[#D4AF37] font-semibold">{formatPrice(14999)}+</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.dimensions}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">4m × 4m × 8m</p>
                    </div>
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.weight}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">1,500 KG</p>
                    </div>
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.capacity}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">8 {t.specs.golfers}</p>
                    </div>
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.simulator}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">GolfIn IDRA II</p>
                    </div>
                  </div>
                </div>

                {/* Home Specs */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-[#1B4332]">G-Box Home</h3>
                    <span className="text-[#D4AF37] font-semibold">{formatPrice(9999)}+</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.dimensions}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">3m × 3m × 5m</p>
                    </div>
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.weight}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">1,000 KG</p>
                    </div>
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.capacity}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">1-4 {t.specs.golfers}</p>
                    </div>
                    <div className="bg-[#FEFAE0] rounded-xl p-4">
                      <p className="text-sm text-gray-500">{t.specs.simulator}</p>
                      <p className="text-lg font-semibold text-[#1B4332]">GolfIn IDRA II</p>
                    </div>
                  </div>
                </div>
              </div>

              <Link to={createPageUrl('Models')} className="inline-block mt-8">
                <Button className="bg-[#1B4332] hover:bg-[#2D5A45] text-white px-8">
                  {t.models.compare}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative h-[500px]">
                <Suspense fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                  </div>
                }>
                  <GBoxModel className="w-full h-full" size="large" />
                </Suspense>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-[#1B4332] to-[#0D2818] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Contact us today to discuss your G-Box needs and get a personalized quote.
            </p>
            <Link to={createPageUrl('Contact')}>
              <Button 
                size="lg"
                className="bg-[#D4AF37] hover:bg-[#B8962E] text-white px-12 py-6 text-lg font-medium"
              >
                {t.nav.getQuote}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}