import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ExplainabilityPanel = ({ reasoningFactors, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [expandedFactor, setExpandedFactor] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const labels = {
    en: {
      title: 'Why This Prediction?',
      subtitle: 'Top 3 factors influencing the outcome',
      precedentCases: 'Similar Cases',
      legalPrinciple: 'Legal Principle',
      impact: 'Impact on Outcome',
      viewDetails: 'View Details',
      hideDetails: 'Hide Details',
      confidence: 'Factor Weight'
    },
    hi: {
      title: 'यह भविष्यवाणी क्यों?',
      subtitle: 'परिणाम को प्रभावित करने वाले शीर्ष 3 कारक',
      precedentCases: 'समान मामले',
      legalPrinciple: 'कानूनी सिद्धांत',
      impact: 'परिणाम पर प्रभाव',
      viewDetails: 'विवरण देखें',
      hideDetails: 'विवरण छुपाएं',
      confidence: 'कारक भार'
    }
  };

  const getFactorIcon = (type) => {
    switch (type) {
      case 'precedent':
        return 'Scale';
      case 'evidence':
        return 'FileSearch';
      case 'jurisdiction':
        return 'MapPin';
      case 'timeline':
        return 'Clock';
      default:
        return 'Info';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'positive':
        return 'text-success bg-success/10';
      case 'negative':
        return 'text-destructive bg-destructive/10';
      case 'neutral':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Brain" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {labels?.[currentLanguage]?.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {labels?.[currentLanguage]?.subtitle}
          </p>
        </div>
      </div>
      {/* Reasoning Factors */}
      <div className="space-y-4">
        {reasoningFactors?.map((factor, index) => (
          <div key={factor?.id} className="border border-border rounded-lg overflow-hidden">
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Icon name={getFactorIcon(factor?.type)} size={16} className="text-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        #{index + 1}
                      </span>
                      <h4 className="font-medium text-foreground">
                        {factor?.title?.[currentLanguage]}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {factor?.description?.[currentLanguage]}
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(factor?.impact)}`}>
                        {factor?.impactLabel?.[currentLanguage]}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-muted-foreground">
                          {labels?.[currentLanguage]?.confidence}:
                        </span>
                        <span className="text-xs font-medium text-foreground">
                          {factor?.weight}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setExpandedFactor(expandedFactor === factor?.id ? null : factor?.id)}
                  className="flex items-center space-x-1 text-xs text-primary hover:text-primary/80 transition-smooth ml-4"
                >
                  <span>
                    {expandedFactor === factor?.id 
                      ? labels?.[currentLanguage]?.hideDetails 
                      : labels?.[currentLanguage]?.viewDetails
                    }
                  </span>
                  <Icon 
                    name={expandedFactor === factor?.id ? 'ChevronUp' : 'ChevronDown'} 
                    size={14} 
                  />
                </button>
              </div>

              {/* Weight Bar */}
              <div className="w-full bg-muted rounded-full h-1.5">
                <div
                  className="bg-primary h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${factor?.weight}%` }}
                />
              </div>
            </div>

            {/* Expanded Details */}
            {expandedFactor === factor?.id && (
              <div className="border-t border-border bg-muted/30 p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-sm font-medium text-foreground mb-2">
                      {labels?.[currentLanguage]?.legalPrinciple}
                    </h5>
                    <p className="text-sm text-muted-foreground">
                      {factor?.legalPrinciple?.[currentLanguage]}
                    </p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-foreground mb-2">
                      {labels?.[currentLanguage]?.precedentCases}
                    </h5>
                    <div className="space-y-2">
                      {factor?.precedentCases?.map((precedent, idx) => (
                        <div key={idx} className="text-sm text-muted-foreground">
                          <span className="font-medium">{precedent?.name}</span>
                          <span className="text-xs ml-2">({precedent?.year})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* AI Disclaimer */}
      <div className="mt-6 p-3 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="AlertTriangle" size={16} className="text-warning flex-shrink-0 mt-0.5" />
          <p className="text-xs text-foreground">
            {currentLanguage === 'en' ?'This AI analysis is based on historical data and legal precedents. Consult a qualified lawyer for personalized legal advice.' :'यह एआई विश्लेषण ऐतिहासिक डेटा और कानूनी मिसालों पर आधारित है। व्यक्तिगत कानूनी सलाह के लिए एक योग्य वकील से सलाह लें।'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExplainabilityPanel;