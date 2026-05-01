import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const WarningIndicators = ({ warnings, caseStrength, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [expandedWarning, setExpandedWarning] = useState(null);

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
      title: 'Important Considerations',
      subtitle: 'Potential challenges and risks to be aware of',
      caseStrength: 'Case Strength Assessment',
      frivolousWarning: 'Frivolous Case Warning',
      riskFactors: 'Risk Factors',
      recommendations: 'Recommendations',
      learnMore: 'Learn More',
      showLess: 'Show Less',
      strong: 'Strong',
      moderate: 'Moderate',
      weak: 'Weak',
      high: 'High Risk',
      medium: 'Medium Risk',
      low: 'Low Risk'
    },
    hi: {
      title: 'महत्वपूर्ण विचारणीय बातें',
      subtitle: 'संभावित चुनौतियां और जोखिम जिनसे अवगत होना चाहिए',
      caseStrength: 'मामले की मजबूती का आकलन',
      frivolousWarning: 'तुच्छ मामले की चेतावनी',
      riskFactors: 'जोखिम कारक',
      recommendations: 'सिफारिशें',
      learnMore: 'और जानें',
      showLess: 'कम दिखाएं',
      strong: 'मजबूत',
      moderate: 'मध्यम',
      weak: 'कमजोर',
      high: 'उच्च जोखिम',
      medium: 'मध्यम जोखिम',
      low: 'कम जोखिम'
    }
  };

  const getStrengthColor = (strength) => {
    switch (strength?.toLowerCase()) {
      case 'strong':
        return 'text-success bg-success/10 border-success/20';
      case 'moderate':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'weak':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'high':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'low':
        return 'text-success bg-success/10 border-success/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getWarningIcon = (type) => {
    switch (type) {
      case 'frivolous':
        return 'AlertTriangle';
      case 'evidence':
        return 'FileSearch';
      case 'jurisdiction':
        return 'MapPin';
      case 'timeline':
        return 'Clock';
      case 'cost':
        return 'IndianRupee';
      default:
        return 'AlertCircle';
    }
  };

  if (!warnings || warnings?.length === 0) {
    return null;
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="AlertTriangle" size={20} className="text-warning" />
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
      {/* Case Strength Assessment */}
      <div className={`border rounded-lg p-4 mb-6 ${getStrengthColor(caseStrength?.level)}`}>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-foreground">
            {labels?.[currentLanguage]?.caseStrength}
          </h4>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStrengthColor(caseStrength?.level)}`}>
            {labels?.[currentLanguage]?.[caseStrength?.level?.toLowerCase()]}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-3">
          {caseStrength?.description?.[currentLanguage]}
        </p>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${
              caseStrength?.level === 'strong' ? 'bg-success' :
              caseStrength?.level === 'moderate' ? 'bg-warning' : 'bg-destructive'
            }`}
            style={{ width: `${caseStrength?.score}%` }}
          />
        </div>
      </div>
      {/* Warning Items */}
      <div className="space-y-4">
        {warnings?.map((warning, index) => (
          <div key={warning?.id} className={`border rounded-lg overflow-hidden ${getRiskColor(warning?.severity)}`}>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="w-8 h-8 bg-card rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={getWarningIcon(warning?.type)} size={16} className="text-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-foreground">
                        {warning?.title?.[currentLanguage]}
                      </h4>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getRiskColor(warning?.severity)}`}>
                        {labels?.[currentLanguage]?.[warning?.severity?.toLowerCase()]}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {warning?.description?.[currentLanguage]}
                    </p>
                    
                    {/* Impact Indicators */}
                    {warning?.impacts && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {warning?.impacts?.map((impact, idx) => (
                          <span key={idx} className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                            {impact?.[currentLanguage]}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => setExpandedWarning(expandedWarning === warning?.id ? null : warning?.id)}
                  className="flex items-center space-x-1 text-xs text-primary hover:text-primary/80 transition-smooth ml-4"
                >
                  <span>
                    {expandedWarning === warning?.id 
                      ? labels?.[currentLanguage]?.showLess 
                      : labels?.[currentLanguage]?.learnMore
                    }
                  </span>
                  <Icon 
                    name={expandedWarning === warning?.id ? 'ChevronUp' : 'ChevronDown'} 
                    size={14} 
                  />
                </button>
              </div>
            </div>

            {/* Expanded Details */}
            {expandedWarning === warning?.id && (
              <div className="border-t border-border bg-muted/30 p-4">
                <div className="space-y-4">
                  {/* Risk Factors */}
                  {warning?.riskFactors && (
                    <div>
                      <h5 className="text-sm font-medium text-foreground mb-2">
                        {labels?.[currentLanguage]?.riskFactors}
                      </h5>
                      <ul className="space-y-1">
                        {warning?.riskFactors?.map((factor, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <Icon name="Minus" size={12} className="text-muted-foreground flex-shrink-0 mt-1" />
                            <span className="text-muted-foreground">{factor?.[currentLanguage]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendations */}
                  {warning?.recommendations && (
                    <div>
                      <h5 className="text-sm font-medium text-foreground mb-2">
                        {labels?.[currentLanguage]?.recommendations}
                      </h5>
                      <ul className="space-y-1">
                        {warning?.recommendations?.map((rec, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <Icon name="CheckCircle" size={12} className="text-success flex-shrink-0 mt-1" />
                            <span className="text-muted-foreground">{rec?.[currentLanguage]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Educational Content */}
                  {warning?.educationalContent && (
                    <div className="bg-card border border-border rounded-lg p-3">
                      <div className="flex items-start space-x-2">
                        <Icon name="BookOpen" size={14} className="text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <h6 className="text-sm font-medium text-foreground mb-1">
                            {currentLanguage === 'en' ? 'Learn More' : 'और जानें'}
                          </h6>
                          <p className="text-xs text-muted-foreground">
                            {warning?.educationalContent?.[currentLanguage]}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* General Disclaimer */}
      <div className="mt-6 p-4 bg-muted/50 border border-border rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h5 className="text-sm font-medium text-foreground mb-1">
              {currentLanguage === 'en' ? 'Important Disclaimer' : 'महत्वपूर्ण अस्वीकरण'}
            </h5>
            <p className="text-xs text-muted-foreground">
              {currentLanguage === 'en' ?'These warnings are generated based on AI analysis of your case details. They are meant to inform and educate, not to provide legal advice. Always consult with a qualified lawyer for professional legal guidance.' :'ये चेतावनियां आपके मामले के विवरण के एआई विश्लेषण के आधार पर उत्पन्न की गई हैं। ये सूचित करने और शिक्षित करने के लिए हैं, कानूनी सलाह प्रदान करने के लिए नहीं। पेशेवर कानूनी मार्गदर्शन के लिए हमेशा एक योग्य वकील से सलाह लें।'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarningIndicators;