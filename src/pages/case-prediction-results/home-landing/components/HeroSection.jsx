import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';

const HeroSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const content = {
    en: {
      tagline: "Justice, simplified for everyone",
      subtitle: "AI-powered legal assistance for Indian citizens",
      description: "Get instant legal guidance, document generation, and lawyer connections through our secure, multilingual platform designed for the Indian legal system.",
      ctaButton: "Start Your Legal Journey",
      trustBadge1: "DPDP Act 2023 Compliant",
      trustBadge2: "Bank-Grade Security",
      trustBadge3: "Made in India"
    },
    hi: {
      tagline: "न्याय, सभी के लिए सरल",
      subtitle: "भारतीय नागरिकों के लिए एआई-संचालित कानूनी सहायता",
      description: "भारतीय कानूनी प्रणाली के लिए डिज़ाइन किए गए हमारे सुरक्षित, बहुभाषी प्लेटफॉर्म के माध्यम से तत्काल कानूनी मार्गदर्शन, दस्तावेज़ निर्माण और वकील कनेक्शन प्राप्त करें।",
      ctaButton: "अपनी कानूनी यात्रा शुरू करें",
      trustBadge1: "डीपीडीपी अधिनियम 2023 अनुपालित",
      trustBadge2: "बैंक-ग्रेड सुरक्षा",
      trustBadge3: "मेड इन इंडिया"
    }
  };

  const handleStartJourney = () => {
    window.location.href = '/legal-intake-chatbot';
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-orange-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Bilingual Logo */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-soft">
                <Icon name="Scale" size={28} color="white" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-3xl text-foreground">
                  NyaySetu
                </span>
                <span className="font-heading text-lg text-muted-foreground -mt-1">
                  न्यायसेतु
                </span>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
              {content?.[currentLanguage]?.tagline}
            </h1>
            
            <p className="text-xl md:text-2xl text-primary font-medium mb-4">
              {content?.[currentLanguage]?.subtitle}
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              {content?.[currentLanguage]?.description}
            </p>

            {/* CTA Button */}
            <div className="mb-12">
              <Button
                variant="default"
                size="lg"
                onClick={handleStartJourney}
                iconName="ArrowRight"
                iconPosition="right"
                className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {content?.[currentLanguage]?.ctaButton}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} className="text-success" />
                <span className="text-sm font-medium text-foreground">
                  {content?.[currentLanguage]?.trustBadge1}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="Lock" size={20} className="text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {content?.[currentLanguage]?.trustBadge2}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={20} className="text-secondary" />
                <span className="text-sm font-medium text-foreground">
                  {content?.[currentLanguage]?.trustBadge3}
                </span>
                <div className="w-6 h-4 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-sm ml-1 border border-border"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-accent rounded-full"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-warning rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroSection;