import React from 'react';
import Icon from '../../../components/AppIcon';

const ConfidenceIndicator = ({ confidence, currentLanguage }) => {
  const getConfidenceConfig = (level) => {
    switch (level) {
      case 'high':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          icon: 'CheckCircle',
          label: { en: 'High Confidence', hi: 'उच्च विश्वास' },
          description: { en: 'Strong case indicators', hi: 'मजबूत मामले के संकेतक' }
        };
      case 'medium':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          icon: 'AlertCircle',
          label: { en: 'Medium Confidence', hi: 'मध्यम विश्वास' },
          description: { en: 'Mixed case indicators', hi: 'मिश्रित मामले के संकेतक' }
        };
      case 'low':
        return {
          color: 'text-destructive',
          bgColor: 'bg-destructive/10',
          borderColor: 'border-destructive/20',
          icon: 'XCircle',
          label: { en: 'Low Confidence', hi: 'कम विश्वास' },
          description: { en: 'Weak case indicators', hi: 'कमजोर मामले के संकेतक' }
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-border',
          icon: 'HelpCircle',
          label: { en: 'Analyzing...', hi: 'विश्लेषण कर रहे हैं...' },
          description: { en: 'Processing case details', hi: 'मामले का विवरण संसाधित कर रहे हैं' }
        };
    }
  };

  const config = getConfidenceConfig(confidence);

  return (
    <div className={`border rounded-lg p-4 ${config?.bgColor} ${config?.borderColor}`}>
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 rounded-full bg-background flex items-center justify-center ${config?.color}`}>
          <Icon name={config?.icon} size={20} />
        </div>
        <div className="flex-1">
          <h3 className={`font-medium text-sm ${config?.color}`}>
            {config?.label?.[currentLanguage]}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {config?.description?.[currentLanguage]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceIndicator;