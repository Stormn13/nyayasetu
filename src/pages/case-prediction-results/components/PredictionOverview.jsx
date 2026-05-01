import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const PredictionOverview = ({ predictionData, className = '' }) => {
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

  const getConfidenceColor = (confidence) => {
    if (confidence >= 70) return 'text-success';
    if (confidence >= 40) return 'text-warning';
    return 'text-destructive';
  };

  const getConfidenceBgColor = (confidence) => {
    if (confidence >= 70) return 'bg-success/10 border-success/20';
    if (confidence >= 40) return 'bg-warning/10 border-warning/20';
    return 'bg-destructive/10 border-destructive/20';
  };

  const getOutcomeIcon = (outcome) => {
    // Ensure outcome is a string, handle both string and object cases
    const outcomeString = typeof outcome === 'string' ? outcome : outcome?.[currentLanguage] || outcome?.en || '';
    
    switch (outcomeString?.toLowerCase()) {
      case 'favorable':
        return 'CheckCircle';
      case 'moderate':
        return 'AlertCircle';
      case 'challenging':
        return 'XCircle';
      default:
        return 'HelpCircle';
    }
  };

  const labels = {
    en: {
      title: 'Case Prediction Results',
      subtitle: 'AI-powered legal outcome analysis',
      outcome: 'Predicted Outcome',
      confidence: 'Confidence Score',
      caseType: 'Case Type',
      jurisdiction: 'Jurisdiction',
      estimatedTime: 'Estimated Resolution Time',
      estimatedCost: 'Estimated Cost Range',
      lastUpdated: 'Analysis completed on'
    },
    hi: {
      title: 'मामले की भविष्यवाणी परिणाम',
      subtitle: 'एआई-संचालित कानूनी परिणाम विश्लेषण',
      outcome: 'अनुमानित परिणाम',
      confidence: 'विश्वास स्कोर',
      caseType: 'मामले का प्रकार',
      jurisdiction: 'न्यायाधिकार',
      estimatedTime: 'अनुमानित समाधान समय',
      estimatedCost: 'अनुमानित लागत सीमा',
      lastUpdated: 'विश्लेषण पूर्ण हुआ'
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-1">
            {labels?.[currentLanguage]?.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {labels?.[currentLanguage]?.subtitle}
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>{labels?.[currentLanguage]?.lastUpdated} {new Date()?.toLocaleDateString('en-IN')}</span>
        </div>
      </div>
      {/* Main Prediction */}
      <div className={`border rounded-lg p-4 mb-6 ${getConfidenceBgColor(predictionData?.confidence)}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full bg-card flex items-center justify-center`}>
              <Icon 
                name={getOutcomeIcon(predictionData?.outcome)} 
                size={20} 
                className={getConfidenceColor(predictionData?.confidence)} 
              />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                {labels?.[currentLanguage]?.outcome}
              </h3>
              <p className="text-sm text-muted-foreground">
                {predictionData?.outcome?.[currentLanguage]}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-2xl font-bold ${getConfidenceColor(predictionData?.confidence)}`}>
              {predictionData?.confidence}%
            </div>
            <p className="text-xs text-muted-foreground">
              {labels?.[currentLanguage]?.confidence}
            </p>
          </div>
        </div>
        
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${
              predictionData?.confidence >= 70 ? 'bg-success' :
              predictionData?.confidence >= 40 ? 'bg-warning' : 'bg-destructive'
            }`}
            style={{ width: `${predictionData?.confidence}%` }}
          />
        </div>
      </div>
      {/* Case Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="FileText" size={18} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">
                {labels?.[currentLanguage]?.caseType}
              </p>
              <p className="font-medium text-foreground">
                {predictionData?.caseType?.[currentLanguage]}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="MapPin" size={18} className="text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">
                {labels?.[currentLanguage]?.jurisdiction}
              </p>
              <p className="font-medium text-foreground">
                {predictionData?.jurisdiction?.[currentLanguage]}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="Clock" size={18} className="text-secondary" />
            <div>
              <p className="text-xs text-muted-foreground">
                {labels?.[currentLanguage]?.estimatedTime}
              </p>
              <p className="font-medium text-foreground">
                {predictionData?.estimatedTime?.[currentLanguage]}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="IndianRupee" size={18} className="text-success" />
            <div>
              <p className="text-xs text-muted-foreground">
                {labels?.[currentLanguage]?.estimatedCost}
              </p>
              <p className="font-medium text-foreground">
                {predictionData?.estimatedCost?.[currentLanguage]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionOverview;