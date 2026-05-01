import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const TrustSignalBanner = ({ className = '', variant = 'footer' }) => {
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

  const trustSignals = {
    en: {
      compliance: 'DPDP Act 2023 Compliant',
      security: 'Bank-Grade Security',
      encryption: '256-bit Encryption',
      privacy: 'Privacy Protected',
      legal: 'Legal AI Certified',
      support: '24/7 Support Available'
    },
    hi: {
      compliance: 'डीपीडीपी अधिनियम 2023 अनुपालित',
      security: 'बैंक-ग्रेड सुरक्षा',
      encryption: '256-बिट एन्क्रिप्शन',
      privacy: 'गोपनीयता संरक्षित',
      legal: 'कानूनी एआई प्रमाणित',
      support: '24/7 सहायता उपलब्ध'
    }
  };

  const trustItems = [
    {
      icon: 'Shield',
      key: 'compliance',
      color: 'text-success'
    },
    {
      icon: 'Lock',
      key: 'security',
      color: 'text-primary'
    },
    {
      icon: 'Key',
      key: 'encryption',
      color: 'text-accent'
    },
    {
      icon: 'Eye',
      key: 'privacy',
      color: 'text-warning'
    },
    {
      icon: 'Award',
      key: 'legal',
      color: 'text-secondary'
    },
    {
      icon: 'Headphones',
      key: 'support',
      color: 'text-success'
    }
  ];

  if (variant === 'inline') {
    return (
      <div className={`bg-muted/50 border border-border rounded-lg p-4 ${className}`}>
        <div className="flex items-center justify-center space-x-6 flex-wrap gap-2">
          {trustItems?.slice(0, 3)?.map((item) => (
            <div key={item?.key} className="flex items-center space-x-2">
              <Icon name={item?.icon} size={16} className={item?.color} />
              <span className="text-xs font-medium text-foreground">
                {trustSignals?.[currentLanguage]?.[item?.key]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-surface border-t border-border ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">
            {currentLanguage === 'en' ? 'Trusted Legal Technology' : 'विश्वसनीय कानूनी तकनीक'}
          </h3>
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
            {currentLanguage === 'en' ?'Your legal information is protected with enterprise-grade security and compliance standards designed for the Indian legal system.' :'आपकी कानूनी जानकारी भारतीय कानूनी प्रणाली के लिए डिज़ाइन किए गए एंटरप्राइज़-ग्रेड सुरक्षा और अनुपालन मानकों के साथ सुरक्षित है।'
            }
          </p>
        </div>

        {/* Trust Signals Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustItems?.map((item) => (
            <div key={item?.key} className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-card transition-smooth">
              <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-2`}>
                <Icon name={item?.icon} size={18} className={item?.color} />
              </div>
              <span className="text-xs font-medium text-foreground leading-tight">
                {trustSignals?.[currentLanguage]?.[item?.key]}
              </span>
            </div>
          ))}
        </div>

        {/* Compliance Details */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>
                {currentLanguage === 'en' ? 'Registered in India' : 'भारत में पंजीकृत'}
              </span>
              <span>•</span>
              <span>
                {currentLanguage === 'en' ? 'ISO 27001 Certified' : 'ISO 27001 प्रमाणित'}
              </span>
              <span>•</span>
              <span>
                {currentLanguage === 'en' ? 'Legal AI Ethics Board' : 'कानूनी एआई नैतिकता बोर्ड'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={12} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {currentLanguage === 'en' ? 'Made in India' : 'मेड इन इंडिया'}
              </span>
              <div className="w-4 h-3 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-sm ml-1"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignalBanner;