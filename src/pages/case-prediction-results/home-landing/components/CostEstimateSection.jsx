import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';

const CostEstimateSection = () => {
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

  const costEstimates = [
    {
      id: 1,
      type: {
        en: 'Tenant Dispute Notice',
        hi: 'किरायेदार विवाद नोटिस'
      },
      traditionalCost: '₹15,000 - ₹25,000',
      ourCost: '₹500 - ₹1,500',
      timeTraditional: {
        en: '7-15 days',
        hi: '7-15 दिन'
      },
      timeOurs: {
        en: '2-4 hours',
        hi: '2-4 घंटे'
      },
      icon: 'Home',
      savings: '90%'
    },
    {
      id: 2,
      type: {
        en: 'Consumer Complaint',
        hi: 'उपभोक्ता शिकायत'
      },
      traditionalCost: '₹8,000 - ₹20,000',
      ourCost: '₹300 - ₹800',
      timeTraditional: {
        en: '5-10 days',
        hi: '5-10 दिन'
      },
      timeOurs: {
        en: '1-3 hours',
        hi: '1-3 घंटे'
      },
      icon: 'ShoppingCart',
      savings: '85%'
    },
    {
      id: 3,
      type: {
        en: 'Employment Issue',
        hi: 'रोजगार मुद्दा'
      },
      traditionalCost: '₹12,000 - ₹30,000',
      ourCost: '₹400 - ₹1,200',
      timeTraditional: {
        en: '10-20 days',
        hi: '10-20 दिन'
      },
      timeOurs: {
        en: '3-6 hours',
        hi: '3-6 घंटे'
      },
      icon: 'Briefcase',
      savings: '88%'
    }
  ];

  const content = {
    en: {
      title: 'Transparent Cost Estimates',
      subtitle: 'See how much you can save with AI-powered legal assistance',
      traditional: 'Traditional Lawyer',
      withUs: 'With NyaySetu',
      cost: 'Cost',
      time: 'Time Required',
      savings: 'Average Savings',
      disclaimer: '* Costs are estimates based on market research. Actual costs may vary.'
    },
    hi: {
      title: 'पारदर्शी लागत अनुमान',
      subtitle: 'देखें कि आप एआई-संचालित कानूनी सहायता से कितनी बचत कर सकते हैं',
      traditional: 'पारंपरिक वकील',
      withUs: 'न्यायसेतु के साथ',
      cost: 'लागत',
      time: 'आवश्यक समय',
      savings: 'औसत बचत',
      disclaimer: '* लागतें बाजार अनुसंधान पर आधारित अनुमान हैं। वास्तविक लागत भिन्न हो सकती है।'
    }
  };

  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            {content?.[currentLanguage]?.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {content?.[currentLanguage]?.subtitle}
          </p>
        </div>

        {/* Cost Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {costEstimates?.map((estimate) => (
            <div
              key={estimate?.id}
              className="bg-card border border-border rounded-xl p-6 shadow-soft hover:shadow-lg transition-all duration-300"
            >
              {/* Case Type Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={estimate?.icon} size={20} className="text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  {estimate?.type?.[currentLanguage]}
                </h3>
              </div>

              {/* Cost Comparison */}
              <div className="space-y-4 mb-6">
                {/* Traditional Cost */}
                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">
                      {content?.[currentLanguage]?.traditional}
                    </span>
                    <Icon name="TrendingUp" size={16} className="text-destructive" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-destructive">
                      {estimate?.traditionalCost}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {content?.[currentLanguage]?.time}: {estimate?.timeTraditional?.[currentLanguage]}
                    </p>
                  </div>
                </div>

                {/* Our Cost */}
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">
                      {content?.[currentLanguage]?.withUs}
                    </span>
                    <Icon name="TrendingDown" size={16} className="text-success" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-success">
                      {estimate?.ourCost}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {content?.[currentLanguage]?.time}: {estimate?.timeOurs?.[currentLanguage]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Savings Badge */}
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full">
                  <Icon name="Percent" size={16} />
                  <span className="font-semibold">
                    {estimate?.savings} {content?.[currentLanguage]?.savings}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="IndianRupee" size={24} className="text-success" />
              </div>
              <p className="text-2xl font-bold text-success mb-1">₹50,000+</p>
              <p className="text-sm text-muted-foreground">
                {currentLanguage === 'en' ? 'Average Savings Per Case' : 'प्रति केस औसत बचत'}
              </p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="Clock" size={24} className="text-primary" />
              </div>
              <p className="text-2xl font-bold text-primary mb-1">85%</p>
              <p className="text-sm text-muted-foreground">
                {currentLanguage === 'en' ? 'Faster Processing' : 'तेज़ प्रसंस्करण'}
              </p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="Users" size={24} className="text-accent" />
              </div>
              <p className="text-2xl font-bold text-accent mb-1">10,000+</p>
              <p className="text-sm text-muted-foreground">
                {currentLanguage === 'en' ? 'Citizens Helped' : 'नागरिकों की सहायता की'}
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground text-center mt-6">
          {content?.[currentLanguage]?.disclaimer}
        </p>
      </div>
    </section>
  );
};

export default CostEstimateSection;