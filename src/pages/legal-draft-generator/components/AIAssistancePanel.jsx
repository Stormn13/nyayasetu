import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIAssistancePanel = ({ documentType, formData, onSuggestionApply, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('suggestions');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const mockSuggestions = {
    'legal-notice': [
      {
        id: 1,
        type: 'improvement',
        title: {
          en: 'Add Specific Legal Grounds',
          hi: 'विशिष्ट कानूनी आधार जोड़ें'
        },
        description: {
          en: 'Include relevant sections of applicable laws to strengthen your notice',
          hi: 'अपने नोटिस को मजबूत बनाने के लिए लागू कानूनों के प्रासंगिक धाराओं को शामिल करें'
        },
        suggestion: {
          en: 'Reference Section 138 of Negotiable Instruments Act, 1881 for cheque bounce cases',
          hi: 'चेक बाउंस मामलों के लिए परक्राम्य लिखत अधिनियम, 1881 की धारा 138 का संदर्भ लें'
        },
        confidence: 'high'
      },
      {
        id: 2,
        type: 'language',
        title: {
          en: 'Enhance Legal Tone',
          hi: 'कानूनी स्वर बढ़ाएं'
        },
        description: {
          en: 'Use more formal legal language to increase effectiveness',
          hi: 'प्रभावशीलता बढ़ाने के लिए अधिक औपचारिक कानूनी भाषा का उपयोग करें'
        },
        suggestion: {
          en: 'Replace "you must" with "you are hereby called upon to"',
          hi: '"आपको चाहिए" को "आपसे अनुरोध है कि" से बदलें'
        },
        confidence: 'medium'
      },
      {
        id: 3,
        type: 'completeness',
        title: {
          en: 'Add Consequence Statement',
          hi: 'परिणाम कथन जोड़ें'
        },
        description: {
          en: 'Clearly state the legal consequences of non-compliance',
          hi: 'गैर-अनुपालन के कानूनी परिणामों को स्पष्ट रूप से बताएं'
        },
        suggestion: {
          en: 'Include specific mention of civil and criminal proceedings',
          hi: 'सिविल और आपराधिक कार्यवाही का विशिष्ट उल्लेख शामिल करें'
        },
        confidence: 'high'
      }
    ]
  };

  const mockPrecedents = [
    {
      id: 1,
      title: {
        en: 'Rent Recovery Notice - Delhi High Court',
        hi: 'किराया वसूली नोटिस - दिल्ली उच्च न्यायालय'
      },
      citation: 'AIR 2023 Del 145',
      relevance: 'high',
      summary: {
        en: 'Court upheld the validity of legal notice with 15-day compliance period for rent recovery',
        hi: 'न्यायालय ने किराया वसूली के लिए 15-दिन की अनुपालन अवधि के साथ कानूनी नोटिस की वैधता को बरकरार रखा'
      },
      keyPoint: {
        en: 'Specific mention of rental agreement terms strengthened the notice',
        hi: 'किराया समझौते की शर्तों का विशिष्ट उल्लेख ने नोटिस को मजबूत बनाया'
      }
    },
    {
      id: 2,
      title: {
        en: 'Consumer Complaint - National Commission',
        hi: 'उपभोक्ता शिकायत - राष्ट्रीय आयोग'
      },
      citation: 'NCDRC 2023 (2) CPJ 89',
      relevance: 'medium',
      summary: {
        en: 'Detailed documentation of service deficiency led to favorable judgment',
        hi: 'सेवा की कमी के विस्तृत दस्तावेजीकरण से अनुकूल निर्णय मिला'
      },
      keyPoint: {
        en: 'Timeline of events and evidence documentation was crucial',
        hi: 'घटनाओं की समयसीमा और साक्ष्य दस्तावेजीकरण महत्वपूर्ण था'
      }
    }
  ];

  const mockTips = [
    {
      id: 1,
      category: 'formatting',
      title: {
        en: 'Professional Formatting',
        hi: 'पेशेवर स्वरूपण'
      },
      tip: {
        en: 'Use clear headings, proper spacing, and consistent font throughout the document',
        hi: 'दस्तावेज़ में स्पष्ट शीर्षक, उचित स्थान और सुसंगत फ़ॉन्ट का उपयोग करें'
      },
      icon: 'Layout'
    },
    {
      id: 2,
      category: 'legal',
      title: {
        en: 'Evidence Documentation',
        hi: 'साक्ष्य दस्तावेजीकरण'
      },
      tip: {
        en: 'Attach relevant documents, receipts, and correspondence as supporting evidence',
        hi: 'सहायक साक्ष्य के रूप में प्रासंगिक दस्तावेज़, रसीदें और पत्राचार संलग्न करें'
      },
      icon: 'FileText'
    },
    {
      id: 3,
      category: 'delivery',
      title: {
        en: 'Proper Service',
        hi: 'उचित सेवा'
      },
      tip: {
        en: 'Send via registered post or courier with acknowledgment for legal validity',
        hi: 'कानूनी वैधता के लिए पावती के साथ रजिस्टर्ड डाक या कूरियर के माध्यम से भेजें'
      },
      icon: 'Mail'
    }
  ];

  const handleGenerateSuggestions = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  const getConfidenceColor = (confidence) => {
    switch (confidence) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getRelevanceColor = (relevance) => {
    switch (relevance) {
      case 'high': return 'bg-success/10 text-success border-success/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const tabs = [
    {
      id: 'suggestions',
      label: { en: 'AI Suggestions', hi: 'AI सुझाव' },
      icon: 'Lightbulb'
    },
    {
      id: 'precedents',
      label: { en: 'Legal Precedents', hi: 'कानूनी मिसालें' },
      icon: 'Scale'
    },
    {
      id: 'tips',
      label: { en: 'Best Practices', hi: 'सर्वोत्तम प्रथाएं' },
      icon: 'Target'
    }
  ];

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {currentLanguage === 'en' ? 'AI Legal Assistant' : 'AI कानूनी सहायक'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {currentLanguage === 'en' ? 'Smart suggestions to improve your document' : 'आपके दस्तावेज़ को बेहतर बनाने के लिए स्मार्ट सुझाव'}
            </p>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerateSuggestions}
            loading={isGenerating}
            iconName="Zap"
            iconPosition="left"
          >
            {isGenerating 
              ? (currentLanguage === 'en' ? 'Analyzing...' : 'विश्लेषण कर रहे हैं...')
              : (currentLanguage === 'en' ? 'Refresh' : 'रीफ्रेश')
            }
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-md p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded text-sm font-medium transition-smooth flex-1 justify-center ${
                activeTab === tab?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={14} />
              <span className="hidden sm:inline">{tab?.label?.[currentLanguage]}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {activeTab === 'suggestions' && (
          <div className="space-y-4">
            {mockSuggestions?.[documentType]?.map((suggestion) => (
              <div key={suggestion?.id} className="border border-border rounded-lg p-4 hover:shadow-soft transition-smooth">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      suggestion?.type === 'improvement' ? 'bg-primary' :
                      suggestion?.type === 'language' ? 'bg-secondary' : 'bg-accent'
                    }`}></div>
                    <h4 className="font-medium text-foreground">
                      {suggestion?.title?.[currentLanguage]}
                    </h4>
                  </div>
                  <span className={`text-xs font-medium ${getConfidenceColor(suggestion?.confidence)}`}>
                    {suggestion?.confidence}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {suggestion?.description?.[currentLanguage]}
                </p>
                
                <div className="bg-muted/50 rounded-md p-3 mb-3">
                  <p className="text-sm text-foreground font-mono">
                    {suggestion?.suggestion?.[currentLanguage]}
                  </p>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSuggestionApply(suggestion)}
                  iconName="Plus"
                  iconPosition="left"
                >
                  {currentLanguage === 'en' ? 'Apply Suggestion' : 'सुझाव लागू करें'}
                </Button>
              </div>
            )) || (
              <div className="text-center py-8">
                <Icon name="Lightbulb" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">
                  {currentLanguage === 'en' ? 'No suggestions available yet' : 'अभी तक कोई सुझाव उपलब्ध नहीं'}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'precedents' && (
          <div className="space-y-4">
            {mockPrecedents?.map((precedent) => (
              <div key={precedent?.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-foreground text-sm">
                    {precedent?.title?.[currentLanguage]}
                  </h4>
                  <span className={`text-xs px-2 py-1 rounded border ${getRelevanceColor(precedent?.relevance)}`}>
                    {precedent?.relevance}
                  </span>
                </div>
                
                <p className="text-xs text-muted-foreground mb-2 font-mono">
                  {precedent?.citation}
                </p>
                
                <p className="text-sm text-foreground mb-2">
                  {precedent?.summary?.[currentLanguage]}
                </p>
                
                <div className="bg-primary/5 border-l-2 border-primary pl-3 py-2">
                  <p className="text-sm text-foreground">
                    <strong>{currentLanguage === 'en' ? 'Key Point:' : 'मुख्य बिंदु:'}</strong> {precedent?.keyPoint?.[currentLanguage]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="space-y-4">
            {mockTips?.map((tip) => (
              <div key={tip?.id} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name={tip?.icon} size={16} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm mb-1">
                    {tip?.title?.[currentLanguage]}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {tip?.tip?.[currentLanguage]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={12} />
            <span>
              {currentLanguage === 'en' ? 'Powered by Legal AI' : 'कानूनी AI द्वारा संचालित'}
            </span>
          </div>
          <span>
            {currentLanguage === 'en' ? 'Last updated: Now' : 'अंतिम अपडेट: अभी'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AIAssistancePanel;