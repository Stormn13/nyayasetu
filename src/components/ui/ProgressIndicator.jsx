import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ProgressIndicator = ({ 
  currentStep = 1, 
  totalSteps = 6, 
  steps = [],
  onStepClick = null,
  className = '' 
}) => {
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

  const defaultSteps = [
    {
      id: 1,
      label: { en: 'Basic Information', hi: 'बुनियादी जानकारी' },
      icon: 'User'
    },
    {
      id: 2,
      label: { en: 'Legal Issue', hi: 'कानूनी समस्या' },
      icon: 'FileText'
    },
    {
      id: 3,
      label: { en: 'Case Details', hi: 'मामले का विवरण' },
      icon: 'Info'
    },
    {
      id: 4,
      label: { en: 'Documentation', hi: 'दस्तावेज़ीकरण' },
      icon: 'Upload'
    },
    {
      id: 5,
      label: { en: 'Review', hi: 'समीक्षा' },
      icon: 'Eye'
    },
    {
      id: 6,
      label: { en: 'Results', hi: 'परिणाम' },
      icon: 'CheckCircle'
    }
  ];

  const progressSteps = steps?.length > 0 ? steps : defaultSteps?.slice(0, totalSteps);

  const getStepStatus = (stepNumber) => {
    if (stepNumber < currentStep) return 'completed';
    if (stepNumber === currentStep) return 'current';
    return 'upcoming';
  };

  const getStepClasses = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground border-success';
      case 'current':
        return 'bg-primary text-primary-foreground border-primary ring-2 ring-primary/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getConnectorClasses = (stepNumber) => {
    return stepNumber < currentStep ? 'bg-success' : 'bg-border';
  };

  const handleStepClick = (stepNumber) => {
    if (onStepClick && stepNumber <= currentStep) {
      onStepClick(stepNumber);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Desktop Progress Indicator */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between">
          {progressSteps?.map((step, index) => {
            const status = getStepStatus(step?.id);
            const isClickable = onStepClick && step?.id <= currentStep;
            
            return (
              <div key={step?.id} className="flex items-center flex-1">
                {/* Step Circle */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleStepClick(step?.id)}
                    disabled={!isClickable}
                    className={`
                      w-10 h-10 rounded-full border-2 flex items-center justify-center transition-smooth
                      ${getStepClasses(status)}
                      ${isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-default'}
                    `}
                  >
                    {status === 'completed' ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      <Icon name={step?.icon} size={16} />
                    )}
                  </button>
                  
                  {/* Step Label */}
                  <span className={`
                    mt-2 text-xs font-medium text-center max-w-20
                    ${status === 'current' ? 'text-primary' : 'text-muted-foreground'}
                  `}>
                    {step?.label?.[currentLanguage]}
                  </span>
                </div>
                {/* Connector Line */}
                {index < progressSteps?.length - 1 && (
                  <div className="flex-1 mx-4">
                    <div className={`
                      h-0.5 transition-smooth
                      ${getConnectorClasses(step?.id)}
                    `} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {/* Mobile Progress Indicator */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-foreground">
            {currentLanguage === 'en' ? 'Progress' : 'प्रगति'}
          </span>
          <span className="text-sm text-muted-foreground">
            {currentStep} / {totalSteps}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2 mb-4">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>

        {/* Current Step Info */}
        <div className="flex items-center space-x-3 p-3 bg-card border border-border rounded-lg">
          <div className={`
            w-8 h-8 rounded-full flex items-center justify-center
            ${getStepClasses(getStepStatus(currentStep))}
          `}>
            <Icon name={progressSteps?.[currentStep - 1]?.icon || 'Circle'} size={14} />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {progressSteps?.[currentStep - 1]?.label?.[currentLanguage]}
            </p>
            <p className="text-xs text-muted-foreground">
              {currentLanguage === 'en' ? 'Current Step' : 'वर्तमान चरण'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;