import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlassCard from '../components/ui/GlassCard';
export default function ContactPage() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const subject = encodeURIComponent(`New G-Box Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `New contact form submission\n\nName: ${formData.name}\nEmail: ${formData.email}\nInterested in: ${formData.interest || 'Not specified'}\nLanguage: ${language.toUpperCase()}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:evanabysshchc@gmail.com?subject=${subject}&body=${body}`;

    setStatus('success');
    setFormData({ name: '', email: '', interest: '', message: '' });
  };

  const interestOptions = [
    { value: 'Pro', label: 'G-Box Pro' },
    { value: 'Home', label: 'G-Box Home' },
    { value: 'Both', label: language === 'fr' ? 'Les deux modèles' : 'Both models' },
    { value: 'Not Sure', label: language === 'fr' ? 'Pas encore sûr' : 'Not sure yet' },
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
              Get Started
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t.contact.title}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <GlassCard className="p-8 md:p-12 bg-white border-gray-100" hover={false}>
                  {status === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#1B4332] mb-3">
                        {t.contact.form.success}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        We typically respond within 24-48 hours.
                      </p>
                      <Button 
                        onClick={() => setStatus('idle')}
                        variant="outline"
                        className="border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white"
                      >
                        Send another message
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-[#1B4332] font-medium">
                            {t.contact.form.name}
                          </Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 h-12 rounded-xl"
                            placeholder="John Smith"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-[#1B4332] font-medium">
                            {t.contact.form.email}
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 h-12 rounded-xl"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="interest" className="text-[#1B4332] font-medium">
                          {t.contact.form.interest}
                        </Label>
                        <Select
                          value={formData.interest}
                          onValueChange={(value) => setFormData({ ...formData, interest: value })}
                        >
                          <SelectTrigger className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 h-12 rounded-xl">
                            <SelectValue placeholder={language === 'fr' ? 'Sélectionnez une option' : 'Select an option'} />
                          </SelectTrigger>
                          <SelectContent>
                            {interestOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-[#1B4332] font-medium">
                          {t.contact.form.message}
                        </Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                          rows={6}
                          className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 rounded-xl resize-none"
                          placeholder={language === 'fr' ? 'Décrivez votre projet ou posez vos questions...' : 'Tell us about your project or ask any questions...'}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full bg-[#1B4332] hover:bg-[#2D5A45] text-white h-14 text-lg rounded-xl"
                      >
                        {status === 'sending' ? (
                          <>
                            <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                            {t.contact.form.sending}
                          </>
                        ) : (
                          <>
                            {t.contact.form.submit}
                            <Send className="ml-2 w-5 h-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </GlassCard>
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <AnimatedSection delay={0.1}>
                <GlassCard className="p-8 bg-white border-gray-100" hover={false}>
                  <h3 className="text-xl font-bold text-[#1B4332] mb-6">
                    {t.contact.info.title}
                  </h3>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-[#D4AF37]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">{t.contact.info.email}</p>
                        <a 
                          href="mailto:evanabysshchc@gmail.com"
                          className="text-[#1B4332] font-medium hover:text-[#D4AF37] transition-colors"
                        >
                          evanabysshchc@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[#D4AF37]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">{t.contact.info.location}</p>
                        <p className="text-[#1B4332] font-medium">
                          {t.contact.info.locationValue}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <GlassCard className="p-8 bg-gradient-to-br from-[#1B4332] to-[#2D5A45] border-none" hover={false}>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {language === 'fr' ? 'Réponse rapide' : 'Quick Response'}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {language === 'fr' 
                      ? 'Nous répondons généralement dans les 24 à 48 heures. Pour les demandes urgentes, veuillez l\'indiquer dans votre message.'
                      : 'We typically respond within 24-48 hours. For urgent inquiries, please indicate in your message.'
                    }
                  </p>
                </GlassCard>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600"
                    alt="Golf"
                    className="w-full h-full object-cover"
                  />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}