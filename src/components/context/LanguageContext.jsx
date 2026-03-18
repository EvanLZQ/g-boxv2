import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      models: "Models",
      customization: "Customization",
      useCases: "Use Cases",
      gallery: "Gallery",
      faq: "FAQ",
      contact: "Contact",
      getQuote: "Get a Quote"
    },
    // Hero
    hero: {
      title: "Golf. Anywhere.",
      subtitle: "The ultimate portable indoor golf experience",
      cta: "Explore Models",
      secondaryCta: "Contact Us"
    },
    // What is G-Box
    whatIs: {
      title: "What is G-Box?",
      description: "G-Box is a revolutionary self-contained, portable indoor golf simulator unit. Fully equipped and ready to deliver an immersive golf experience wherever you need it—no installation required, just transport and play.",
      features: [
        "Complete plug-and-play system",
        "Premium GolfIn IDRA II simulator",
        "Climate-controlled interior",
        "Fits up to 8 golfers"
      ]
    },
    // Features
    features: {
      title: "Why G-Box?",
      cost: {
        title: "Cost-Effective",
        description: "Premium golf experience without the premium price tag. Starting from just $9,999 CAD."
      },
      setup: {
        title: "Zero Setup Time",
        description: "No construction, no installation. Transport it, plug it in, and you're ready to play."
      },
      portable: {
        title: "Fully Portable",
        description: "Move your golf experience anywhere. Perfect for seasonal locations or multiple venues."
      },
      custom: {
        title: "Fully Customizable",
        description: "Tailor every detail to your needs—interior design, simulator choice, branding, and more."
      }
    },
    // Use Cases Preview
    useCasesPreview: {
      title: "Perfect For",
      camping: "Camping & Resorts",
      golf: "Golf Clubs & Ranges",
      events: "Events & Corporate",
      private: "Private Residences"
    },
    // Specs
    specs: {
      title: "Specifications",
      dimensions: "Dimensions",
      weight: "Weight",
      capacity: "Capacity",
      simulator: "Simulator",
      golfers: "golfers"
    },
    // Models
    models: {
      title: "Choose Your G-Box",
      subtitle: "Two sizes, endless possibilities",
      pro: {
        name: "G-Box Pro",
        tagline: "For Business & Events",
        description: "The flagship G-Box experience. Perfect for commercial venues, events, and golf facilities looking to add a premium attraction.",
        price: "Starting from $14,999 CAD",
        priceNote: "Base configuration. Customization options available.",
        features: [
          "4m × 4m × 8m dimensions",
          "1,500 KG total weight",
          "Fits up to 8 golfers",
          "GolfIn IDRA II simulator included",
          "Commercial-grade construction",
          "Full branding options"
        ]
      },
      home: {
        name: "G-Box Home",
        tagline: "For Your Backyard",
        description: "Bring the golf course to your home. Compact enough for residential properties, powerful enough for serious golfers.",
        price: "Starting from $9,999 CAD",
        priceNote: "Base configuration. Customization options available.",
        features: [
          "3m × 3m × 5m dimensions",
          "1,000 KG total weight",
          "Perfect for 1-4 golfers",
          "GolfIn IDRA II simulator included",
          "Residential-friendly design",
          "Personal customization options"
        ]
      },
      compare: "Compare Models",
      requestQuote: "Request a Quote"
    },
    // Customization
    customization: {
      title: "Make It Yours",
      subtitle: "Every G-Box can be tailored to your exact specifications",
      interior: {
        title: "Interior",
        items: ["Premium flooring options", "Custom lighting design", "Seating & furniture", "Sound system", "Climate control upgrades", "Mini bar / refreshments area"]
      },
      technology: {
        title: "Technology",
        items: ["Simulator brand choice", "Display upgrades", "Entertainment systems", "Smart controls", "Additional sensors"]
      },
      exterior: {
        title: "Exterior",
        items: ["Custom paint colors", "Full wrap branding", "Logo placement", "Window tinting", "Lighting accents"]
      },
      cta: "Contact us to discuss your custom G-Box",
      ctaButton: "Get Custom Quote"
    },
    // Use Cases Page
    useCases: {
      title: "Where G-Box Shines",
      subtitle: "Discover how different industries are using G-Box",
      camping: {
        title: "Camping & Resorts",
        description: "Add a unique entertainment option that sets your venue apart. Perfect for rainy days or evening entertainment.",
        benefits: ["Seasonal flexibility", "Weather-independent activity", "Premium guest experience", "Easy to relocate"]
      },
      golf: {
        title: "Golf Clubs & Driving Ranges",
        description: "Expand your offerings without expanding your building. Offer year-round practice regardless of weather.",
        benefits: ["Year-round revenue", "No construction needed", "Attract new members", "Tournament practice"]
      },
      events: {
        title: "Events & Corporate",
        description: "Create memorable experiences at trade shows, corporate events, or private parties.",
        benefits: ["Unique attraction", "Brand activation ready", "Easy logistics", "Memorable experiences"]
      },
      private: {
        title: "Private Residences",
        description: "The ultimate backyard upgrade for golf enthusiasts. Practice anytime without leaving home.",
        benefits: ["Practice at home", "No club fees", "Family entertainment", "Property value add"]
      }
    },
    // Gallery
    gallery: {
      title: "Gallery",
      subtitle: "See G-Box in action",
      categories: {
        all: "All",
        exterior: "Exterior",
        interior: "Interior",
        inUse: "In Use"
      },
      comingSoon: "More photos and videos coming soon"
    },
    // FAQ
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about G-Box",
      questions: [
        {
          q: "How is G-Box transported?",
          a: "G-Box is designed for easy transport via flatbed truck or trailer. We coordinate delivery logistics and can have your unit delivered anywhere in Canada or the US."
        },
        {
          q: "What power requirements does it need?",
          a: "G-Box Pro requires a standard 240V/30A connection, while G-Box Home can operate on a standard 120V/20A household outlet. Both units are designed for easy electrical setup."
        },
        {
          q: "Can it be used year-round?",
          a: "Yes! G-Box features climate control that allows for comfortable use in all seasons, from hot summers to cold Canadian winters."
        },
        {
          q: "How long does installation take?",
          a: "There is no installation required. Once delivered, simply connect to power and you're ready to play. Total setup time is typically under 30 minutes."
        },
        {
          q: "What simulator comes included?",
          a: "The standard configuration includes the GolfIn IDRA II simulator, known for its accuracy and immersive experience. Custom simulator options are available upon request."
        },
        {
          q: "Can I customize the interior?",
          a: "Absolutely! Every aspect of the interior can be customized—flooring, lighting, seating, technology, and more. Contact us to discuss your vision."
        },
        {
          q: "Is there a warranty?",
          a: "Yes, all G-Box units come with a comprehensive warranty. Specific terms vary by configuration—contact us for details."
        },
        {
          q: "Do you offer financing?",
          a: "We work with several financing partners to make G-Box accessible. Contact us to discuss payment options."
        }
      ]
    },
    // Contact
    contact: {
      title: "Get In Touch",
      subtitle: "Ready to bring golf anywhere? Let's talk.",
      form: {
        name: "Your Name",
        email: "Email Address",
        interest: "I'm interested in...",
        message: "Your Message",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message sent! We'll be in touch soon.",
        error: "Something went wrong. Please try again."
      },
      info: {
        title: "Contact Information",
        email: "Email",
        location: "Service Area",
        locationValue: "Canada & United States"
      }
    },
    // Footer
    footer: {
      tagline: "The ultimate portable indoor golf experience",
      links: "Quick Links",
      legal: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      copyright: "© 2024 G-Box. All rights reserved.",
      canada: "Proudly Canadian"
    },
    // Currency
    currency: {
      cad: "CAD",
      usd: "USD"
    }
  },
  fr: {
    // Navigation
    nav: {
      home: "Accueil",
      models: "Modèles",
      customization: "Personnalisation",
      useCases: "Cas d'utilisation",
      gallery: "Galerie",
      faq: "FAQ",
      contact: "Contact",
      getQuote: "Obtenir un devis"
    },
    // Hero
    hero: {
      title: "Golf. Partout.",
      subtitle: "L'expérience de golf intérieur portable ultime",
      cta: "Explorer les modèles",
      secondaryCta: "Contactez-nous"
    },
    // What is G-Box
    whatIs: {
      title: "Qu'est-ce que G-Box?",
      description: "G-Box est une unité révolutionnaire de simulateur de golf intérieur autonome et portable. Entièrement équipée et prête à offrir une expérience de golf immersive où que vous en ayez besoin—aucune installation requise, transportez et jouez.",
      features: [
        "Système prêt à l'emploi",
        "Simulateur GolfIn IDRA II premium",
        "Intérieur climatisé",
        "Jusqu'à 8 golfeurs"
      ]
    },
    // Features
    features: {
      title: "Pourquoi G-Box?",
      cost: {
        title: "Économique",
        description: "Une expérience de golf premium sans le prix premium. À partir de seulement 9 999 $ CAD."
      },
      setup: {
        title: "Installation zéro",
        description: "Pas de construction, pas d'installation. Transportez, branchez et jouez."
      },
      portable: {
        title: "Entièrement portable",
        description: "Déplacez votre expérience de golf n'importe où. Parfait pour les emplacements saisonniers."
      },
      custom: {
        title: "Entièrement personnalisable",
        description: "Adaptez chaque détail à vos besoins—design intérieur, simulateur, marque et plus."
      }
    },
    // Use Cases Preview
    useCasesPreview: {
      title: "Parfait pour",
      camping: "Campings et Resorts",
      golf: "Clubs de Golf",
      events: "Événements et Entreprises",
      private: "Résidences Privées"
    },
    // Specs
    specs: {
      title: "Spécifications",
      dimensions: "Dimensions",
      weight: "Poids",
      capacity: "Capacité",
      simulator: "Simulateur",
      golfers: "golfeurs"
    },
    // Models
    models: {
      title: "Choisissez votre G-Box",
      subtitle: "Deux tailles, des possibilités infinies",
      pro: {
        name: "G-Box Pro",
        tagline: "Pour Entreprises et Événements",
        description: "L'expérience G-Box phare. Parfait pour les lieux commerciaux, événements et installations de golf.",
        price: "À partir de 14 999 $ CAD",
        priceNote: "Configuration de base. Options de personnalisation disponibles.",
        features: [
          "Dimensions 4m × 4m × 8m",
          "Poids total 1 500 KG",
          "Jusqu'à 8 golfeurs",
          "Simulateur GolfIn IDRA II inclus",
          "Construction commerciale",
          "Options de marque complètes"
        ]
      },
      home: {
        name: "G-Box Home",
        tagline: "Pour votre jardin",
        description: "Amenez le terrain de golf chez vous. Assez compact pour les propriétés résidentielles.",
        price: "À partir de 9 999 $ CAD",
        priceNote: "Configuration de base. Options de personnalisation disponibles.",
        features: [
          "Dimensions 3m × 3m × 5m",
          "Poids total 1 000 KG",
          "Parfait pour 1-4 golfeurs",
          "Simulateur GolfIn IDRA II inclus",
          "Design résidentiel",
          "Options de personnalisation"
        ]
      },
      compare: "Comparer les modèles",
      requestQuote: "Demander un devis"
    },
    // Customization
    customization: {
      title: "Personnalisez-le",
      subtitle: "Chaque G-Box peut être adapté à vos spécifications exactes",
      interior: {
        title: "Intérieur",
        items: ["Options de revêtement de sol", "Design d'éclairage personnalisé", "Sièges et mobilier", "Système audio", "Climatisation améliorée", "Mini bar / rafraîchissements"]
      },
      technology: {
        title: "Technologie",
        items: ["Choix de marque de simulateur", "Écrans améliorés", "Systèmes de divertissement", "Contrôles intelligents", "Capteurs supplémentaires"]
      },
      exterior: {
        title: "Extérieur",
        items: ["Couleurs personnalisées", "Habillage de marque complet", "Placement du logo", "Vitres teintées", "Accents lumineux"]
      },
      cta: "Contactez-nous pour discuter de votre G-Box personnalisé",
      ctaButton: "Obtenir un devis personnalisé"
    },
    // Use Cases Page
    useCases: {
      title: "Où G-Box excelle",
      subtitle: "Découvrez comment différentes industries utilisent G-Box",
      camping: {
        title: "Campings et Resorts",
        description: "Ajoutez une option de divertissement unique. Parfait pour les jours de pluie ou les soirées.",
        benefits: ["Flexibilité saisonnière", "Activité indépendante de la météo", "Expérience client premium", "Facile à déplacer"]
      },
      golf: {
        title: "Clubs de Golf et Driving Ranges",
        description: "Élargissez vos offres sans agrandir votre bâtiment. Offrez une pratique toute l'année.",
        benefits: ["Revenus toute l'année", "Pas de construction", "Attirer de nouveaux membres", "Pratique de tournoi"]
      },
      events: {
        title: "Événements et Entreprises",
        description: "Créez des expériences mémorables lors de salons, événements d'entreprise ou fêtes privées.",
        benefits: ["Attraction unique", "Prêt pour l'activation de marque", "Logistique facile", "Expériences mémorables"]
      },
      private: {
        title: "Résidences Privées",
        description: "L'amélioration ultime de jardin pour les passionnés de golf. Pratiquez à tout moment.",
        benefits: ["Pratiquez à la maison", "Pas de frais de club", "Divertissement familial", "Valeur ajoutée"]
      }
    },
    // Gallery
    gallery: {
      title: "Galerie",
      subtitle: "Voyez G-Box en action",
      categories: {
        all: "Tout",
        exterior: "Extérieur",
        interior: "Intérieur",
        inUse: "En utilisation"
      },
      comingSoon: "Plus de photos et vidéos à venir"
    },
    // FAQ
    faq: {
      title: "Questions Fréquentes",
      subtitle: "Tout ce que vous devez savoir sur G-Box",
      questions: [
        {
          q: "Comment G-Box est-il transporté?",
          a: "G-Box est conçu pour un transport facile par camion à plateau. Nous coordonnons la logistique de livraison partout au Canada ou aux États-Unis."
        },
        {
          q: "Quelles sont les exigences électriques?",
          a: "G-Box Pro nécessite une connexion 240V/30A standard, tandis que G-Box Home fonctionne sur une prise domestique 120V/20A standard."
        },
        {
          q: "Peut-il être utilisé toute l'année?",
          a: "Oui! G-Box dispose d'un système de climatisation permettant une utilisation confortable en toutes saisons."
        },
        {
          q: "Combien de temps prend l'installation?",
          a: "Aucune installation requise. Une fois livré, branchez simplement et jouez. Le temps de mise en place est généralement inférieur à 30 minutes."
        },
        {
          q: "Quel simulateur est inclus?",
          a: "La configuration standard inclut le simulateur GolfIn IDRA II. Des options personnalisées sont disponibles sur demande."
        },
        {
          q: "Puis-je personnaliser l'intérieur?",
          a: "Absolument! Chaque aspect de l'intérieur peut être personnalisé. Contactez-nous pour discuter de votre vision."
        },
        {
          q: "Y a-t-il une garantie?",
          a: "Oui, tous les G-Box sont couverts par une garantie complète. Contactez-nous pour les détails."
        },
        {
          q: "Offrez-vous du financement?",
          a: "Nous travaillons avec plusieurs partenaires de financement. Contactez-nous pour discuter des options de paiement."
        }
      ]
    },
    // Contact
    contact: {
      title: "Contactez-nous",
      subtitle: "Prêt à amener le golf partout? Parlons-en.",
      form: {
        name: "Votre nom",
        email: "Adresse courriel",
        interest: "Je suis intéressé par...",
        message: "Votre message",
        submit: "Envoyer le message",
        sending: "Envoi en cours...",
        success: "Message envoyé! Nous vous contacterons bientôt.",
        error: "Une erreur s'est produite. Veuillez réessayer."
      },
      info: {
        title: "Coordonnées",
        email: "Courriel",
        location: "Zone de service",
        locationValue: "Canada et États-Unis"
      }
    },
    // Footer
    footer: {
      tagline: "L'expérience de golf intérieur portable ultime",
      links: "Liens rapides",
      legal: "Légal",
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation",
      copyright: "© 2024 G-Box. Tous droits réservés.",
      canada: "Fièrement Canadien"
    },
    // Currency
    currency: {
      cad: "CAD",
      usd: "USD"
    }
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('CAD');

  useEffect(() => {
    const savedLang = localStorage.getItem('gbox-language');
    const savedCurrency = localStorage.getItem('gbox-currency');
    if (savedLang) setLanguage(savedLang);
    if (savedCurrency) setCurrency(savedCurrency);
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'fr' : 'en';
    setLanguage(newLang);
    localStorage.setItem('gbox-language', newLang);
  };

  const toggleCurrency = () => {
    const newCurrency = currency === 'CAD' ? 'USD' : 'CAD';
    setCurrency(newCurrency);
    localStorage.setItem('gbox-currency', newCurrency);
  };

  const t = translations[language];

  const formatPrice = (cadPrice) => {
    if (currency === 'USD') {
      const usdPrice = Math.round(cadPrice * 0.74);
      return `$${usdPrice.toLocaleString()} USD`;
    }
    return `$${cadPrice.toLocaleString()} CAD`;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      toggleLanguage, 
      currency, 
      toggleCurrency, 
      t, 
      formatPrice 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}