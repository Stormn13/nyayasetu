import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CostTimeEstimation = ({ estimationData, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedPath, setSelectedPath] = useState('legal_notice');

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
      title: 'Cost & Time Estimation',
      subtitle: 'Different resolution paths and their implications',
      selectPath: 'Select Resolution Path',
      estimatedCost: 'Estimated Cost',
      estimatedTime: 'Estimated Time',
      successRate: 'Success Rate',
      description: 'Description',
      includes: 'What\'s Included',
      excludes: 'Additional Costs',
      timeline: 'Typical Timeline',
      riskLevel: 'Risk Level',
      recommendation: 'Our Recommendation'
    },
    hi: {
      title: 'लागत और समय अनुमान',
      subtitle: 'विभिन्न समाधान पथ और उनके प्रभाव',
      selectPath: 'समाधान पथ चुनें',
      estimatedCost: 'अनुमानित लागत',
      estimatedTime: 'अनुमानित समय',
      successRate: 'सफलता दर',
      description: 'विवरण',
      includes: 'क्या शामिल है',
      excludes: 'अतिरिक्त लागत',
      timeline: 'सामान्य समयसीमा',
      riskLevel: 'जोखिम स्तर',
      recommendation: 'हमारी सिफारिश'
    }
  };

  const getPathIcon = (pathType) => {
    switch (pathType) {
      case 'mediation':
        return 'Users';
      case 'legal_notice':
        return 'FileText';
      case 'court_filing':
        return 'Scale';
      case 'arbitration':
        return 'Gavel';
      default:
        return 'FileText';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low':
        return 'text-success bg-success/10';
      case 'medium':
        return 'text-warning bg-warning/10';
      case 'high':
        return 'text-destructive bg-destructive/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  const selectedPathData = estimationData?.resolutionPaths?.find(path => path?.id === selectedPath);

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Calculator" size={20} className="text-accent" />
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
      {/* Path Selection */}
      <div className="mb-6">
        <label className="text-sm font-medium text-foreground mb-3 block">
          {labels?.[currentLanguage]?.selectPath}
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {estimationData?.resolutionPaths?.map((path) => (
            <button
              key={path?.id}
              onClick={() => setSelectedPath(path?.id)}
              className={`p-3 rounded-lg border transition-smooth text-left ${
                selectedPath === path?.id
                  ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 text-foreground'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={getPathIcon(path?.type)} size={16} />
                <span className="font-medium text-sm">
                  {path?.name?.[currentLanguage]}
                </span>
              </div>
              <p className="text-xs opacity-80">
                {path?.shortDescription?.[currentLanguage]}
              </p>
            </button>
          ))}
        </div>
      </div>
      {/* Selected Path Details */}
      {selectedPathData && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="IndianRupee" size={16} className="text-success" />
                <span className="text-sm font-medium text-foreground">
                  {labels?.[currentLanguage]?.estimatedCost}
                </span>
              </div>
              <div className="text-lg font-semibold text-foreground">
                {formatCurrency(selectedPathData?.cost?.min)} - {formatCurrency(selectedPathData?.cost?.max)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {selectedPathData?.cost?.note?.[currentLanguage]}
              </p>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Clock" size={16} className="text-secondary" />
                <span className="text-sm font-medium text-foreground">
                  {labels?.[currentLanguage]?.estimatedTime}
                </span>
              </div>
              <div className="text-lg font-semibold text-foreground">
                {selectedPathData?.timeline?.[currentLanguage]}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {selectedPathData?.timelineNote?.[currentLanguage]}
              </p>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="TrendingUp" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {labels?.[currentLanguage]?.successRate}
                </span>
              </div>
              <div className="text-lg font-semibold text-foreground">
                {selectedPathData?.successRate}%
              </div>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${getRiskColor(selectedPathData?.riskLevel)}`}>
                {selectedPathData?.riskLabel?.[currentLanguage]}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-2">
              {labels?.[currentLanguage]?.description}
            </h4>
            <p className="text-sm text-muted-foreground">
              {selectedPathData?.description?.[currentLanguage]}
            </p>
          </div>

          {/* Includes & Excludes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-success/20 bg-success/5 rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span>{labels?.[currentLanguage]?.includes}</span>
              </h4>
              <ul className="space-y-2">
                {selectedPathData?.includes?.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <Icon name="Check" size={14} className="text-success flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item?.[currentLanguage]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-warning/20 bg-warning/5 rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-warning" />
                <span>{labels?.[currentLanguage]?.excludes}</span>
              </h4>
              <ul className="space-y-2">
                {selectedPathData?.additionalCosts?.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <Icon name="Plus" size={14} className="text-warning flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item?.[currentLanguage]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommendation */}
          {selectedPathData?.recommended && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Star" size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">
                    {labels?.[currentLanguage]?.recommendation}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedPathData?.recommendationReason?.[currentLanguage]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CostTimeEstimation;