import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SortControls = ({ 
  sortBy, 
  onSortChange, 
  resultCount, 
  viewMode, 
  onViewModeChange, 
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

  const labels = {
    en: {
      sortBy: 'Sort by',
      results: 'results',
      result: 'result',
      showing: 'Showing',
      lawyers: 'lawyers',
      lawyer: 'lawyer'
    },
    hi: {
      sortBy: 'इसके अनुसार क्रमबद्ध करें',
      results: 'परिणाम',
      result: 'परिणाम',
      showing: 'दिखा रहे हैं',
      lawyers: 'वकील',
      lawyer: 'वकील'
    }
  };

  const sortOptions = [
    {
      value: 'relevance',
      label: { en: 'Most Relevant', hi: 'सबसे प्रासंगिक' }
    },
    {
      value: 'rating',
      label: { en: 'Highest Rated', hi: 'सर्वोच्च रेटेड' }
    },
    {
      value: 'experience',
      label: { en: 'Most Experienced', hi: 'सबसे अनुभवी' }
    },
    {
      value: 'fee-low',
      label: { en: 'Lowest Fee', hi: 'सबसे कम फीस' }
    },
    {
      value: 'fee-high',
      label: { en: 'Highest Fee', hi: 'सबसे अधिक फीस' }
    },
    {
      value: 'availability',
      label: { en: 'Available Now', hi: 'अभी उपलब्ध' }
    },
    {
      value: 'name',
      label: { en: 'Name (A-Z)', hi: 'नाम (अ-ज्ञ)' }
    }
  ];

  const getResultText = () => {
    const count = resultCount || 0;
    const lawyerText = count === 1 ? labels?.[currentLanguage]?.lawyer : labels?.[currentLanguage]?.lawyers;
    const resultText = count === 1 ? labels?.[currentLanguage]?.result : labels?.[currentLanguage]?.results;
    
    return `${labels?.[currentLanguage]?.showing} ${count?.toLocaleString('en-IN')} ${lawyerText}`;
  };

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 ${className}`}>
      {/* Results Count */}
      <div className="flex items-center space-x-2">
        <Icon name="Users" size={16} className="text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {getResultText()}
        </span>
      </div>
      {/* Sort and View Controls */}
      <div className="flex items-center space-x-4">
        {/* Sort Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {labels?.[currentLanguage]?.sortBy}:
          </span>
          <div className="min-w-40">
            <Select
              options={sortOptions?.map(option => ({
                value: option?.value,
                label: option?.label?.[currentLanguage]
              }))}
              value={sortBy}
              onChange={onSortChange}
              className="text-sm"
            />
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="hidden md:flex items-center space-x-1 bg-muted rounded-lg p-1">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('grid')}
            className="px-2 py-1"
          >
            <Icon name="Grid3X3" size={16} />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('list')}
            className="px-2 py-1"
          >
            <Icon name="List" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SortControls;