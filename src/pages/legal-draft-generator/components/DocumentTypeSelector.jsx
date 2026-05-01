import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const DocumentTypeSelector = ({ selectedType, onTypeSelect, className = '' }) => {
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

  const documentTypes = [
    {
      id: 'legal-notice',
      icon: 'FileText',
      title: {
        en: 'Legal Notice',
        hi: 'कानूनी नोटिस'
      },
      description: {
        en: 'Formal notice to demand action or warn of legal consequences',
        hi: 'कार्रवाई की मांग या कानूनी परिणामों की चेतावनी के लिए औपचारिक नोटिस'
      },
      useCases: {
        en: ['Rent disputes', 'Contract breaches', 'Property issues', 'Employment matters'],
        hi: ['किराया विवाद', 'अनुबंध उल्लंघन', 'संपत्ति के मुद्दे', 'रोजगार मामले']
      },
      timeEstimate: {
        en: '5-10 minutes',
        hi: '5-10 मिनट'
      },
      complexity: 'medium'
    },
    {
      id: 'complaint',
      icon: 'AlertTriangle',
      title: {
        en: 'Legal Complaint',
        hi: 'कानूनी शिकायत'
      },
      description: {
        en: 'Formal complaint to initiate legal proceedings',
        hi: 'कानूनी कार्यवाही शुरू करने के लिए औपचारिक शिकायत'
      },
      useCases: {
        en: ['Consumer disputes', 'Service deficiency', 'Fraud cases', 'Civil matters'],
        hi: ['उपभोक्ता विवाद', 'सेवा की कमी', 'धोखाधड़ी के मामले', 'सिविल मामले']
      },
      timeEstimate: {
        en: '10-15 minutes',
        hi: '10-15 मिनट'
      },
      complexity: 'high'
    },
    {
      id: 'copyright-takedown',
      icon: 'Shield',
      title: {
        en: 'Copyright Takedown Notice',
        hi: 'कॉपीराइट टेकडाउन नोटिस'
      },
      description: {
        en: 'DMCA-style notice to remove copyrighted content',
        hi: 'कॉपीराइट सामग्री हटाने के लिए DMCA-शैली की सूचना'
      },
      useCases: {
        en: ['Content theft', 'Image misuse', 'Video piracy', 'Text plagiarism'],
        hi: ['सामग्री चोरी', 'छवि दुरुपयोग', 'वीडियो पायरेसी', 'पाठ साहित्यिक चोरी']
      },
      timeEstimate: {
        en: '3-7 minutes',
        hi: '3-7 मिनट'
      },
      complexity: 'low'
    },
    {
      id: 'demand-letter',
      icon: 'Mail',
      title: {
        en: 'Demand Letter',
        hi: 'मांग पत्र'
      },
      description: {
        en: 'Formal demand for payment or action before legal action',
        hi: 'कानूनी कार्रवाई से पहले भुगतान या कार्रवाई की औपचारिक मांग'
      },
      useCases: {
        en: ['Unpaid invoices', 'Loan recovery', 'Damage compensation', 'Service delivery'],
        hi: ['अवैतनिक बिल', 'ऋण वसूली', 'नुकसान मुआवजा', 'सेवा वितरण']
      },
      timeEstimate: {
        en: '7-12 minutes',
        hi: '7-12 मिनट'
      },
      complexity: 'medium'
    },
    {
      id: 'cease-desist',
      icon: 'StopCircle',
      title: {
        en: 'Cease & Desist Letter',
        hi: 'बंद करो और रुको पत्र'
      },
      description: {
        en: 'Order to stop harmful or illegal activity immediately',
        hi: 'हानिकारक या अवैध गतिविधि तुरंत बंद करने का आदेश'
      },
      useCases: {
        en: ['Harassment', 'Defamation', 'Trademark infringement', 'Privacy violation'],
        hi: ['उत्पीड़न', 'मानहानि', 'ट्रेडमार्क उल्लंघन', 'गोपनीयता उल्लंघन']
      },
      timeEstimate: {
        en: '5-8 minutes',
        hi: '5-8 मिनट'
      },
      complexity: 'medium'
    },
    {
      id: 'agreement-draft',
      icon: 'FileCheck',
      title: {
        en: 'Agreement Draft',
        hi: 'समझौता मसौदा'
      },
      description: {
        en: 'Basic contract or agreement template',
        hi: 'बुनियादी अनुबंध या समझौता टेम्पलेट'
      },
      useCases: {
        en: ['Service agreements', 'Rental contracts', 'Partnership deals', 'Employment terms'],
        hi: ['सेवा समझौते', 'किराया अनुबंध', 'साझेदारी सौदे', 'रोजगार शर्तें']
      },
      timeEstimate: {
        en: '15-20 minutes',
        hi: '15-20 मिनट'
      },
      complexity: 'high'
    }
  ];

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getComplexityLabel = (complexity) => {
    const labels = {
      en: { low: 'Simple', medium: 'Moderate', high: 'Complex' },
      hi: { low: 'सरल', medium: 'मध्यम', high: 'जटिल' }
    };
    return labels?.[currentLanguage]?.[complexity];
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          {currentLanguage === 'en' ? 'Choose Document Type' : 'दस्तावेज़ प्रकार चुनें'}
        </h2>
        <p className="text-sm text-muted-foreground">
          {currentLanguage === 'en' ?'Select the type of legal document you want to generate' :'आप जो कानूनी दस्तावेज़ बनाना चाहते हैं उसका प्रकार चुनें'
          }
        </p>
      </div>
      <div className="grid gap-4">
        {documentTypes?.map((type) => (
          <div
            key={type?.id}
            className={`border rounded-lg p-4 cursor-pointer transition-smooth hover:shadow-soft ${
              selectedType === type?.id
                ? 'border-primary bg-primary/5 shadow-soft'
                : 'border-border bg-card hover:border-primary/50'
            }`}
            onClick={() => onTypeSelect(type?.id)}
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                selectedType === type?.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                <Icon name={type?.icon} size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">
                    {type?.title?.[currentLanguage]}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-medium ${getComplexityColor(type?.complexity)}`}>
                      {getComplexityLabel(type?.complexity)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {type?.timeEstimate?.[currentLanguage]}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {type?.description?.[currentLanguage]}
                </p>
                
                <div className="flex flex-wrap gap-1">
                  {type?.useCases?.[currentLanguage]?.slice(0, 3)?.map((useCase, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-muted text-muted-foreground"
                    >
                      {useCase}
                    </span>
                  ))}
                  {type?.useCases?.[currentLanguage]?.length > 3 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs text-muted-foreground">
                      +{type?.useCases?.[currentLanguage]?.length - 3} {currentLanguage === 'en' ? 'more' : 'और'}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex-shrink-0">
                {selectedType === type?.id ? (
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Icon name="Check" size={12} color="white" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-border"></div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedType && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Info" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              {currentLanguage === 'en' ? 'What happens next?' : 'आगे क्या होगा?'}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {currentLanguage === 'en' ?'You\'ll fill in specific details about your case, and our AI will generate a professional legal document tailored to your situation.'
              : 'आप अपने मामले के बारे में विशिष्ट विवरण भरेंगे, और हमारा AI आपकी स्थिति के अनुकूल एक पेशेवर कानूनी दस्तावेज़ तैयार करेगा।'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default DocumentTypeSelector;