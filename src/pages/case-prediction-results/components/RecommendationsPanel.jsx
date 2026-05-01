import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationsPanel = ({ recommendations, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [expandedSection, setExpandedSection] = useState('immediate');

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
      title: 'Recommended Next Steps',
      subtitle: 'Actionable guidance based on your case analysis',
      immediate: 'Immediate Actions',
      documentation: 'Required Documentation',
      alternatives: 'Alternative Options',
      timeline: 'Suggested Timeline',
      priority: 'Priority',
      completed: 'Mark as Completed',
      viewAll: 'View All',
      collapse: 'Collapse',
      high: 'High',
      medium: 'Medium',
      low: 'Low'
    },
    hi: {
      title: 'अनुशंसित अगले कदम',
      subtitle: 'आपके मामले के विश्लेषण के आधार पर कार्यात्मक मार्गदर्शन',
      immediate: 'तत्काल कार्य',
      documentation: 'आवश्यक दस्तावेज़',
      alternatives: 'वैकल्पिक विकल्प',
      timeline: 'सुझाई गई समयसीमा',
      priority: 'प्राथमिकता',
      completed: 'पूर्ण के रूप में चिह्नित करें',
      viewAll: 'सभी देखें',
      collapse: 'संक्षिप्त करें',
      high: 'उच्च',
      medium: 'मध्यम',
      low: 'निम्न'
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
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

  const getSectionIcon = (section) => {
    switch (section) {
      case 'immediate':
        return 'Zap';
      case 'documentation':
        return 'FileText';
      case 'alternatives':
        return 'GitBranch';
      case 'timeline':
        return 'Calendar';
      default:
        return 'CheckSquare';
    }
  };

  const sections = [
    { id: 'immediate', key: 'immediate' },
    { id: 'documentation', key: 'documentation' },
    { id: 'alternatives', key: 'alternatives' },
    { id: 'timeline', key: 'timeline' }
  ];

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="CheckSquare" size={20} className="text-secondary" />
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
      {/* Section Navigation */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-border pb-4">
        {sections?.map((section) => (
          <button
            key={section?.id}
            onClick={() => setExpandedSection(expandedSection === section?.id ? null : section?.id)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
              expandedSection === section?.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            <Icon name={getSectionIcon(section?.id)} size={16} />
            <span>{labels?.[currentLanguage]?.[section?.key]}</span>
          </button>
        ))}
      </div>
      {/* Content Sections */}
      <div className="space-y-6">
        {/* Immediate Actions */}
        {expandedSection === 'immediate' && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Zap" size={16} className="text-destructive" />
              <span>{labels?.[currentLanguage]?.immediate}</span>
            </h4>
            <div className="space-y-3">
              {recommendations?.immediateActions?.map((action, index) => (
                <div key={index} className={`border rounded-lg p-4 ${getPriorityColor(action?.priority)}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-foreground">
                          {action?.title?.[currentLanguage]}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(action?.priority)}`}>
                          {labels?.[currentLanguage]?.[action?.priority]}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {action?.description?.[currentLanguage]}
                      </p>
                      {action?.deadline && (
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Icon name="Clock" size={12} />
                          <span>{action?.deadline?.[currentLanguage]}</span>
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-4"
                    >
                      <Icon name="Check" size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documentation */}
        {expandedSection === 'documentation' && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="FileText" size={16} className="text-primary" />
              <span>{labels?.[currentLanguage]?.documentation}</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations?.requiredDocuments?.map((doc, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="File" size={16} className="text-foreground" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-foreground mb-1">
                        {doc?.name?.[currentLanguage]}
                      </h5>
                      <p className="text-sm text-muted-foreground mb-2">
                        {doc?.description?.[currentLanguage]}
                      </p>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          doc?.required ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'
                        }`}>
                          {doc?.required ? 'Required' : 'Optional'}
                        </span>
                        {doc?.template && (
                          <Button variant="ghost" size="xs">
                            <Icon name="Download" size={12} />
                            <span className="ml-1">Template</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alternative Options */}
        {expandedSection === 'alternatives' && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="GitBranch" size={16} className="text-accent" />
              <span>{labels?.[currentLanguage]?.alternatives}</span>
            </h4>
            <div className="space-y-3">
              {recommendations?.alternatives?.map((alternative, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="ArrowRight" size={16} className="text-accent" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-foreground mb-1">
                        {alternative?.title?.[currentLanguage]}
                      </h5>
                      <p className="text-sm text-muted-foreground mb-3">
                        {alternative?.description?.[currentLanguage]}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-muted-foreground">Cost: </span>
                          <span className="font-medium text-foreground">
                            {alternative?.cost?.[currentLanguage]}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Time: </span>
                          <span className="font-medium text-foreground">
                            {alternative?.time?.[currentLanguage]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        {expandedSection === 'timeline' && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Calendar" size={16} className="text-secondary" />
              <span>{labels?.[currentLanguage]?.timeline}</span>
            </h4>
            <div className="space-y-4">
              {recommendations?.timeline?.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-primary-foreground">
                        {index + 1}
                      </span>
                    </div>
                    {index < recommendations?.timeline?.length - 1 && (
                      <div className="w-0.5 h-12 bg-border mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <h5 className="font-medium text-foreground">
                        {milestone?.title?.[currentLanguage]}
                      </h5>
                      <span className="text-xs text-muted-foreground">
                        {milestone?.timeframe?.[currentLanguage]}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {milestone?.description?.[currentLanguage]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationsPanel;