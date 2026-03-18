import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Tent, 
  Flag, 
  Calendar, 
  Home as HomeIcon,
  Check,
  ArrowRight,
  Quote
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlassCard from '../components/ui/GlassCard';
import { createPageUrl } from "@/utils";

export default function UseCasesPage() {
  const { t } = useLanguage();

  const useCases = [
    {
      id: 'camping',
      icon: Tent,
      title: t.useCases.camping.title,
      description: t.useCases.camping.description,
      benefits: t.useCases.camping.benefits,
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800',
      color: 'from-green-500 to-emerald-600',
      model: 'Pro'
    },
    {
      id: 'golf',
      icon: Flag,
      title: t.useCases.golf.title,
      description: t.useCases.golf.description,
      benefits: t.useCases.golf.benefits,
      image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800',
      color: 'from-blue-500 to-cyan-600',
      model: 'Pro'
    },
    {
      id: 'events',
      icon: Calendar,
      title: t.useCases.events.title,
      description: t.useCases.events.description,
      benefits: t.useCases.events.benefits,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      color: 'from-purple-500 to-pink-600',
      model: 'Pro'
    },
    {
      id: 'private',
      icon: HomeIcon,
      title: t.useCases.private.title,
      description: t.useCases.private.description,
      benefits: t.useCases.private.benefits,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      color: 'from-amber-500 to-orange-600',
      model: 'Home'
    },
  ];

  return (
    <div className="min-h-screen bg-[#FEFAE0]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#1B4332] via-[#2D5A45] to-[#1B4332] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4AF37] font-medium tracking-wide uppercase text-sm mb-4">
              Applications
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t.useCases.title}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t.useCases.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {useCases.map((useCase, index) => (
              <AnimatedSection key={useCase.id}>
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? '' : ''
                }`}>
                  {/* Image */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                      <img 
                        src={useCase.image}
                        alt={useCase.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/50 to-transparent`} />
                    </div>

                    {/* Icon Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className={`absolute -bottom-8 ${index % 2 === 1 ? '-left-8' : '-right-8'} bg-gradient-to-br ${useCase.color} rounded-2xl p-6 shadow-xl`}
                    >
                      <useCase.icon className="w-10 h-10 text-white" />
                    </motion.div>

                    {/* Recommended Model Tag */}
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                      <span className="text-sm font-medium text-[#1B4332]">
                        Recommended: <span className="text-[#D4AF37]">G-Box {useCase.model}</span>
                      </span>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mb-6">
                      {useCase.title}
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                      {useCase.description}
                    </p>

                    {/* Benefits */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-8">
                      {useCase.benefits.map((benefit, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Check className="w-4 h-4 text-[#D4AF37]" />
                          </div>
                          <span className="text-gray-700 font-medium">{benefit}</span>
                        </motion.div>
                      ))}
                    </div>

                    <Link to={createPageUrl('Contact')}>
                      <Button className="bg-[#1B4332] hover:bg-[#2D5A45] text-white px-8">
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#D4AF37] font-medium tracking-wide uppercase text-sm">
              Testimonials
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3">
              What Our Clients Say
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Coming Soon', role: 'Golf Resort Owner', quote: 'Client testimonials will be featured here.' },
              { name: 'Coming Soon', role: 'Event Planner', quote: 'Client testimonials will be featured here.' },
              { name: 'Coming Soon', role: 'Homeowner', quote: 'Client testimonials will be featured here.' },
            ].map((testimonial, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <GlassCard className="p-8 bg-white border-gray-100 h-full" hover={false}>
                  <Quote className="w-10 h-10 text-[#D4AF37]/30 mb-4" />
                  <p className="text-gray-600 italic mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#1B4332]/10 rounded-full flex items-center justify-center">
                      <span className="text-[#1B4332] font-bold">?</span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1B4332]">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1B4332] to-[#0D2818]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              Contact us to discuss how G-Box can benefit your business or home.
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