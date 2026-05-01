import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, onClearFilters, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isExpanded, setIsExpanded] = useState(false);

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
      filters: 'Filters',
      clearAll: 'Clear All',
      category: 'Lawyer Category',
      specialization: 'Specialization',
      location: 'Location',
      language: 'Language Preference',
      consultationMethod: 'Consultation Method',
      feeRange: 'Fee Range (₹)',
      availability: 'Availability',
      experience: 'Experience Level',
      rating: 'Minimum Rating',
      applyFilters: 'Apply Filters',
      showMore: 'Show More Filters',
      showLess: 'Show Less Filters'
    },
    hi: {
      filters: 'फिल्टर',
      clearAll: 'सभी साफ़ करें',
      category: 'वकील श्रेणी',
      specialization: 'विशेषज्ञता',
      location: 'स्थान',
      language: 'भाषा प्राथमिकता',
      consultationMethod: 'परामर्श विधि',
      feeRange: 'फीस रेंज (₹)',
      availability: 'उपलब्धता',
      experience: 'अनुभव स्तर',
      rating: 'न्यूनतम रेटिंग',
      applyFilters: 'फिल्टर लागू करें',
      showMore: 'अधिक फिल्टर दिखाएं',
      showLess: 'कम फिल्टर दिखाएं'
    }
  };

  const categoryOptions = [
    { value: 'all', label: { en: 'All Categories', hi: 'सभी श्रेणियां' } },
    { value: 'legal-aid', label: { en: 'Legal Aid', hi: 'कानूनी सहायता' } },
    { value: 'private', label: { en: 'Private Practice', hi: 'निजी प्रैक्टिस' } },
    { value: 'ngo', label: { en: 'NGO Lawyers', hi: 'एनजीओ वकील' } }
  ];

  const specializationOptions = [
    { value: 'all', label: { en: 'All Specializations', hi: 'सभी विशेषज्ञताएं' } },
    { value: 'tenant', label: { en: 'Tenant Law', hi: 'किरायेदार कानून' } },
    { value: 'contract', label: { en: 'Contract Law', hi: 'अनुबंध कानून' } },
    { value: 'consumer', label: { en: 'Consumer Protection', hi: 'उपभोक्ता संरक्षण' } },
    { value: 'employment', label: { en: 'Employment Law', hi: 'रोजगार कानून' } },
    { value: 'copyright', label: { en: 'Copyright Law', hi: 'कॉपीराइट कानून' } },
    { value: 'family', label: { en: 'Family Law', hi: 'पारिवारिक कानून' } },
    { value: 'criminal', label: { en: 'Criminal Law', hi: 'आपराधिक कानून' } }
  ];

  const locationOptions = [
    { value: 'all', label: { en: 'All Locations', hi: 'सभी स्थान' } },
    { value: 'delhi', label: { en: 'Delhi', hi: 'दिल्ली' } },
    { value: 'mumbai', label: { en: 'Mumbai', hi: 'मुंबई' } },
    { value: 'bangalore', label: { en: 'Bangalore', hi: 'बैंगलोर' } },
    { value: 'chennai', label: { en: 'Chennai', hi: 'चेन्नई' } },
    { value: 'kolkata', label: { en: 'Kolkata', hi: 'कोलकाता' } },
    { value: 'hyderabad', label: { en: 'Hyderabad', hi: 'हैदराबाद' } },
    { value: 'pune', label: { en: 'Pune', hi: 'पुणे' } }
  ];

  const languageOptions = [
    { value: 'all', label: { en: 'All Languages', hi: 'सभी भाषाएं' } },
    { value: 'english', label: { en: 'English', hi: 'अंग्रेजी' } },
    { value: 'hindi', label: { en: 'Hindi', hi: 'हिंदी' } },
    { value: 'both', label: { en: 'English & Hindi', hi: 'अंग्रेजी और हिंदी' } }
  ];

  const consultationMethodOptions = [
    { value: 'all', label: { en: 'All Methods', hi: 'सभी विधियां' } },
    { value: 'in-person', label: { en: 'In-Person', hi: 'व्यक्तिगत' } },
    { value: 'video', label: { en: 'Video Call', hi: 'वीडियो कॉल' } },
    { value: 'phone', label: { en: 'Phone Call', hi: 'फोन कॉल' } }
  ];

  const experienceOptions = [
    { value: 'all', label: { en: 'All Experience', hi: 'सभी अनुभव' } },
    { value: 'junior', label: { en: '1-5 years', hi: '1-5 साल' } },
    { value: 'mid', label: { en: '5-10 years', hi: '5-10 साल' } },
    { value: 'senior', label: { en: '10+ years', hi: '10+ साल' } }
  ];

  const feeRanges = [
    { value: 'all', label: { en: 'All Ranges', hi: 'सभी रेंज' } },
    { value: '0-500', label: { en: '₹0 - ₹500', hi: '₹0 - ₹500' } },
    { value: '500-1000', label: { en: '₹500 - ₹1,000', hi: '₹500 - ₹1,000' } },
    { value: '1000-2500', label: { en: '₹1,000 - ₹2,500', hi: '₹1,000 - ₹2,500' } },
    { value: '2500-5000', label: { en: '₹2,500 - ₹5,000', hi: '₹2,500 - ₹5,000' } },
    { value: '5000+', label: { en: '₹5,000+', hi: '₹5,000+' } }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleAvailabilityChange = (checked) => {
    onFiltersChange({
      ...filters,
      availableNow: checked
    });
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      {/* Mobile Filter Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">{labels?.[currentLanguage]?.filters}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground"
          >
            {labels?.[currentLanguage]?.clearAll}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
          </Button>
        </div>
      </div>
      {/* Desktop Filter Header */}
      <div className="hidden lg:flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">{labels?.[currentLanguage]?.filters}</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-muted-foreground hover:text-foreground"
        >
          {labels?.[currentLanguage]?.clearAll}
        </Button>
      </div>
      {/* Filter Content */}
      <div className={`p-4 space-y-4 ${!isExpanded && 'hidden lg:block'}`}>
        {/* Primary Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
          <Select
            label={labels?.[currentLanguage]?.category}
            options={categoryOptions?.map(opt => ({
              value: opt?.value,
              label: opt?.label?.[currentLanguage]
            }))}
            value={filters?.category || 'all'}
            onChange={(value) => handleFilterChange('category', value)}
          />

          <Select
            label={labels?.[currentLanguage]?.specialization}
            options={specializationOptions?.map(opt => ({
              value: opt?.value,
              label: opt?.label?.[currentLanguage]
            }))}
            value={filters?.specialization || 'all'}
            onChange={(value) => handleFilterChange('specialization', value)}
          />

          <Select
            label={labels?.[currentLanguage]?.location}
            options={locationOptions?.map(opt => ({
              value: opt?.value,
              label: opt?.label?.[currentLanguage]
            }))}
            value={filters?.location || 'all'}
            onChange={(value) => handleFilterChange('location', value)}
            searchable
          />
        </div>

        {/* Secondary Filters */}
        <div className="space-y-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
            <Select
              label={labels?.[currentLanguage]?.language}
              options={languageOptions?.map(opt => ({
                value: opt?.value,
                label: opt?.label?.[currentLanguage]
              }))}
              value={filters?.language || 'all'}
              onChange={(value) => handleFilterChange('language', value)}
            />

            <Select
              label={labels?.[currentLanguage]?.consultationMethod}
              options={consultationMethodOptions?.map(opt => ({
                value: opt?.value,
                label: opt?.label?.[currentLanguage]
              }))}
              value={filters?.consultationMethod || 'all'}
              onChange={(value) => handleFilterChange('consultationMethod', value)}
            />

            <Select
              label={labels?.[currentLanguage]?.feeRange}
              options={feeRanges?.map(opt => ({
                value: opt?.value,
                label: opt?.label?.[currentLanguage]
              }))}
              value={filters?.feeRange || 'all'}
              onChange={(value) => handleFilterChange('feeRange', value)}
            />

            <Select
              label={labels?.[currentLanguage]?.experience}
              options={experienceOptions?.map(opt => ({
                value: opt?.value,
                label: opt?.label?.[currentLanguage]
              }))}
              value={filters?.experience || 'all'}
              onChange={(value) => handleFilterChange('experience', value)}
            />
          </div>

          {/* Availability Checkbox */}
          <div className="pt-2">
            <Checkbox
              label={currentLanguage === 'en' ? 'Available Now' : 'अभी उपलब्ध'}
              checked={filters?.availableNow || false}
              onChange={(e) => handleAvailabilityChange(e?.target?.checked)}
            />
          </div>
        </div>

        {/* Mobile Apply Button */}
        <div className="lg:hidden pt-4 border-t border-border">
          <Button
            variant="default"
            fullWidth
            onClick={() => setIsExpanded(false)}
          >
            {labels?.[currentLanguage]?.applyFilters}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
