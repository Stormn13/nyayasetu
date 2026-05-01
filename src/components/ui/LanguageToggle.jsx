import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const LanguageToggle = ({ className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleLanguageToggle = () => {
    const newLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    setCurrentLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
    
    // Dispatch custom event for other components to listen
    window.dispatchEvent(new CustomEvent('languageChange', { 
      detail: { language: newLanguage } 
    }));
  };

  const languages = {
    en: { label: 'English', shortLabel: 'EN', nativeLabel: 'English' },
    hi: { label: 'Hindi', shortLabel: 'हिं', nativeLabel: 'हिन्दी' }
  };

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleLanguageToggle}
        className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-muted transition-smooth"
        title={`Switch to ${currentLanguage === 'en' ? 'Hindi' : 'English'}`}
      >
        <Icon name="Globe" size={16} className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">
          {languages?.[currentLanguage]?.shortLabel}
        </span>
        <Icon name="ChevronDown" size={12} className="text-muted-foreground" />
      </Button>
    </div>
  );
};

export default LanguageToggle;