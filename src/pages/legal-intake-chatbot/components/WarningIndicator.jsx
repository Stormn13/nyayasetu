import React from 'react';
import Icon from '../../../components/AppIcon';

const WarningIndicator = ({ type, currentLanguage }) => {
  const getWarningConfig = (warningType) => {
    switch (warningType) {
      case 'frivolous':
        return {
          icon: 'AlertTriangle',
          title: { 
            en: 'Potential Frivolous Case Warning', 
            hi: 'संभावित तुच्छ मामले की चेतावनी' 
          },
          description: { 
            en: 'Based on the information provided, this case may not have strong legal grounds. Consider mediation or alternative dispute resolution first.',
            hi: 'प्रदान की गई जानकारी के आधार पर, इस मामले में मजबूत कानूनी आधार नहीं हो सकते हैं। पहले मध्यस्थता या वैकल्पिक विवाद समाधान पर विचार करें।'
          },
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20'
        };
      case 'insufficient':
        return {
          icon: 'Info',
          title: { 
            en: 'Insufficient Information', 
            hi: 'अपर्याप्त जानकारी' 
          },
          description: { 
            en: 'More details are needed to provide accurate legal guidance. Please provide additional context about your situation.',
            hi: 'सटीक कानूनी मार्गदर्शन प्रदान करने के लिए अधिक विवरण की आवश्यकता है। कृपया अपनी स्थिति के बारे में अतिरिक्त संदर्भ प्रदान करें।'
          },
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary/20'
        };
      case 'complex':
        return {
          icon: 'AlertCircle',
          title: { 
            en: 'Complex Legal Matter', 
            hi: 'जटिल कानूनी मामला' 
          },
          description: { 
            en: 'This appears to be a complex legal issue that may require professional legal consultation. Consider consulting with a qualified lawyer.',
            hi: 'यह एक जटिल कानूनी मुद्दा प्रतीत होता है जिसके लिए पेशेवर कानूनी परामर्श की आवश्यकता हो सकती है। एक योग्य वकील से सलाह लेने पर विचार करें।'
          },
          color: 'text-secondary',
          bgColor: 'bg-secondary/10',
          borderColor: 'border-secondary/20'
        };
      default:
        return null;
    }
  };

  const config = getWarningConfig(type);

  if (!config) return null;

  return (
    <div className={`border rounded-lg p-4 ${config?.bgColor} ${config?.borderColor}`}>
      <div className="flex items-start space-x-3">
        <div className={`w-8 h-8 rounded-full bg-background flex items-center justify-center flex-shrink-0 ${config?.color}`}>
          <Icon name={config?.icon} size={16} />
        </div>
        <div className="flex-1">
          <h3 className={`font-medium text-sm ${config?.color} mb-2`}>
            {config?.title?.[currentLanguage]}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {config?.description?.[currentLanguage]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WarningIndicator;