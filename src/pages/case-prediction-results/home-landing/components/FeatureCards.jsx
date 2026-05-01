import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';

const FeatureCards = () => {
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

  const features = [
    {
      id: 1,
      icon: 'Brain',
      emoji: '🧠',
      route: '/legal-intake-chatbot',
      title: {
        en: 'AI Case Predictions',
        hi: 'एआई केस भविष्यवाणी'
      },
      description: {
        en: 'Get instant case outcome predictions with confidence scoring based on Indian legal precedents and data.',
        hi: 'भारतीय कानूनी मिसालों और डेटा के आधार पर विश्वास स्कोरिंग के साथ तत्काल केस परिणाम भविष्यवाणी प्राप्त करें।'
      },
      features: {
        en: ['High/Medium/Low confidence', 'Reasoning factors', 'Jurisdiction identification'],
        hi: ['उच्च/मध्यम/निम्न विश्वास', 'तर्क कारक', 'न्यायाधिकार पहचान']
      },
      buttonText: {
        en: 'Analyze My Case',
        hi: 'मेरे केस का विश्लेषण करें'
      }
    },
    {
      id: 2,
      icon: 'FileText',
      emoji: '🧾',
      route: '/legal-draft-generator',
      title: {
        en: 'Legal Document Generator',
        hi: 'कानूनी दस्तावेज़ जेनरेटर'
      },
      description: {
        en: 'Create professional legal notices, complaints, and copyright takedowns with automated templates.',
        hi: 'स्वचालित टेम्प्लेट के साथ पेशेवर कानूनी नोटिस, शिकायतें और कॉपीराइट टेकडाउन बनाएं।'
      },
      features: {
        en: ['PDF export ready', 'WhatsApp sharing', 'Cost estimation'],
        hi: ['पीडीएफ निर्यात तैयार', 'व्हाट्सएप साझाकरण', 'लागत अनुमान']
      },
      buttonText: {
        en: 'Generate Documents',
        hi: 'दस्तावेज़ बनाएं'
      }
    },
    {
      id: 3,
      icon: 'Users',
      emoji: '👩‍⚖️',
      route: '/lawyer-directory',
      title: {
        en: 'Find Legal Experts',
        hi: 'कानूनी विशेषज्ञ खोजें'
      },
      description: {
        en: 'Connect with verified lawyers, legal aid services, and NGOs based on your case type and location.',
        hi: 'अपने केस प्रकार और स्थान के आधार पर सत्यापित वकीलों, कानूनी सहायता सेवाओं और एनजीओ से जुड़ें।'
      },
      features: {
        en: ['Legal Aid options', 'Private lawyers', 'NGO connections'],
        hi: ['कानूनी सहायता विकल्प', 'निजी वकील', 'एनजीओ कनेक्शन']
      },
      buttonText: {
        en: 'Find Lawyers',
        hi: 'वकील खोजें'
      }
    }
    ,
    {
      id: 4,
      icon: 'Document',
      emoji: '📄',
      route: '/document-analysis',
      title: {
        en: 'Document Analysis',
        hi: 'दस्तावेज़ विश्लेषण'
      },
      description: {
        en: 'Upload legal documents (PDF/DOCX/TXT) and get AI-powered summaries, risk flags, and entity extraction.',
        hi: 'कानूनी दस्तावेज़ (PDF/DOCX/TXT) अपलोड करें और एआई-आधारित सारांश, जोखिम संकेत और संस्थाओं का निष्कर्ष प्राप्त करें।'
      },
      features: {
        en: ['Summaries & Simplified explanations', 'Entity extraction (names, dates, amounts)', 'Risk & clause highlights'],
        hi: ['सारांश और सरल व्याख्याएँ', 'संस्था निकाश (नाम, तिथि, राशि)', 'जोखिम और शर्तें हाइलाइट']
      },
      buttonText: {
        en: 'Analyze Document',
        hi: 'दस्तावेज़ विश्लेषण करें'
      }
    }
  ];

  const handleFeatureClick = (route) => {
    window.location.href = route;
  };

  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            {currentLanguage === 'en' ? 'Comprehensive Legal Solutions' : 'व्यापक कानूनी समाधान'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {currentLanguage === 'en' ?'Empowering Indian citizens with AI-driven legal assistance across all major case categories' :'सभी प्रमुख केस श्रेणियों में एआई-संचालित कानूनी सहायता के साथ भारतीय नागरिकों को सशक्त बनाना'
            }
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature) => (
            <div
              key={feature?.id}
              className="bg-card border border-border rounded-xl p-6 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Feature Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6 mx-auto">
                <span className="text-2xl">{feature?.emoji}</span>
                <Icon name={feature?.icon} size={24} className="text-primary ml-1" />
              </div>

              {/* Feature Content */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {feature?.title?.[currentLanguage]}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {feature?.description?.[currentLanguage]}
                </p>

                {/* Feature List */}
                <ul className="space-y-2 mb-6">
                  {feature?.features?.[currentLanguage]?.map((item, index) => (
                    <li key={index} className="flex items-center justify-center space-x-2 text-sm text-foreground">
                      <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <Button
                variant="outline"
                size="default"
                onClick={() => handleFeatureClick(feature?.route)}
                iconName="ArrowRight"
                iconPosition="right"
                fullWidth
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                {feature?.buttonText?.[currentLanguage]}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;