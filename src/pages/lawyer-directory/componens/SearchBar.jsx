import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ searchQuery, onSearchChange, onSearch, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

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
      searchPlaceholder: 'Search lawyers by name, specialization, or location...',
      search: 'Search',
      noSuggestions: 'No suggestions found',
      popularSearches: 'Popular Searches'
    },
    hi: {
      searchPlaceholder: 'नाम, विशेषज्ञता या स्थान से वकील खोजें...',
      search: 'खोजें',
      noSuggestions: 'कोई सुझाव नहीं मिला',
      popularSearches: 'लोकप्रिय खोजें'
    }
  };

  // Mock suggestions data
  const mockSuggestions = [
    {
      type: 'lawyer',
      name: { en: 'Advocate Priya Sharma', hi: 'अधिवक्ता प्रिया शर्मा' },
      specialization: { en: 'Contract Law', hi: 'अनुबंध कानून' }
    },
    {
      type: 'lawyer',
      name: { en: 'Advocate Rajesh Kumar', hi: 'अधिवक्ता राजेश कुमार' },
      specialization: { en: 'Employment Law', hi: 'रोजगार कानून' }
    },
    {
      type: 'specialization',
      name: { en: 'Tenant Law Specialists', hi: 'किरायेदार कानून विशेषज्ञ' }
    },
    {
      type: 'location',
      name: { en: 'Lawyers in Delhi', hi: 'दिल्ली में वकील' }
    },
    {
      type: 'specialization',
      name: { en: 'Consumer Protection Lawyers', hi: 'उपभोक्ता संरक्षण वकील' }
    }
  ];

  const popularSearches = [
    { en: 'Tenant lawyers near me', hi: 'मेरे पास किरायेदार वकील' },
    { en: 'Employment law experts', hi: 'रोजगार कानून विशेषज्ञ' },
    { en: 'Legal aid lawyers', hi: 'कानूनी सहायता वकील' },
    { en: 'Contract dispute lawyers', hi: 'अनुबंध विवाद वकील' }
  ];

  useEffect(() => {
    if (searchQuery?.length > 2) {
      const filteredSuggestions = mockSuggestions?.filter(suggestion =>
        suggestion?.name?.[currentLanguage]?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, currentLanguage]);

  const handleInputChange = (e) => {
    onSearchChange(e?.target?.value);
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion?.name?.[currentLanguage]);
    setShowSuggestions(false);
    onSearch();
  };

  const handlePopularSearchClick = (search) => {
    onSearchChange(search?.[currentLanguage]);
    onSearch();
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      onSearch();
      setShowSuggestions(false);
    }
  };

  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'lawyer':
        return 'User';
      case 'specialization':
        return 'Scale';
      case 'location':
        return 'MapPin';
      default:
        return 'Search';
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex space-x-2">
        <div className="flex-1 relative">
          <Input
            type="search"
            placeholder={labels?.[currentLanguage]?.searchPlaceholder}
            value={searchQuery}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            className="pl-10"
          />
          <Icon
            name="Search"
            size={18}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
          />
        </div>
        <Button
          variant="default"
          onClick={onSearch}
          className="px-6"
        >
          <Icon name="Search" size={16} className="mr-2" />
          {labels?.[currentLanguage]?.search}
        </Button>
      </div>
      {/* Search Suggestions */}
      {showSuggestions && suggestions?.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-soft-lg z-50 max-h-64 overflow-y-auto">
          {suggestions?.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-muted transition-smooth flex items-center space-x-3 border-b border-border last:border-b-0"
            >
              <Icon
                name={getSuggestionIcon(suggestion?.type)}
                size={16}
                className="text-muted-foreground"
              />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {suggestion?.name?.[currentLanguage]}
                </p>
                {suggestion?.specialization && (
                  <p className="text-xs text-muted-foreground">
                    {suggestion?.specialization?.[currentLanguage]}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
      {/* Popular Searches */}
      {!searchQuery && (
        <div className="mt-4">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            {labels?.[currentLanguage]?.popularSearches}
          </p>
          <div className="flex flex-wrap gap-2">
            {popularSearches?.map((search, index) => (
              <button
                key={index}
                onClick={() => handlePopularSearchClick(search)}
                className="px-3 py-1 bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground text-sm rounded-full transition-smooth"
              >
                {search?.[currentLanguage]}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Click outside to close suggestions */}
      {showSuggestions && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
};

export default SearchBar;